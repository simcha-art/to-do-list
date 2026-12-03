from pydantic import BaseModel, EmailStr
from db.connection import session
from db.repository import GroupRepository, UserRepository
from flask import abort


class CreateSchema(BaseModel):
    admin_email: EmailStr
    name: str

class HandleUser(BaseModel):
    user_email: EmailStr
    group_id: int


class GroupService:
    def __init__(self, groups_repo: type[GroupRepository], users_repo: type[UserRepository]):
        self.session = session
        self.groups_repo = groups_repo
        self.users_repo = users_repo

    def create(self, data):
        valid_data = CreateSchema(**data).model_dump()
        name, admin_email  = valid_data["name"], valid_data["admin_email"]
        with self.session() as current_session:
            users_repo = self.users_repo(current_session)
            groups_repo = self.groups_repo(current_session)
            user = users_repo.get_by_email(admin_email)
            if not user:
                abort(404, f"user with email {admin_email} not found")
            if user.role == "group_admin":
                abort(409, "The user is already an admin of another group")
            elif user.role == "p_admin":
                abort(400, "primary admin connot be change to a group admin")
            user = users_repo.update(user, {"role": "group_admin"})
            admin_id = user.id
            return groups_repo.create({"name": name, "admin_id": admin_id}).to_dict()

    def get_by_filter(self, filters: dict):
        filters = filters if filters else {}
        with self.session() as current_session:
            return list(group.to_dict() for group in self.groups_repo(current_session).get(**filters))

    def get_by_id(self, id: int):
        with self.session() as current_session: 
            group = self.groups_repo(current_session).get_by_id(id)
            if group:
                group = group.to_dict()
                
        return group


    def add_user(self, data):
        valid_data = HandleUser(**data).model_dump()
        group_id = valid_data.get("group_id")
        user_email = valid_data.get("user_email")
        with self.session() as current_session:
            users_repo = self.users_repo(current_session)
            groups_repo = self.groups_repo(current_session)
            group = groups_repo.get_by_id(group_id)
            user = users_repo.get_by_email(user_email)
            if not user: 
                abort(404, f"user with email {user_email} not found")
            elif user.group_id:
                abort(409, f"The user already has a group")
            user = users_repo.update(user, {"group_id": group_id})
            return users_repo.get_by_id(group.admin_id).to_dict()

    def remove_user(self, data):
        valid_data = HandleUser(**data).model_dump()
        group_id = valid_data.get("group_id")
        user_email = valid_data.get("user_email")
        with self.session() as current_session:
            users_repo = self.users_repo(current_session)
            groups_repo = self.groups_repo(current_session)
            group = groups_repo.get_by_id(group_id)
            user = users_repo.get_by_email(user_email)
            if not user: 
                abort(404, f"user with email {user_email} not found")
            elif user.group_id != group_id:
                abort(400, f"The user is already not in this group")
            user = users_repo.update(user, {"group_id": None})
            return users_repo.get_by_id(group.admin_id).to_dict()


group_service = GroupService(GroupRepository, UserRepository)