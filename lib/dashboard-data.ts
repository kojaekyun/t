export interface MetricWidget {
  id: string
  label: string
  value: string
  change: number
  trend: "up" | "down"
  sparkline: number[]
}

export interface Order {
  id: string
  customer: string
  email: string
  amount: number
  status: "completed" | "processing" | "pending" | "cancelled"
  date: string
  items: number
}

export interface Customer {
  id: string
  name: string
  email: string
  avatar: string
  totalSpent: number
  orders: number
  lastActive: string
}

export const metrics: MetricWidget[] = [
  {
    id: "revenue",
    label: "Revenue",
    value: "$48,352",
    change: 12.5,
    trend: "up",
    sparkline: [30, 40, 35, 50, 49, 60, 70, 91, 86, 95, 100, 110],
  },
  {
    id: "orders",
    label: "Orders",
    value: "2,420",
    change: 8.2,
    trend: "up",
    sparkline: [20, 25, 30, 28, 35, 40, 38, 45, 50, 48, 55, 60],
  },
  {
    id: "customers",
    label: "Customers",
    value: "1,210",
    change: -2.4,
    trend: "down",
    sparkline: [50, 48, 52, 45, 43, 46, 42, 40, 38, 41, 39, 36],
  },
  {
    id: "conversion",
    label: "Conversion",
    value: "3.24%",
    change: 4.1,
    trend: "up",
    sparkline: [2.1, 2.4, 2.3, 2.8, 2.6, 3.0, 2.9, 3.1, 3.0, 3.2, 3.1, 3.24],
  },
]

export const revenueChart = [
  { month: "Jan", revenue: 18600, expenses: 12400 },
  { month: "Feb", revenue: 22400, expenses: 13100 },
  { month: "Mar", revenue: 21200, expenses: 11800 },
  { month: "Apr", revenue: 28500, expenses: 14200 },
  { month: "May", revenue: 32100, expenses: 15600 },
  { month: "Jun", revenue: 35800, expenses: 16400 },
  { month: "Jul", revenue: 33200, expenses: 15100 },
  { month: "Aug", revenue: 38400, expenses: 17200 },
  { month: "Sep", revenue: 42100, expenses: 18600 },
  { month: "Oct", revenue: 40800, expenses: 17900 },
  { month: "Nov", revenue: 45200, expenses: 19400 },
  { month: "Dec", revenue: 48352, expenses: 20100 },
]

export const statusDistribution = [
  { name: "Completed", value: 62, fill: "hsl(175, 60%, 45%)" },
  { name: "Processing", value: 18, fill: "hsl(215, 80%, 52%)" },
  { name: "Pending", value: 12, fill: "hsl(30, 85%, 60%)" },
  { name: "Cancelled", value: 8, fill: "hsl(340, 65%, 55%)" },
]

export const orders: Order[] = [
  { id: "ORD-7821", customer: "Sarah Chen", email: "sarah@mail.com", amount: 1249.99, status: "completed", date: "2026-02-13", items: 3 },
  { id: "ORD-7820", customer: "Alex Rivera", email: "alex@mail.com", amount: 899.50, status: "processing", date: "2026-02-12", items: 2 },
  { id: "ORD-7819", customer: "Emma Wilson", email: "emma@mail.com", amount: 2150.00, status: "completed", date: "2026-02-12", items: 5 },
  { id: "ORD-7818", customer: "James Park", email: "james@mail.com", amount: 479.99, status: "pending", date: "2026-02-11", items: 1 },
  { id: "ORD-7817", customer: "Maria Garcia", email: "maria@mail.com", amount: 1850.00, status: "completed", date: "2026-02-11", items: 4 },
  { id: "ORD-7816", customer: "David Kim", email: "david@mail.com", amount: 320.00, status: "cancelled", date: "2026-02-10", items: 1 },
  { id: "ORD-7815", customer: "Lisa Johnson", email: "lisa@mail.com", amount: 1575.50, status: "completed", date: "2026-02-10", items: 3 },
  { id: "ORD-7814", customer: "Tom Brown", email: "tom@mail.com", amount: 690.00, status: "processing", date: "2026-02-09", items: 2 },
]

export const customers: Customer[] = [
  { id: "1", name: "Sarah Chen", email: "sarah@mail.com", avatar: "SC", totalSpent: 12480, orders: 18, lastActive: "2h ago" },
  { id: "2", name: "Alex Rivera", email: "alex@mail.com", avatar: "AR", totalSpent: 8920, orders: 12, lastActive: "5h ago" },
  { id: "3", name: "Emma Wilson", email: "emma@mail.com", avatar: "EW", totalSpent: 15200, orders: 24, lastActive: "1d ago" },
  { id: "4", name: "James Park", email: "james@mail.com", avatar: "JP", totalSpent: 6340, orders: 8, lastActive: "3h ago" },
  { id: "5", name: "Maria Garcia", email: "maria@mail.com", avatar: "MG", totalSpent: 21050, orders: 31, lastActive: "30m ago" },
  { id: "6", name: "David Kim", email: "david@mail.com", avatar: "DK", totalSpent: 4280, orders: 5, lastActive: "2d ago" },
]
