import { Outlet, Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export function AuthLayout() {
  return (
    <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-background px-4 py-12">
      {/* Ambient gold glow, calm and minimal */}
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full opacity-[0.07] blur-3xl"
        style={{ background: 'radial-gradient(circle, var(--color-gold), transparent 70%)' }}
      />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="relative z-10 w-full max-w-md"
      >
        <div className="mb-8 flex flex-col items-center text-center">
          <Link to="/" className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-gold-muted">
            <span className="font-heading text-lg text-gold-soft">SM</span>
          </Link>
          <h1 className="font-heading text-2xl font-semibold text-text">Self-Mastery</h1>
          <p className="mt-1 text-sm text-text-secondary">A private space to build the life you intend.</p>
        </div>

        <div className="surface-card shadow-elevated p-8">
          <Outlet />
        </div>
      </motion.div>
    </div>
  )
}
