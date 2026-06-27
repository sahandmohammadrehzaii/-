export const roles = ["user", "admin", "support", "teacher"] as const

export type Role = (typeof roles)[number]

export const manageableRoles: Role[] = ["admin", "support", "teacher"]

export const roleLabels: Record<Role, string> = {
  user: "user",
  admin: "admin",
  support: "support",
  teacher: "teacher",
}

export function isRole(role: unknown): role is Role {
  return typeof role === "string" && roles.includes(role as Role)
}

