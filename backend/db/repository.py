from pymongo.collection import Collection
from db.connection import users_collection, missions_collection, groups_collection



class BaseRepository:

    def __init__(self, collection: Collection):
        self.collection = collection

    def create(self, data: dict):
        id = self.generate_id()
        data["id"] = id
        self.collection.insert_one(data)
        return self.get_by_id(id)

    def update(self, id: int, data: dict):
        self.collection.update_one({"id": id}, {"$set" : data})
        return self.get_by_id(id)

    def get_by_id(self, id: str):
        doc = self.collection.find_one({"id": id})
        if doc:
            self.fix_doc_id(doc)
            doc = self.join(doc)
        return doc


    def get(self, **filters):
        docs = []
        for doc in self.collection.find(filters):
            self.fix_doc_id(doc)
            self.join(doc)
            docs.append(doc)
        print("docs: ", docs)
        return docs

    def join(self, doc):
        return doc

    def generate_id(self) -> int:
        all = self.get()
        max_id = all[-1]["id"] if all else 0
        return max_id + 1
    
    @staticmethod
    def fix_doc_id(doc):
        del doc["_id"]
        return doc

class UserRepository(BaseRepository):
    def __init__(self):
        super().__init__(users_collection)

    def join(self, doc):
        managed_group = GroupRepository().get(admin_id=doc["id"])
        doc["managed_group"] = managed_group[0] if managed_group else None
        doc["missions"] = MissionRepository().get(user_id=doc["id"])
        return doc

    def get_by_email(self, email):
        doc = self.collection.find_one({"email": email.lower()})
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
        doc["users"] = UserRepository().get(group_id=doc["id"])
        admin = BaseRepository(users_collection).get(id=doc["admin_id"])[0]
        del admin["password"]
        doc["admin"] = admin
        return doc





