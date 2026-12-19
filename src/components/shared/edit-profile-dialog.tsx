"use client";

import * as React from "react";
import { useForm, useWatch } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useUpdateUser, useUser } from "@/hooks/use-nebula-data";

const profileSchema = z.object({
  fullName: z.string().trim().min(1, "Full name is required").max(80),
  firstName: z.string().trim().min(1, "First name is required").max(40),
  email: z.string().trim().email("Enter a valid email address"),
  avatarUrl: z
    .string()
    .trim()
    .refine(
      (val) =>
        val === "" ||
        val.startsWith("http://") ||
        val.startsWith("https://") ||
        val.startsWith("data:image/"),
      "Enter a valid http(s) URL or leave empty",
    ),
  role: z.string().trim().min(1, "Program or role is required").max(80),
  major: z.string().trim().max(80),
  university: z.string().trim().max(100),
  semester: z.string().trim().max(40),
  graduationYear: z.coerce
    .number()
    .int()
    .min(1990, "Enter a valid year")
    .max(2100, "Enter a valid year"),
  location: z.string().trim().max(80),
  bio: z.string().trim().max(300),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

interface EditProfileDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function EditProfileDialog({ open, onOpenChange }: EditProfileDialogProps) {
  const { data: user } = useUser();
  const updateUser = useUpdateUser();

  const {
    register,
    handleSubmit,
    reset,
    control,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      fullName: "",
      firstName: "",
      email: "",
      avatarUrl: "",
      role: "",
      major: "",
      university: "",
      semester: "",
      graduationYear: new Date().getFullYear(),
      location: "",
      bio: "",
    },
  });

  React.useEffect(() => {
    if (open && user) {
      reset({
        fullName: user.fullName ?? "",
        firstName: user.firstName ?? "",
        email: user.email ?? "",
        avatarUrl: user.avatarUrl ?? "",
        role: user.role ?? "",
        major: user.major ?? "",
        university: user.university ?? "",
        semester: user.semester ?? "",
        graduationYear: user.graduationYear ?? new Date().getFullYear(),
        location: user.location ?? "",
        bio: user.bio ?? "",
      });
    }
  }, [open, user, reset]);

  const avatarUrl = useWatch({ control, name: "avatarUrl" }) ?? "";
  const firstName = useWatch({ control, name: "firstName" }) ?? "";
  const fullName = useWatch({ control, name: "fullName" }) ?? "";
  const initials = (firstName || fullName || "H").slice(0, 2).toUpperCase();

  const onSubmit = async (values: ProfileFormValues) => {
    await updateUser.mutateAsync({
      ...values,
      avatarUrl: values.avatarUrl || undefined,
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] max-w-xl overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit User Profile</DialogTitle>
          <DialogDescription>
            Update your personal details. Changes are saved locally in your browser.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="flex items-center gap-4 rounded-lg border border-border bg-elevated/40 p-3">
            <Avatar className="h-14 w-14 border border-border">
              {avatarUrl ? <AvatarImage src={avatarUrl} alt={fullName || "User avatar"} /> : null}
              <AvatarFallback className="bg-elevated text-base text-primary">
                {initials}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1 space-y-1.5">
              <Label htmlFor="profile-avatar-url" className="text-xs">
                Avatar URL <span className="text-muted-foreground">(optional)</span>
              </Label>
              <div className="flex gap-2">
                <Input
                  id="profile-avatar-url"
                  placeholder="https://example.com/avatar.png"
                  {...register("avatarUrl")}
                />
                {avatarUrl && (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setValue("avatarUrl", "", { shouldValidate: true })}
                  >
                    Clear
                  </Button>
                )}
              </div>
              {errors.avatarUrl && (
                <p className="text-xs text-destructive">{errors.avatarUrl.message}</p>
              )}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="profile-full-name">Full Name</Label>
              <Input id="profile-full-name" {...register("fullName")} />
              {errors.fullName && (
                <p className="text-xs text-destructive">{errors.fullName.message}</p>
              )}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="profile-first-name">First Name</Label>
              <Input id="profile-first-name" {...register("firstName")} />
              {errors.firstName && (
                <p className="text-xs text-destructive">{errors.firstName.message}</p>
              )}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="profile-email">Email</Label>
              <Input id="profile-email" type="email" {...register("email")} />
              {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="profile-location">Location</Label>
              <Input id="profile-location" {...register("location")} />
              {errors.location && (
                <p className="text-xs text-destructive">{errors.location.message}</p>
              )}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="profile-role">Program / Role</Label>
              <Input id="profile-role" {...register("role")} />
              {errors.role && <p className="text-xs text-destructive">{errors.role.message}</p>}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="profile-major">Major</Label>
              <Input id="profile-major" {...register("major")} />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-1.5 sm:col-span-1">
              <Label htmlFor="profile-semester">Semester</Label>
              <Input id="profile-semester" {...register("semester")} />
            </div>
            <div className="space-y-1.5 sm:col-span-1">
              <Label htmlFor="profile-grad-year">Grad Year</Label>
              <Input
                id="profile-grad-year"
                type="number"
                {...register("graduationYear")}
              />
              {errors.graduationYear && (
                <p className="text-xs text-destructive">{errors.graduationYear.message}</p>
              )}
            </div>
            <div className="space-y-1.5 sm:col-span-1">
              <Label htmlFor="profile-university">University</Label>
              <Input id="profile-university" {...register("university")} />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="profile-bio">Bio</Label>
            <Textarea
              id="profile-bio"
              rows={3}
              placeholder="A short description about yourself..."
              {...register("bio")}
            />
            {errors.bio && <p className="text-xs text-destructive">{errors.bio.message}</p>}
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting || updateUser.isPending}>
              {updateUser.isPending ? "Saving..." : "Save Changes"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
