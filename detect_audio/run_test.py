# run_test.py
import json
from detect_audio import handler

with open("test_event.json") as f:
    event = json.load(f)

context = {}
print("Running handler with test event...")
response = handler(event, context)
print("Response:", response)
