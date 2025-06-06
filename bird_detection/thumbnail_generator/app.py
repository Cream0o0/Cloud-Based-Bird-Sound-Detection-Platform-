import boto3
import os
import cv2
import numpy as np
from io import BytesIO

s3 = boto3.client('s3')

def lambda_handler(event, context):
    print("ThumbnailGenerator called")
    print(event)

    bucket = event['bucket']
    key = event['key']
    filename = key.split("/")[-1]
    file_id = event['file_id']

    # Download original image from S3
    original = s3.get_object(Bucket=bucket, Key=key)['Body'].read()
    np_img = np.frombuffer(original, np.uint8)
    image = cv2.imdecode(np_img, cv2.IMREAD_COLOR)

    # Resize thumbnail (width = 256px)
    h, w = image.shape[:2]
    new_w = 256
    new_h = int(h * (new_w / w))
    thumbnail = cv2.resize(image, (new_w, new_h), interpolation=cv2.INTER_AREA)

    # Encode image to JPEG
    _, buffer = cv2.imencode(".jpg", thumbnail)
    thumbnail_bytes = BytesIO(buffer.tobytes())

    # Upload thumbnail to another bucket
    thumb_key = key.replace("images/", "thumbnails/")
    s3.put_object(
        Bucket="birdtag-manage-thumbnails",
        Key=thumb_key,
        Body=thumbnail_bytes,
        ContentType="image/jpeg"
    )

    print(f"Thumbnail saved to birdtag-manage-thumbnails/{thumb_key}")
    return {"statusCode": 200, "thumbnail_key": thumb_key}
