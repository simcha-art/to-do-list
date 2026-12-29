import os
from dotenv import load_dotenv
from pymongo import MongoClient

load_dotenv()


MONGO_URI = os.getenv("MONGO_URI")
client = MongoClient(MONGO_URI)
db = client["to-dos-data"]
users_collection = db["users"]
missions_collection = db["missions"]
groups_collection = db["collections"]



