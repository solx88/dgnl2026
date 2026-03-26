from dataclasses import dataclass


@dataclass
class MenuItem:
    code: str
    label: str
    path: str
    icon_name: str | None
    sort_order: int


@dataclass
class MenuGroup:
    code: str
    label: str
    sort_order: int
    items: list[MenuItem]
