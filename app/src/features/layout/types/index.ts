export interface UserProfile {
  id: string
  fullName: string
  roleCode: string
}

export interface MenuItem {
  code: string
  label: string
  path: string
  icon_name: string | null
}

export interface MenuGroup {
  code: string
  label: string
  items: MenuItem[]
}
