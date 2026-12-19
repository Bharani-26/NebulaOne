"use client";

import * as React from "react";
import { RotateCcw, Database, Pencil } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { PageHeader } from "@/components/shared/page-header";
import { ThemeSwitcher } from "@/components/shared/theme-switcher";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { EditProfileDialog } from "@/components/shared/edit-profile-dialog";
import { useUser, usePreferences, useUpdatePreferences } from "@/hooks/use-nebula-data";
import { clearNebulaStorage } from "@/lib/storage";
import { siteConfig } from "@/config/site";

export function SettingsView() {
  const queryClient = useQueryClient();
  const { data: user } = useUser();
  const { data: prefs } = usePreferences();
  const updatePrefs = useUpdatePreferences();
  const [confirmOpen, setConfirmOpen] = React.useState(false);
  const [profileOpen, setProfileOpen] = React.useState(false);
  const initials = (user?.firstName ?? user?.fullName ?? "H").slice(0, 2).toUpperCase();

  const handleResetDemoData = () => {
    clearNebulaStorage();
    void queryClient.invalidateQueries();
    toast.success("Local demo data reset to defaults");
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Settings"
        description="Manage workspace preferences, cosmic theme, profile, and local storage data."
      />

      <div className="grid gap-5 lg:grid-cols-2">
        <Card id="profile" className="scroll-mt-24">
          <CardHeader className="flex flex-row items-start justify-between gap-3">
            <div className="space-y-1.5">
              <CardTitle>User Profile</CardTitle>
              <CardDescription>Stored locally until Supabase Auth is connected.</CardDescription>
            </div>
            <Button variant="outline" size="sm" onClick={() => setProfileOpen(true)}>
              <Pencil className="h-3.5 w-3.5" /> Change Profile
            </Button>
          </CardHeader>
          <CardContent className="space-y-4 text-sm">
            <div className="flex items-center gap-3 pb-1">
              <Avatar className="h-12 w-12 border border-border">
                {user?.avatarUrl ? (
                  <AvatarImage src={user.avatarUrl} alt={user.fullName} />
                ) : null}
                <AvatarFallback className="bg-elevated text-sm text-primary">
                  {initials}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0">
                <p className="truncate font-semibold">{user?.fullName ?? "Hanish Reddy"}</p>
                <p className="truncate font-mono text-xs text-muted-foreground">
                  {user?.email ?? "hanish@nebulaone.dev"}
                </p>
              </div>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-muted-foreground">Program</span>
              <span className="text-right font-medium">{user?.role ?? "B.Tech AI & ML Student"}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-muted-foreground">Major</span>
              <span className="text-right font-medium">
                {user?.major ?? "Artificial Intelligence & Machine Learning"}
              </span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-muted-foreground">Semester</span>
              <span className="text-right font-medium">
                {user?.semester ?? "Semester 6"}
                {user?.graduationYear ? ` • Class of ${user.graduationYear}` : ""}
              </span>
            </div>
            {user?.location && (
              <div className="flex justify-between gap-4">
                <span className="text-muted-foreground">Location</span>
                <span className="text-right font-medium">{user.location}</span>
              </div>
            )}
            {user?.bio && (
              <p className="border-t border-border pt-3 text-xs leading-relaxed text-muted-foreground">
                {user.bio}
              </p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Appearance</CardTitle>
            <CardDescription>Switch between light, dark, or system theme.</CardDescription>
          </CardHeader>
          <CardContent>
            <ThemeSwitcher onSelect={(mode) => updatePrefs.mutate({ theme: mode })} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Notifications & Focus</CardTitle>
            <CardDescription>Customize daily briefings and reminders.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <Label htmlFor="daily-briefing">{siteConfig.aiName} Daily Briefing</Label>
              <Switch
                id="daily-briefing"
                checked={prefs?.enableDailyBriefing ?? true}
                onCheckedChange={(checked) => updatePrefs.mutate({ enableDailyBriefing: checked })}
              />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="streak-reminders">Streak Reminders</Label>
              <Switch
                id="streak-reminders"
                checked={prefs?.enableStreakReminders ?? true}
                onCheckedChange={(checked) => updatePrefs.mutate({ enableStreakReminders: checked })}
              />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="compact-mode">Compact Layout</Label>
              <Switch
                id="compact-mode"
                checked={prefs?.compactMode ?? false}
                onCheckedChange={(checked) => updatePrefs.mutate({ compactMode: checked })}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Database className="h-4 w-4 text-primary" /> Data Provider
              </CardTitle>
              <Badge variant="secondary" className="uppercase">
                {siteConfig.dataProvider}
              </Badge>
            </div>
            <CardDescription>
              Using localStorage mock repositories. Switch NEXT_PUBLIC_DATA_PROVIDER=supabase when
              the backend is ready.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" size="sm" onClick={() => setConfirmOpen(true)}>
              <RotateCcw className="h-3.5 w-3.5" /> Reset Local Demo Data
            </Button>
          </CardContent>
        </Card>
      </div>

      <EditProfileDialog open={profileOpen} onOpenChange={setProfileOpen} />

      <ConfirmDialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        title="Reset local demo data?"
        description="This clears all localStorage entries for NebulaOne and restores Hanish's initial sample data."
        confirmLabel="Reset Data"
        destructive
        onConfirm={handleResetDemoData}
      />
    </div>
  );
}
