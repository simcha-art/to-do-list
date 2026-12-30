from pydantic import BaseModel
from datetime import date as type_date
from db.repository import MissionRepository

class NewMissionSchema(BaseModel):
    title: str
    desc: str
    date: type_date
    is_finished: bool
    user_id: int

class UpdateMissionSchema(BaseModel):
    title: str | None = None
    desc: str | None = None
    date: type_date | None = None
    is_finished: bool | None = None



def valid_create_mission(body: dict):
    return NewMissionSchema(**body).model_dump()

def valid_update_mission(body: dict):
    return UpdateMissionSchema(**body).model_dump(exclude_none=True)


class MissionsService:
    def __init__(self, repo: type[MissionRepository]):
        self.repo = repo

    def get_missions_by_filters(self, filters: dict):
        return self.repo.get(**filters)

    def get_by_id(self, id):
        return self.repo.get_by_id(id)

    def create(self, body):
        valid_data = valid_create_mission(body)
        return self.repo.create(valid_data)

    def update(self, id, body):
        valid_data = valid_update_mission(body)
        return self.repo.update(id, valid_data)






mission_service = MissionsService(MissionRepository())