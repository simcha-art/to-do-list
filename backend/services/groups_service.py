from pydantic import BaseModel
from db.connection import session
from db.repository import GroupRepository


class CreateSchema(BaseModel):
    admin_id: int
    name: str


class GroupService:
    def __init__(self, repo: type[GroupRepository]):
        self.session = session
        self.repo = repo

    def create(self, data):
        valid_data = CreateSchema.model_dump(**data)
        with self.session() as current_session:
            return self.repo(current_session).create(valid_data).to_dict()

    def get_by_filter(self, filters: dict):
        filters = filters if filters else {}
        with self.session() as current_session:
            return list(group.to_dict() for group in self.repo(current_session).get(**filters))

    def get_by_id(self, id: int):
        with self.session() as current_session: 
            group = self.repo(current_session).get_by_id(id)
            if group:
                group = group.to_dict()
                
        return group

group_service = GroupService(GroupRepository)