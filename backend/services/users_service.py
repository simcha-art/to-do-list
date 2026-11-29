from pydantic import BaseModel, EmailStr
from typing import Literal
from db.connection import session
from db.repository import UserRepository
from bcrypt import checkpw, gensalt, hashpw


Role = Literal["p_admin", "group_admin", "user"]

class NewUserSchema(BaseModel):
    name: str
    email: EmailStr
    password: str
    role: Role = "user"
    

class UpdateUserSchema(BaseModel):
    name: str | None = None
    email: EmailStr | None = None
    password: str | None = None
    role: Role | None = None

class LoginSchema(BaseModel):
    email: EmailStr
    password: str



class UsersService:
    def __init__(self, repo: type[UserRepository]):
        self.session = session
        self.repo = repo

    def login(self, body):
        valid_data = LoginSchema(**body).model_dump()
        email = valid_data["email"]
        password: str = valid_data["password"]
        with self.session() as current_session:
            user = self.repo(current_session).get_by_email(email)
            if user:
                user = user.to_dict()
                if checkpw(password.encode("utf-8"), user["password"].encode("utf-8")):
                    return user
        return None

    def register(self, body):
        valid_data = NewUserSchema(**body).model_dump()
        valid_data["password"] = hashpw(valid_data["password"].encode("utf-8"), gensalt()).decode("utf-8")
        with self.session() as current_session:
            return self.repo(current_session).create(valid_data).to_dict()

    def update(self, id, body):
        valid_data = UpdateUserSchema(**body).model_dump(exclude_none=True)
        password: str = valid_data.get("password")
        if password:
            valid_data["password"] = hashpw(password.encode("utf-8"), gensalt()).decode("utf-8")
        with self.session() as current_session:
            origin_user = self.repo(current_session).get_by_id(id)
            if not origin_user:
                return None
            return self.repo(current_session).update(origin_user, valid_data).to_dict()

    def get_by_email(self, email):
        with self.session() as current_session:
            user = self.repo(current_session).get_by_email(email)
            if user:
                user = user.to_dict()
        return user



user_service = UsersService(UserRepository)