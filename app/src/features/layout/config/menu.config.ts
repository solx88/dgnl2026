import {
  BarChart2,
  CheckSquare,
  FileText,
  LayoutDashboard,
  Settings,
  Shield,
  UserCircle,
  Users,
  type LucideIcon,
} from 'lucide-react'

/** Map icon_name (từ backend) → Lucide component */
export const ICON_MAP: Record<string, LucideIcon> = {
  LayoutDashboard,
  UserCircle,
  Users,
  Shield,
  Settings,
  FileText,
  CheckSquare,
  BarChart2,
}

/** Fallback icon khi icon_name không tìm thấy */
export { LayoutDashboard as DefaultIcon }
