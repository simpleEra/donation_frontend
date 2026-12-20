import {
  Home,
  TrendingUp,
  Package,
  Image as ImageIcon,
  Megaphone,
  Building2,
  HandHeart,
  Receipt,
  Inbox,
  UserCircle,
  type LucideIcon,
} from 'lucide-react'

export interface SidebarItem {
  icon: LucideIcon
  label: string
  href: string
}

// Admin sidebar items
export const adminSidebarItems: SidebarItem[] = [
  { icon: Home, label: 'Overview', href: '/dashboard' },
  { icon: TrendingUp, label: 'Money Donations', href: '/dashboard/admin/donations' },
  { icon: Package, label: 'Item Donations', href: '/dashboard/admin/items' },
  { icon: ImageIcon, label: 'Banner', href: '/dashboard/admin/banner' },
  { icon: Megaphone, label: 'My Campaigns', href: '/dashboard/admin/campaigns' },
  { icon: Building2, label: 'Charity', href: '/dashboard/admin/charity' },
  { icon: Inbox, label: 'Inquiries', href: '/dashboard/admin/inquiries' },
]

// User (donor) sidebar items
export const userSidebarItems: SidebarItem[] = [
  { icon: Home, label: 'Overview', href: '/dashboard' },
  { icon: HandHeart, label: 'My Donations Item', href: '/dashboard/user/my-donations' },
  { icon: Receipt, label: 'Donations History', href: '/dashboard/user/payment-history' },
  { icon: UserCircle, label: 'Profile', href: '/dashboard/user/profile' },
]