"use client"

import { Bell } from "lucide-react"
import { Input } from "@/components/ui/input"
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem
} from "@/components/ui/dropdown-menu"

import {
  Avatar,
  AvatarImage,
  AvatarFallback
} from "@/components/ui/avatar"

import { useAuth } from "@/lib/auth-context"

export function Header() {
  const { user } = useAuth()

  return (
    <header className="flex h-16 items-center justify-between border-b px-6">
      <div className="w-96">
        <Input placeholder="Search..." />
      </div>

      <div className="flex items-center gap-4">

        <Bell className="h-5 w-5 text-muted-foreground cursor-pointer" />

        <DropdownMenu>
          <DropdownMenuTrigger>

            <Avatar className="cursor-pointer">
              {user?.profileImageUrl && (
                <AvatarImage src={user.profileImageUrl} />
              )}
              <AvatarFallback>
                {user?.name?.slice(0,2).toUpperCase()}
              </AvatarFallback>
            </Avatar>

          </DropdownMenuTrigger>

          <DropdownMenuContent align="end">
            <DropdownMenuItem>Profile</DropdownMenuItem>
            <DropdownMenuItem>Settings</DropdownMenuItem>
            <DropdownMenuItem>Logout</DropdownMenuItem>
          </DropdownMenuContent>

        </DropdownMenu>

      </div>
    </header>
  )
}
