from pydantic import BaseModel, EmailStr
from typing import Literal
from db.repository import UserRepository
from bcrypt import checkpw, gensalt, hashpw
from flask import abort


Role = Literal["p_admin", "group_admin", "user"]

class NewUserSchema(BaseModel):
    name: str
    email: EmailStr
    password: str
    role: Role = "user"
    group_id: int | None = None
    

class UpdateUserSchema(BaseModel):
    name: str | None = None
    email: EmailStr | None = None
    password: str | None = None
    role: Role | None = None
    group_id: int | None = None

class LoginSchema(BaseModel):
    email: EmailStr
    password: str



class UsersService:
    def __init__(self, repo: type[UserRepository]):
        self.repo = repo

    def login(self, body):
        valid_data = LoginSchema(**body).model_dump()
        email = valid_data["email"].lower()
        password: str = valid_data["password"]
        user = self.repo.get_by_email(email)
        if user:
            if checkpw(password.encode("utf-8"), user["password"].encode("utf-8")):
                return user
        return None

    def register(self, body):
        valid_data = NewUserSchema(**body).model_dump()
        valid_data["password"] = hashpw(valid_data["password"].encode("utf-8"), gensalt()).decode("utf-8")
        valid_data["email"] = valid_data["email"].lower()
        is_exist = self.repo.get_by_email(valid_data["email"])
        if is_exist:
            abort(409, "user is already exists")
        return self.repo.create(valid_data)

    def update(self, id, body):
        valid_data = UpdateUserSchema(**body).model_dump(exclude_none=True)
        password: str = valid_data.get("password")
        if password:
            valid_data["password"] = hashpw(password.encode("utf-8"), gensalt()).decode("utf-8")

        return self.repo.update(id, valid_data)

    def get_by_email(self, email):
        return self.repo.get_by_email(email)



user_service = UsersService(UserRepository())