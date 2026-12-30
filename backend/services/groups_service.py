from pydantic import BaseModel, EmailStr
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
        self.groups_repo = groups_repo
        self.users_repo = users_repo

    def create(self, data):
        valid_data = CreateSchema(**data).model_dump()
        name, admin_email  = valid_data["name"], valid_data["admin_email"]
        user = self.users_repo.get_by_email(admin_email)
        if not user:
            abort(404, f"user with email {admin_email} not found")
        if user["role"] == "group_admin":
            abort(409, "The user is already an admin of another group")
        elif user["role"] == "p_admin":
            abort(400, "primary admin connot be change to a group admin")
        user = self.users_repo.update(user["id"], {"role": "group_admin"})
        admin_id = user["id"]
        return self.groups_repo.create({"name": name, "admin_id": admin_id})

    def get_by_filter(self, filters: dict):
        filters = filters if filters else {}
        return self.groups_repo.get(**filters)

    def get_by_id(self, id: int):
        return self.groups_repo.get_by_id(id)
                

    def add_user(self, data):
        valid_data = HandleUser(**data).model_dump()
        group_id = valid_data.get("group_id")
        user_email = valid_data.get("user_email")
        group = self.groups_repo.get_by_id(group_id)
        user = self.users_repo.get_by_email(user_email)
        if not user: 
            abort(404, f"user with email {user_email} not found")
        elif user["group_id"]:
            abort(409, f"The user already has a group")
        user = self.users_repo.update(user["id"], {"group_id": group_id})
        return self.users_repo.get_by_id(group["admin_id"])

    def remove_user(self, data):
        valid_data = HandleUser(**data).model_dump()
        group_id = valid_data.get("group_id")
        user_email = valid_data.get("user_email")
        group = self.groups_repo.get_by_id(group_id)
        user = self.users_repo.get_by_email(user_email)
        if not user: 
            abort(404, f"user with email {user_email} not found")
        elif user["group_id"] != group_id:
            abort(400, f"The user is not in this group")
        user = self.users_repo.update(user, {"group_id": None})
        return self.users_repo.get_by_id(group["admin_id"])


group_service = GroupService(GroupRepository(), UserRepository())