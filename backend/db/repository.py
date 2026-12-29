import bcrypt
from pymongo.collection import Collection
from bson import ObjectId



class BaseRepository:

    def __init__(self, collection: Collection):
        self.collection = collection

    def create(self, data: dict):
        result = self.collection.insert_one(data)
        return self.get_by_id(str(result.inserted_id))

    def update(self, id: str, data: dict):
        self.collection.update_one({"_id": ObjectId(id)}, data)
        return self.get_by_id(id)

    def get_by_id(self, id: str):
        return BaseRepository.fix_doc_id(self.collection.find_one({"_id": ObjectId(id)}))

    def get(self, **filters):
        return list(BaseRepository.fix_doc_id(doc) for doc in self.collection.find(filters))

    @staticmethod
    def fix_doc_id(doc):
        doc["id"] = str(doc["_id"])
        del doc["_id"]
        return doc

class UserRepository(BaseRepository):
    def get_by_email(self, email):
        return BaseRepository.fix_doc_id(self.collection.find_one({"email": email}))

class MissionRepository(BaseRepository):
    pass

class GroupRepository(BaseRepository):
    pass





