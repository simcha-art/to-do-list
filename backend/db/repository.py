from pymongo.collection import Collection
from bson import ObjectId
from db.connection import users_collection, missions_collection, groups_collection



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
        doc = self.collection.find_one({"_id": ObjectId(id)})
        if doc:
            BaseRepository.fix_doc_id(doc)
            doc = self.join(doc)
        return doc


    def get(self, **filters):
        docs = []
        for doc in self.collection.find(filters):
            self.fix_doc_id(doc)
            self.join(doc)
            docs.append(doc)
        return docs

    def join(self, doc):
        return doc
    
    @staticmethod
    def fix_doc_id(doc):
        doc["id"] = str(doc["_id"])
        del doc["_id"]
        return doc

class UserRepository(BaseRepository):
    def __init__(self):
        super().__init__(users_collection)

    def join(self, doc):
        managed_group = GroupRepository().get({"admin_id": doc["id"]})
        doc["managed_group"] = managed_group[0] if managed_group else None
        doc["missions"] = MissionRepository().get({"user_id": doc["id"]})
        return doc

    def get_by_email(self, email):
        doc = self.collection.find_one({"email": email})
        if doc:
            self.fix_doc_id(doc)
            self.join(doc)
        return doc

class MissionRepository(BaseRepository):
    def __init__(self):
        super().__init__(missions_collection)

class GroupRepository(BaseRepository):
    def __init__(self):
        super().__init__(groups_collection)

    def join(self, doc):
        doc["users"] = UserRepository().get({"group_id": doc["id"]})
        admin = BaseRepository(users_collection).get({"id": doc["admin_id"]})[0]
        del admin["password"]
        del admin["group_id"]
        doc["admin"] = admin
        return doc





