import { Link, useSearchParams } from 'react-router-dom'
import { CheckCircle2, AlertTriangle } from 'lucide-react'
import { useVerifyEmail } from '@/features/auth/hooks'
import { Spinner } from '@/components/ui/spinner'
import { ApiError } from '@/types/api'

export default function VerifyEmailPage() {
  const [searchParams] = useSearchParams()
  const token = searchParams.get('token')
  const { isPending, isSuccess, isError, error } = useVerifyEmail(token)

  if (!token) {
    return (
      <div className="flex flex-col items-center gap-3 text-center">
        <AlertTriangle className="h-10 w-10 text-warning" />
        <h2 className="font-heading text-lg font-semibold text-text">Missing verification token</h2>
        <p className="text-sm text-text-secondary">This link appears to be incomplete.</p>
        <Link to="/login" className="mt-2 text-sm text-gold hover:underline">
          Back to sign in
        </Link>
      </div>
    )
  }

  if (isPending) {
    return (
      <div className="flex flex-col items-center gap-3 text-center py-4">
        <Spinner className="h-8 w-8" />
        <p className="text-sm text-text-secondary">Verifying your email…</p>
      </div>
    )
  }

  if (isError) {
    return (
      <div className="flex flex-col items-center gap-3 text-center">
        <AlertTriangle className="h-10 w-10 text-danger" />
        <h2 className="font-heading text-lg font-semibold text-text">Verification failed</h2>
        <p className="text-sm text-text-secondary">
          {error instanceof ApiError ? error.message : 'This verification link is invalid or has expired.'}
        </p>
        <Link to="/login" className="mt-2 text-sm text-gold hover:underline">
          Back to sign in
        </Link>
      </div>
    )
  }

  if (isSuccess) {
    return (
      <div className="flex flex-col items-center gap-3 text-center">
        <CheckCircle2 className="h-10 w-10 text-success" />
        <h2 className="font-heading text-lg font-semibold text-text">Email verified</h2>
        <p className="text-sm text-text-secondary">Your email address has been confirmed.</p>
        <Link to="/login" className="mt-2 text-sm text-gold hover:underline">
          Continue to sign in
        </Link>
      </div>
    )
  }

  return null
}
