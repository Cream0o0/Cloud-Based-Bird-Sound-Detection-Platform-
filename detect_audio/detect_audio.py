import os
import json
import uuid
import boto3
import tempfile
import soundfile as sf
import numpy as np
from datetime import datetime
from scipy.signal import resample
from birdnet_analyzer import model, config, utils

SCRIPT_DIR = os.path.dirname(__file__)

# AWS clients
s3 = boto3.client("s3")
dynamodb = boto3.resource("dynamodb")

# DynamoDB table name (set via Lambda env variable)
TABLE_NAME = os.environ.get("BIRDTAG_TABLE", "birdtag-media-metadata")


def split_signal(samples, sample_rate, sig_length, overlap):
    hop_size = int((sig_length - overlap) * sample_rate)
    win_size = int(sig_length * sample_rate)

    segments = []
    for start in range(0, len(samples) - win_size + 1, hop_size):
        end = start + win_size
        segments.append(samples[start:end])

    return segments


def run_detection(audio_path):
    config.MODEL_PATH = os.path.join(SCRIPT_DIR, "labels", "BirdNET_GLOBAL_6K_V2.4_Model_FP16.tflite")
    config.LABELS_FILE = os.path.join(SCRIPT_DIR, "labels", "BirdNET_GLOBAL_6K_V2.4_Labels.txt")
    config.SAMPLE_RATE = 48000
    config.SIG_LENGTH = 3.0
    config.SIG_OVERLAP = 0.0
    config.TFLITE_THREADS = 1

    model.load_model()

    # Load audio
    samples, sr = sf.read(audio_path, always_2d=False)
    print(f"Loaded audio at {sr} Hz")

    # Convert to mono if needed
    if samples.ndim > 1:
        samples = samples.mean(axis=1)

    # Resample if needed
    if sr != config.SAMPLE_RATE:
        print(f"Resampling from {sr} Hz to {config.SAMPLE_RATE} Hz")
        num_samples = round(len(samples) * config.SAMPLE_RATE / sr)
        samples = resample(samples, num_samples)

    # Segment and predict
    segments = split_signal(samples, config.SAMPLE_RATE, config.SIG_LENGTH, config.SIG_OVERLAP)
    predictions = model.predict(segments)
    avg_scores = predictions.mean(axis=0)

    labels = utils.read_lines(config.LABELS_FILE)
    top_indices = avg_scores.argsort()[::-1][:5]

    results = []
    for i in top_indices:
        score = avg_scores[i]
        if score > 0.1:
            label = labels[i]
            species = label.split("_")[-1].strip()
            results.append({"name": species})

    return results


def handler(event, context):
    print("Received event:", json.dumps(event))

    for record in event["Records"]:
        sns_message = json.loads(record["Sns"]["Message"])
        s3_record = sns_message["Records"][0]["s3"]
        bucket = s3_record["bucket"]["name"]
        key = s3_record["object"]["key"]

        if not key.startswith("audio/"):
            print(f"Skipping non-audio file: {key}")
            continue

        with tempfile.NamedTemporaryFile(suffix=".wav") as temp_audio:
            s3.download_file(bucket, key, temp_audio.name)
            print(f"Downloaded file: {key}")
            tags = run_detection(temp_audio.name)

        # Metadata
        file_id = str(uuid.uuid4())
        file_name = key
        file_type = "audio"
        s3_url = f"s3://{bucket}/{key}"
        upload_time = datetime.utcnow().isoformat()
        head = s3.head_object(Bucket=bucket, Key=key)
        uploaded_by = head["Metadata"].get("uploaded_by", "unknown@birdtag.app")

        dynamo_item = {
            "file_id": file_id,
            "file_name": file_name,
            "file_type": file_type,
            "s3_url": s3_url,
            "tags": tags,
            "thumbnail_url": "",
            "upload_time": upload_time,
            "uploaded_by": uploaded_by
        }

        table = dynamodb.Table(TABLE_NAME)
        table.put_item(Item=dynamo_item)
        print(f"Inserted metadata for {key} into {TABLE_NAME}")

    return {
        "statusCode": 200,
        "body": "Processed audio file(s) and updated metadata"
    }
