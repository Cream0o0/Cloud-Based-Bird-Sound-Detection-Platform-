import os
import json
import tempfile
import boto3
import numpy as np
import sys

# Add local directory to import path
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

# from birdnet_analyzer.model import load_model, predict
# from birdnet_analyzer.audio import open_audio_file

import warnings
warnings.filterwarnings("ignore", category=UserWarning, module="numba")
print("[DEBUG] Starting detect_audio.py")
print("[DEBUG] Importing birdnet_analyzer.model")
from birdnet_analyzer.model import load_model, predict
print("[DEBUG] Importing birdnet_analyzer.audio")
from birdnet_analyzer.audio import open_audio_file

# Load model once per container lifecycle
MODEL_PATH = os.path.join(
    os.getcwd(),
    "BirdNET-Analyzer-model-V2.4",
    "V2.4",
    "BirdNET_GLOBAL_6K_V2.4_Model_FP16.tflite"
)

LABELS_FILE = os.path.join(
    os.getcwd(),
    "BirdNET-Analyzer-model-V2.4",
    "V2.4",
    "BirdNET_GLOBAL_6K_V2.4_Labels.txt"
)

CONFIDENCE_THRESHOLD = 0.5

# Load the TFLite model
print("[DEBUG] Loading model...")
load_model(MODEL_PATH)
print("[DEBUG] Loaded model.")

# Load class labels
with open(LABELS_FILE, "r", encoding="utf-8") as f:
    CLASS_LABELS = [line.strip() for line in f.readlines()]
print("[DEBUG] Loaded labels:", len(CLASS_LABELS))

def lambda_handler(event, context):
    print("[DEBUG] Inside lambda_handler")
    try:
        print("[DEBUG] Event type:", type(event))
        print("[DEBUG] Event contents:", json.dumps(event))
        return {
            "statusCode": 200,
            "body": json.dumps({"message": "Lambda handler ran successfully!"})
        }
    except Exception as e:
        print("[ERROR] lambda_handler failed:", str(e))
        return {
            "statusCode": 500,
            "body": json.dumps({"error": str(e)})
        }

    # # ✅ Unwrap SNS if necessary
    # if "Records" in event and event["Records"][0].get("EventSource") == "aws:sns":
    #     try:
    #         sns_message = json.loads(event["Records"][0]["Sns"]["Message"])
    #         event = sns_message
    #     except Exception as e:
    #         return _error(f"Failed to parse SNS message: {e}")

    # # ✅ Extract S3 info
    # try:
    #     record = event["Records"][0]
    #     bucket = record["s3"]["bucket"]["name"]
    #     key = record["s3"]["object"]["key"]
    # except Exception as e:
    #     return _error(f"Malformed S3 event: {e}")

    # if not key.lower().endswith(".wav"):
    #     return _error("Only .wav files are supported.")

    # with tempfile.TemporaryDirectory() as tmpdir:
    #     local_path = os.path.join(tmpdir, os.path.basename(key))

    #     try:
    #         boto3.client("s3").download_file(bucket, key, local_path)
    #     except Exception as e:
    #         return _error(f"Failed to download file from S3: {e}")

    #     try:
    #         audio, sr = open_audio_file(local_path)
    #         print(f"[INFO] Audio shape: {audio.shape}, SR: {sr}")
    #         predictions = predict([audio])[0]  # shape: (num_classes,)
    #     except Exception as e:
    #         return _error(f"Model failed: {e}")

    #     tag_dict = {}
    #     for i, score in enumerate(predictions):
    #         if score >= CONFIDENCE_THRESHOLD:
    #             tag_dict[CLASS_LABELS[i]] = round(float(score), 3)

    #     return {
    #         "statusCode": 200,
    #         "body": json.dumps({
    #             "bucket": bucket,
    #             "key": key,
    #             "detected_tags": tag_dict
    #         })
    #     }


# def _error(msg, code=500):
#     print("[ERROR]", msg)
#     return {
#         "statusCode": code,
#         "body": json.dumps({"error": msg})
#     }
