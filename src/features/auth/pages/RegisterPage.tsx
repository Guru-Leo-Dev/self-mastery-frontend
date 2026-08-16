import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link } from 'react-router-dom'
import { registerSchema, type RegisterFormValues } from '@/features/auth/schema'
import { useRegister } from '@/features/auth/hooks'
import { FormField } from '@/components/shared/FormField'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { ApiError } from '@/types/api'

export default function RegisterPage() {
  const registerUser = useRegister()
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({ resolver: zodResolver(registerSchema) })

  const onSubmit = (values: RegisterFormValues) => {
    const { confirmPassword: _confirmPassword, ...payload } = values
    registerUser.mutate(payload)
  }

  return (
    <div>
      <h2 className="mb-6 font-heading text-xl font-semibold text-text">Create your account</h2>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
        <div className="grid grid-cols-2 gap-4">
          <FormField label="First name" htmlFor="firstName" error={errors.firstName?.message} required>
            <Input id="firstName" invalid={!!errors.firstName} {...register('firstName')} />
          </FormField>
          <FormField label="Last name" htmlFor="lastName" error={errors.lastName?.message} required>
            <Input id="lastName" invalid={!!errors.lastName} {...register('lastName')} />
          </FormField>
        </div>

        <FormField label="Email" htmlFor="email" error={errors.email?.message} required>
          <Input id="email" type="email" placeholder="you@example.com" invalid={!!errors.email} {...register('email')} />
        </FormField>

        <FormField label="Password" htmlFor="password" error={errors.password?.message} required hint="At least 8 characters">
          <Input id="password" type="password" invalid={!!errors.password} {...register('password')} />
        </FormField>

        <FormField label="Confirm password" htmlFor="confirmPassword" error={errors.confirmPassword?.message} required>
          <Input id="confirmPassword" type="password" invalid={!!errors.confirmPassword} {...register('confirmPassword')} />
        </FormField>

        {registerUser.isError && (
          <p className="rounded-md border border-danger/30 bg-danger/10 px-3 py-2 text-sm text-danger">
            {registerUser.error instanceof ApiError ? registerUser.error.message : 'Unable to create account.'}
          </p>
        )}

        <Button type="submit" size="lg" className="w-full" loading={registerUser.isPending}>
          Create account
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-text-secondary">
        Already have an account?{' '}
        <Link to="/login" className="text-gold hover:underline">
          Sign in
        </Link>
      </p>
    </div>
  )
}
