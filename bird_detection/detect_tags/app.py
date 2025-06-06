import boto3
import os
import json
from datetime import datetime
from ultralytics import YOLO
import cv2
import numpy as np

# Constants
DYNAMO_TABLE_NAME = "birdtag-media-metadata"
CONFIDENCE_THRESHOLD = 0.5
FRAME_SKIP = 30  # process every 30th frame

# AWS Clients
s3 = boto3.client('s3')
dynamodb = boto3.resource('dynamodb')
table = dynamodb.Table(DYNAMO_TABLE_NAME)

# Load YOLO model
model = YOLO("model.pt")
class_dict = model.names


def detect_tags_from_image(image_path):
    img = cv2.imread(image_path)
    if img is None:
        raise Exception("Could not read image")

    result = model(img)[0]

    tags = {}
    if result.boxes and result.boxes.cls is not None:
        for cls_id, conf in zip(result.boxes.cls, result.boxes.conf):
            if conf >= CONFIDENCE_THRESHOLD:
                label = class_dict[int(cls_id)]
                tags[label] = tags.get(label, 0) + 1
    return tags


def detect_tags_from_video(video_path, max_frames=15, frame_skip=60):
    cap = cv2.VideoCapture(video_path)
    if not cap.isOpened():
        raise Exception("Could not open video")

    tags = {}
    frame_count = 0
    sampled = 0

    while sampled < max_frames:
        ret, frame = cap.read()
        if not ret:
            break
        frame_count += 1
        if frame_count % frame_skip != 0:
            continue

        result = model(frame)[0]
        if result.boxes and result.boxes.cls is not None:
            for cls_id, conf in zip(result.boxes.cls, result.boxes.conf):
                if conf >= CONFIDENCE_THRESHOLD:
                    label = class_dict[int(cls_id)]
                    tags[label] = tags.get(label, 0) + 1

        sampled += 1

    cap.release()
    return tags


def lambda_handler(event, context):
    print("DetectTags called")
    print(event)

    try:
        bucket = event['bucket']
        key = event['key']
        file_type = event['file_type']
        file_id = event['file_id']
        uploaded_by = event['uploaded_by']

        filename = key.split("/")[-1]
        local_path = f"/tmp/{filename}"

        print(f"Downloading s3://{bucket}/{key} to {local_path}")
        s3.download_file(bucket, key, local_path)

        print("Running model inference...")
        if file_type == "image":
            tags = detect_tags_from_image(local_path)
        elif file_type == "video":
            tags = detect_tags_from_video(local_path, max_frames=15, frame_skip=60)
        else:
            print("Unsupported file type")
            tags = {}

        tag_list = [{"name": k, "count": v} for k, v in tags.items()]

        item = {
            "file_id": file_id,
            "file_name": key,
            "file_type": file_type,
            "s3_url": f"s3://{bucket}/{key}",
            "tags": tag_list,
            "thumbnail_url": (
                f"https://birdtag-manage-thumbnails.s3.amazonaws.com/thumbnails/{key.split('/')[-1]}"
                if file_type == "image" else ""
            ),
            "uploaded_by": uploaded_by,
            "upload_time": datetime.utcnow().isoformat()
        }

        table.put_item(Item=item)
        print("Saved to DynamoDB:", json.dumps(item, indent=2))

        return {
            "statusCode": 200,
            "body": json.dumps({"message": "Detection complete", "tags": tag_list})
        }

    except Exception as e:
        print("Error in DetectTags:", str(e))
        return {
            "statusCode": 500,
            "body": json.dumps({"error": str(e)})
        }
