from flask import Blueprint, jsonify, abort, request
from services.auth_service import authentication, required_role
from services.groups_service import group_service
import os
from dotenv import load_dotenv


load_dotenv()
JWT_SECRET = os.getenv("JWT_SECRET")
JWT_ALGORITHM = "HS256"




router = Blueprint("groups", __name__)

@router.before_request
def authenticate():
    authentication()

@router.post("")
@required_role("p_admin")
def create_group():
    body = request.get_json()
    new_group = group_service.create(body)
    return jsonify({"success": True, "data": new_group}), 201

@router.get("")
@required_role("p_admin")
def get_all_groups():
    all_groups = group_service.get_by_filter({})
    return jsonify({"success": True, "data": all_groups}), 200

@router.put("/add-user")
@required_role("group_admin")
def add_user_to_group():
    body = request.get_json()
    updated_group = group_service.add_user(body)
    return jsonify({"success": True, "data": updated_group})

@router.put("/remove-user")
@required_role("group_admin")
def remove_user_from_group():
    body = request.get_json()
    updated_group = group_service.remove_user(body)
    return jsonify({"success": True, "data": updated_group})

@router.get("/<string:id>")
def get_group_by_id(id):
    founded_group = group_service.get_by_id(id)
    if not founded_group:
        abort(404, f"group {id} not found")
    return jsonify({"success": True, "data": founded_group}), 200

