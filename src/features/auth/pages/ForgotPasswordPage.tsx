import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link } from 'react-router-dom'
import { CheckCircle2 } from 'lucide-react'
import { forgotPasswordSchema, type ForgotPasswordFormValues } from '@/features/auth/schema'
import { useForgotPassword } from '@/features/auth/hooks'
import { FormField } from '@/components/shared/FormField'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

export default function ForgotPasswordPage() {
  const [submitted, setSubmitted] = useState(false)
  const forgotPassword = useForgotPassword()
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormValues>({ resolver: zodResolver(forgotPasswordSchema) })

  const onSubmit = (values: ForgotPasswordFormValues) => {
    forgotPassword.mutate(values.email, { onSuccess: () => setSubmitted(true) })
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center gap-3 text-center">
        <CheckCircle2 className="h-10 w-10 text-success" />
        <h2 className="font-heading text-lg font-semibold text-text">Check your email</h2>
        <p className="text-sm text-text-secondary">
          If an account exists for that address, we&apos;ve sent a link to reset your password.
        </p>
        <Link to="/login" className="mt-2 text-sm text-gold hover:underline">
          Back to sign in
        </Link>
      </div>
    )
  }

  return (
    <div>
      <h2 className="mb-2 font-heading text-xl font-semibold text-text">Reset your password</h2>
      <p className="mb-6 text-sm text-text-secondary">
        Enter the email associated with your account and we&apos;ll send you a reset link.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
        <FormField label="Email" htmlFor="email" error={errors.email?.message} required>
          <Input id="email" type="email" placeholder="you@example.com" invalid={!!errors.email} {...register('email')} />
        </FormField>

        <Button type="submit" size="lg" className="w-full" loading={forgotPassword.isPending}>
          Send reset link
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-text-secondary">
        <Link to="/login" className="text-gold hover:underline">
          Back to sign in
        </Link>
      </p>
    </div>
  )
}
