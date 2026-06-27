// app/admin/admin-role-client.tsx
"use client"

import { useEffect, useMemo, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  manageableRoles,
  roleLabels,
  type Role,
  isRole,
} from "@/lib/roles"

type User = {
  id: number
  name: string
  email: string
  phone: string | null
  profile_image_url: string | null
  roles: Role[] | string | null
  created_at: string
}

function normalizeRoles(rawRoles: User["roles"]): Role[] {
  if (!rawRoles) return ["user"]

  let roles: unknown = rawRoles

  if (typeof rawRoles === "string") {
    try {
      roles = JSON.parse(rawRoles)
    } catch {
      roles = rawRoles.split(",").map((role) => role.trim())
    }
  }

  if (!Array.isArray(roles)) return ["user"]

  const cleanedRoles = roles.filter(isRole)

  return cleanedRoles.length > 0 ? cleanedRoles : ["user"]
}

export default function AdminRoleClient() {
  const [users, setUsers] = useState<User[]>([])
  const [search, setSearch] = useState("")
  const [loadingUsers, setLoadingUsers] = useState(false)
  const [processingKey, setProcessingKey] = useState<string | null>(null)

  async function getUsers(searchText = "") {
    try {
      setLoadingUsers(true)

      const params = new URLSearchParams()

      if (searchText.trim()) {
        params.set("search", searchText.trim())
      }

      const res = await fetch(`/api/admin/users?${params.toString()}`, {
        method: "GET",
        cache: "no-store",
      })

      const data = await res.json()

      if (!res.ok || !data.success) {
        console.error(data.error || "Failed to load users")
        return
      }

      setUsers(data.users)
    } catch (error) {
      console.error("get users error:", error)
    } finally {
      setLoadingUsers(false)
    }
  }

  async function assignRole(userId: number, role: Role) {
    try {
      const key = `${userId}-${role}-assign`
      setProcessingKey(key)

      const res = await fetch("/api/admin/assign-role", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userId,
          role,
        }),
      })

      const data = await res.json()

      if (!res.ok || !data.success) {
        alert(data.error || "Failed to assign role")
        return
      }

      await getUsers(search)
    } catch (error) {
      console.error("assign role error:", error)
      alert("Failed to assign role")
    } finally {
      setProcessingKey(null)
    }
  }

  async function removeRole(userId: number, role: Role) {
    try {
      const confirmed = window.confirm(
        `Are you sure you want to remove "${roleLabels[role]}" role from this user?`
      )

      if (!confirmed) return

      const key = `${userId}-${role}-remove`
      setProcessingKey(key)

      const res = await fetch("/api/admin/remove-role", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userId,
          role,
        }),
      })

      const data = await res.json()

      if (!res.ok || !data.success) {
        alert(data.error || "Failed to remove role")
        return
      }

      await getUsers(search)
    } catch (error) {
      console.error("remove role error:", error)
      alert("Failed to remove role")
    } finally {
      setProcessingKey(null)
    }
  }

  useEffect(() => {
    getUsers()
  }, [])

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      getUsers(search)
    }, 400)

    return () => clearTimeout(timeoutId)
  }, [search])

  const normalizedUsers = useMemo(() => {
    return users.map((user) => ({
      ...user,
      normalizedRoles: normalizeRoles(user.roles),
    }))
  }, [users])

  return (
    <main className="mx-auto max-w-7xl space-y-6 p-8">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold">User Role Manager</h1>
        <p className="text-sm text-muted-foreground">
          Manage multiple roles for each user. Users can have admin, support and teacher roles at the same time.
        </p>
      </div>

      <div className="max-w-md">
        <Input
          placeholder="Search by name, email, phone or user ID..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="overflow-hidden rounded-lg border">
        <table className="w-full border-collapse text-sm">
          <thead className="bg-muted">
            <tr>
              <th className="border-b px-4 py-3 text-left">ID</th>
              <th className="border-b px-4 py-3 text-left">User</th>
              <th className="border-b px-4 py-3 text-left">Email</th>
              <th className="border-b px-4 py-3 text-left">Phone</th>
              <th className="border-b px-4 py-3 text-left">Roles</th>
              <th className="border-b px-4 py-3 text-left">Actions</th>
            </tr>
          </thead>

          <tbody>
            {loadingUsers ? (
              <tr>
                <td colSpan={6} className="px-4 py-6 text-center text-muted-foreground">
                  Loading users...
                </td>
              </tr>
            ) : normalizedUsers.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-6 text-center text-muted-foreground">
                  No users found.
                </td>
              </tr>
            ) : (
              normalizedUsers.map((user) => (
                <tr key={user.id} className="border-b last:border-b-0">
                  <td className="px-4 py-3">{user.id}</td>

                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      {user.profile_image_url ? (
                        <img
                          src={user.profile_image_url}
                          alt={user.name || "User"}
                          className="h-9 w-9 rounded-full object-cover"
                        />
                      ) : (
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-muted text-xs font-medium">
                          {user.name?.charAt(0)?.toUpperCase() || "U"}
                        </div>
                      )}

                      <span className="font-medium">{user.name || "Unnamed user"}</span>
                    </div>
                  </td>

                  <td className="px-4 py-3">{user.email}</td>
                  <td className="px-4 py-3">{user.phone || "-"}</td>

                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-2">
                      {user.normalizedRoles.map((role) => (
                        <span
                          key={role}
                          className={
                            role === "admin"
                              ? "rounded-full bg-green-100 px-2 py-1 text-xs font-medium text-green-700"
                              : role === "support"
                                ? "rounded-full bg-blue-100 px-2 py-1 text-xs font-medium text-blue-700"
                                : role === "teacher"
                                  ? "rounded-full bg-amber-100 px-2 py-1 text-xs font-medium text-amber-700"
                                  : "rounded-full bg-gray-100 px-2 py-1 text-xs font-medium text-gray-700"
                          }
                        >
                          {roleLabels[role]}
                        </span>
                      ))}
                    </div>
                  </td>

                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-2">
                      {manageableRoles.map((role) => {
                        const hasRole = user.normalizedRoles.includes(role)
                        const assignKey = `${user.id}-${role}-assign`
                        const removeKey = `${user.id}-${role}-remove`

                        if (hasRole) {
                          return (
                            <Button
                              key={role}
                              size="sm"
                              variant="destructive"
                              onClick={() => removeRole(user.id, role)}
                              disabled={processingKey === removeKey}
                            >
                              {processingKey === removeKey
                                ? "Removing..."
                                : `Remove ${roleLabels[role]}`}
                            </Button>
                          )
                        }

                        return (
                          <Button
                            key={role}
                            size="sm"
                            variant="outline"
                            onClick={() => assignRole(user.id, role)}
                            disabled={processingKey === assignKey}
                          >
                            {processingKey === assignKey
                              ? "Assigning..."
                              : `Assign ${roleLabels[role]}`}
                          </Button>
                        )
                      })}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </main>
  )
}
