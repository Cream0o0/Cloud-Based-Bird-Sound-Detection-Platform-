import json
import boto3
from datetime import datetime
from ultralytics import YOLO
from collections import defaultdict

s3_client = boto3.client('s3')
dynamodb = boto3.resource('dynamodb')
table = dynamodb.Table('birdtag-media-metadata')

model = YOLO("model.pt")

def lambda_handler(event, context):
    try:
        print("Raw event received:", json.dumps(event))

        # Handle both API Gateway and console test formats
        if "bucket" in event and "key" in event:
            body = event
        else:
            raw_body = event.get("body", "{}")
            if isinstance(raw_body, str):
                body = json.loads(raw_body)
            else:
                body = raw_body

        print("Parsed body:", body)

        bucket = body["bucket"]
        key = body["key"]
        file_type = body["file_type"]
        uploaded_by = body["uploaded_by"]

        file_name = key.split("/")[-1]
        temp_path = f"/tmp/{file_name}"

        print(f"Downloading s3://{bucket}/{key} to {temp_path}")
        s3_client.download_file(bucket, key, temp_path)

        print("Running model inference...")
        results = model(source=temp_path, stream=True)

        tag_counts = defaultdict(int)
        for r in results:
            if r.names and r.boxes:
                for c in r.boxes.cls:
                    tag = r.names[int(c)]
                    tag_counts[tag] += 1

        print("Detected tags:", dict(tag_counts))

        # Search DynamoDB for matching files
        response = table.scan()
        items = response.get("Items", [])
        matched_urls = []

        for item in items:
            tags_in_item = {t["name"].lower(): t["count"] for t in item.get("tags", [])}
            if all(tags_in_item.get(tag.lower(), 0) >= count for tag, count in tag_counts.items()):
                if item["file_type"] == "image":
                    url = item.get("thumbnail_url", "")
                    if url:
                        matched_urls.append(url)
                elif item["file_type"] == "video":
                    matched_urls.append(item.get("s3_url", ""))

        return {
            "statusCode": 200,
            "body": json.dumps({
                "tags": dict(tag_counts),
                "matched": matched_urls
            })
        }

    except Exception as e:
        print("Error:", str(e))
        return {
            "statusCode": 500,
            "body": json.dumps({"error": str(e)})
        }
