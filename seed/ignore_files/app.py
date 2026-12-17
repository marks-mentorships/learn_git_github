import os

API_KEY = os.environ.get("API_KEY", "")
print("Sam's bakery app, key set:", bool(API_KEY))
