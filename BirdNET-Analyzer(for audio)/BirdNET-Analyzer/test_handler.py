import json

def handler(event, context):
    print("Test handler is working!")
    return {
        "statusCode": 200,
        "body": json.dumps("Minimal success")
    }

if __name__ == "__main__":
    # Simulate event and context
    fake_event = {"test": "hello"}
    fake_context = type("Context", (), {})()
    print(handler(fake_event, fake_context))