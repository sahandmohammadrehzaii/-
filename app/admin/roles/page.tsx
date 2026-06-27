import { requireAdminFromDb } from "@/lib/admin-access"
import AdminRoleClient from "../admin-role-client"

export default async function AdminRolesPage() {
  await requireAdminFromDb()

  return <AdminRoleClient />
}
