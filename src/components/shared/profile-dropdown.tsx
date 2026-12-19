"use client";

import * as React from "react";
import Link from "next/link";
import { User, Settings, Sparkles, BarChart3, Pencil } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { EditProfileDialog } from "@/components/shared/edit-profile-dialog";
import { useUser } from "@/hooks/use-nebula-data";
import { siteConfig } from "@/config/site";

export function ProfileDropdown() {
  const { data: user } = useUser();
  const [editOpen, setEditOpen] = React.useState(false);
  const initials = (user?.firstName ?? user?.fullName ?? "H").slice(0, 2).toUpperCase();

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button
            type="button"
            className="cursor-pointer rounded-full outline-none ring-offset-background focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            aria-label="Open profile menu"
          >
            <Avatar className="h-8 w-8 border border-border">
              {user?.avatarUrl ? <AvatarImage src={user.avatarUrl} alt={user.fullName} /> : null}
              <AvatarFallback className="bg-elevated text-primary">{initials}</AvatarFallback>
            </Avatar>
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56">
          <DropdownMenuLabel className="flex flex-col space-y-0.5 py-2">
            <span className="text-xs font-semibold">{user?.fullName ?? "Hanish Reddy"}</span>
            <span className="text-[11px] font-normal text-muted-foreground">
              {user?.email ?? "hanish@nebulaone.dev"}
            </span>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem onSelect={() => setEditOpen(true)}>
            <Pencil className="h-3.5 w-3.5" /> Change Profile
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link href="/settings#profile">
              <User className="h-3.5 w-3.5" /> User Profile
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link href="/assistant">
              <Sparkles className="h-3.5 w-3.5 text-primary" /> {siteConfig.aiName}
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link href="/analytics">
              <BarChart3 className="h-3.5 w-3.5" /> Analytics
            </Link>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem asChild>
            <Link href="/settings">
              <Settings className="h-3.5 w-3.5" /> Settings
            </Link>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <EditProfileDialog open={editOpen} onOpenChange={setEditOpen} />
    </>
  );
}
