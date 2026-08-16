import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'
import { PageHeader } from '@/components/shared/PageHeader'
import { FormField } from '@/components/shared/FormField'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useAuth } from '@/hooks/useAuth'
import { useUpdateProfile, useChangePassword } from '@/features/auth/hooks'
import {
  profileSchema,
  type ProfileFormValues,
  changePasswordSchema,
  type ChangePasswordFormValues,
} from '@/features/auth/schema'
import { ApiError } from '@/types/api'
import { AppearanceTab } from '@/features/settings/AppearanceTab'

function ProfileTab() {
  const { user } = useAuth()
  const updateProfile = useUpdateProfile()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      firstName: user?.firstName ?? '',
      lastName: user?.lastName ?? '',
      bio: user?.bio ?? '',
      timezone: user?.timezone ?? 'UTC',
    },
  })

  const onSubmit = (values: ProfileFormValues) => {
    updateProfile.mutate(values, {
      onSuccess: () => toast.success('Profile updated'),
      onError: (e) => toast.error(e instanceof ApiError ? e.message : 'Update failed'),
    })
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Profile</CardTitle>
        <CardDescription>Update your personal information.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FormField label="First name" htmlFor="firstName" error={errors.firstName?.message} required>
              <Input id="firstName" invalid={!!errors.firstName} {...register('firstName')} />
            </FormField>
            <FormField label="Last name" htmlFor="lastName" error={errors.lastName?.message} required>
              <Input id="lastName" invalid={!!errors.lastName} {...register('lastName')} />
            </FormField>
          </div>
          <FormField label="Bio" htmlFor="bio" error={errors.bio?.message}>
            <Textarea id="bio" rows={3} {...register('bio')} />
          </FormField>
          <FormField label="Timezone" htmlFor="timezone" error={errors.timezone?.message}>
            <Input id="timezone" placeholder="e.g. America/New_York" {...register('timezone')} />
          </FormField>
          <div>
            <Button type="submit" loading={updateProfile.isPending}>
              Save changes
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}

function SecurityTab() {
  const changePassword = useChangePassword()
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ChangePasswordFormValues>({ resolver: zodResolver(changePasswordSchema) })

  const onSubmit = (values: ChangePasswordFormValues) => {
    changePassword.mutate(
      { currentPassword: values.currentPassword, newPassword: values.newPassword },
      {
        onSuccess: () => {
          toast.success('Password changed')
          reset()
        },
        onError: (e) => toast.error(e instanceof ApiError ? e.message : 'Unable to change password'),
      }
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Password</CardTitle>
        <CardDescription>Choose a strong, unique password.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="flex max-w-md flex-col gap-5">
          <FormField label="Current password" htmlFor="currentPassword" error={errors.currentPassword?.message} required>
            <Input id="currentPassword" type="password" invalid={!!errors.currentPassword} {...register('currentPassword')} />
          </FormField>
          <FormField label="New password" htmlFor="newPassword" error={errors.newPassword?.message} required hint="At least 8 characters">
            <Input id="newPassword" type="password" invalid={!!errors.newPassword} {...register('newPassword')} />
          </FormField>
          <FormField label="Confirm new password" htmlFor="confirmPassword" error={errors.confirmPassword?.message} required>
            <Input id="confirmPassword" type="password" invalid={!!errors.confirmPassword} {...register('confirmPassword')} />
          </FormField>
          <div>
            <Button type="submit" loading={changePassword.isPending}>
              Change password
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}

export default function SettingsPage() {
  return (
    <div>
      <PageHeader title="Settings" description="Manage your profile, appearance, and account security." />
      <Tabs defaultValue="profile">
        <TabsList className="mb-6">
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="appearance">Appearance</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
        </TabsList>
        <TabsContent value="profile">
          <ProfileTab />
        </TabsContent>
        <TabsContent value="appearance">
          <AppearanceTab />
        </TabsContent>
        <TabsContent value="security">
          <SecurityTab />
        </TabsContent>
      </Tabs>
    </div>
  )
}

