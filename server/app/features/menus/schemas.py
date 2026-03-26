from pydantic import BaseModel


class MenuItemResponse(BaseModel):
    code: str
    label: str
    path: str
    icon_name: str | None = None


class MenuGroupResponse(BaseModel):
    code: str
    label: str
    items: list[MenuItemResponse]
