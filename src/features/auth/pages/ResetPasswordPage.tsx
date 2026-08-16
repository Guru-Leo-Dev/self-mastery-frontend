import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { CheckCircle2, AlertTriangle } from 'lucide-react'
import { resetPasswordSchema, type ResetPasswordFormValues } from '@/features/auth/schema'
import { useResetPassword } from '@/features/auth/hooks'
import { FormField } from '@/components/shared/FormField'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { ApiError } from '@/types/api'

export default function ResetPasswordPage() {
  const [searchParams] = useSearchParams()
  const token = searchParams.get('token')
  const navigate = useNavigate()
  const resetPassword = useResetPassword()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetPasswordFormValues>({ resolver: zodResolver(resetPasswordSchema) })

  const onSubmit = (values: ResetPasswordFormValues) => {
    if (!token) return
    resetPassword.mutate(
      { token, newPassword: values.password },
      { onSuccess: () => setTimeout(() => navigate('/login'), 1500) }
    )
  }

  if (!token) {
    return (
      <div className="flex flex-col items-center gap-3 text-center">
        <AlertTriangle className="h-10 w-10 text-warning" />
        <h2 className="font-heading text-lg font-semibold text-text">Invalid reset link</h2>
        <p className="text-sm text-text-secondary">
          This link is missing its reset token. Please request a new one.
        </p>
        <Link to="/forgot-password" className="mt-2 text-sm text-gold hover:underline">
          Request a new link
        </Link>
      </div>
    )
  }

  if (resetPassword.isSuccess) {
    return (
      <div className="flex flex-col items-center gap-3 text-center">
        <CheckCircle2 className="h-10 w-10 text-success" />
        <h2 className="font-heading text-lg font-semibold text-text">Password reset</h2>
        <p className="text-sm text-text-secondary">Redirecting you to sign in…</p>
      </div>
    )
  }

  return (
    <div>
      <h2 className="mb-6 font-heading text-xl font-semibold text-text">Choose a new password</h2>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
        <FormField label="New password" htmlFor="password" error={errors.password?.message} required hint="At least 8 characters">
          <Input id="password" type="password" invalid={!!errors.password} {...register('password')} />
        </FormField>

        <FormField label="Confirm password" htmlFor="confirmPassword" error={errors.confirmPassword?.message} required>
          <Input id="confirmPassword" type="password" invalid={!!errors.confirmPassword} {...register('confirmPassword')} />
        </FormField>

        {resetPassword.isError && (
          <p className="rounded-md border border-danger/30 bg-danger/10 px-3 py-2 text-sm text-danger">
            {resetPassword.error instanceof ApiError ? resetPassword.error.message : 'Unable to reset password.'}
          </p>
        )}

        <Button type="submit" size="lg" className="w-full" loading={resetPassword.isPending}>
          Reset password
        </Button>
      </form>
    </div>
  )
}
