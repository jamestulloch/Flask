import os 
from pymongo import MongoClient

MONGO_URI = os.environ.get(
    "MONGO_URI", "mongodb://root:example@mongodb:27017/mydb?authSource=admin"
)

class Connection:
    def __new__(cls, database:str):
        client = MongoClient(MONGO_URI)
        return client[database]
