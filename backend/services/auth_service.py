import jwt
from flask import request, abort
from functools import wraps
import os

from dotenv import load_dotenv

load_dotenv()

JWT_SECRET = os.getenv("JWT_SECRET")
JWT_ALGORITHM = "HS256"

def generate_token(user):
    payload = {
        "id": user["id"],
        "name": user["name"],
        "email": user["email"],
        "role": user["role"]
    }
    return jwt.encode(payload, JWT_SECRET, algorithm=JWT_ALGORITHM)


def authentication():
    if request.method == "OPTIONS":
        return 

    try:
        token = request.headers.get("Authorization", "1 1").split(" ")[1]
        payload = jwt.decode(token, JWT_SECRET, algorithms=[JWT_ALGORITHM])
        request.user = payload
    except jwt.exceptions.PyJWTError as e:
        print(e)
        abort(401, "You are unauthorized")

def authorization(role: str):
    if request.method == "OPTIONS":
        return 

    print(request.user)
    if not request.user.get("role") == role:
        abort(403, "unAuthorized")

def required_role(role: str):
    def authorization_decorator(func):
        @wraps(func)
        def wrapper(*args, **kwargs):
            authorization(role)
            return func(*args, **kwargs)
        return wrapper
    return authorization_decorator

def auth_decorator(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        authentication()
        return func(*args, **kwargs)
    return wrapper




        