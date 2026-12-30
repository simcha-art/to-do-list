from flask import Blueprint, request, jsonify, abort
from services.missions_service import mission_service
from services.auth_service import authentication
import os
from dotenv import load_dotenv

load_dotenv()
JWT_SECRET = os.getenv("JWT_SECRET")
JWT_ALGORITHM = "HS256"



router = Blueprint("missions", __name__)

@router.before_request
def authenticate():
    authentication()


@router.get("")
def get_missions_by_user_id():
    filter = request.args.to_dict()
    filter["user_id"] = int(filter.get("user_id", -1))
    missions = mission_service.get_missions_by_filters(filter)
    return jsonify({"success": True, "data": missions}), 200

@router.get("/<int:id>")
def get_mission_by_id(id):
    mission = mission_service.get_by_id(id)
    if not mission:
        abort(404, f"mission {id} not found")
    return jsonify({"success": True, "data": mission})


@router.post("")
def create_mission():
    body = request.get_json()
    new_mission = mission_service.create(body)
    return jsonify({"success": True, "data": new_mission}), 201

    

@router.put("/<int:id>")
def update_mission_details(id):
    body = request.get_json()
    updated_mission = mission_service.update(id, body)
    if not updated_mission:
        abort(404, f"mission {id} not found")

    return jsonify({"success": True, "data": updated_mission}), 200

    
