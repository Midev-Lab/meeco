
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Eye, EyeOff } from 'lucide-react'
import AuthLayout from '@/components/AuthLayout'
import MobileAuthLayout from '@/components/MobileAuthLayout'

const SignUp = () => {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)

  const form = (
    <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
      {/* Full Name */}
      <div>
        <label className="mb-2 block font-[var(--font-body)] text-sm font-medium text-[var(--text-primary)]">
          Full name
        </label>

        <input
          type="text"
          placeholder="Enter your full name"
          required
          className="h-12 w-full rounded-xl border border-[var(--text-secondary)]/30 bg-[var(--background)] px-4 font-[var(--font-body)] text-sm text-[var(--text-primary)] outline-none transition-colors placeholder:text-[var(--text-secondary)]/70 focus:border-[var(--primary)]"
        />
      </div>

      {/* Email Address */}
      <div>
        <label className="mb-2 block font-[var(--font-body)] text-sm font-medium text-[var(--text-primary)]">
          Email address
        </label>

        <input
          type="email"
          placeholder="you@example.com"
          required
          className="h-12 w-full rounded-xl border border-[var(--text-secondary)]/30 bg-[var(--background)] px-4 font-[var(--font-body)] text-sm text-[var(--text-primary)] outline-none transition-colors placeholder:text-[var(--text-secondary)]/70 focus:border-[var(--primary)]"
        />
      </div>

      {/* Password */}
      <div>
        <label className="mb-2 block font-[var(--font-body)] text-sm font-medium text-[var(--text-primary)]">
          Password
        </label>

        <div className="relative">
          <input
            type={showPassword ? 'text' : 'password'}
            placeholder="Create a password"
            minLength={8}
            required
            className="h-12 w-full rounded-xl border border-[var(--text-secondary)]/30 bg-[var(--background)] px-4 pr-12 font-[var(--font-body)] text-sm text-[var(--text-primary)] outline-none transition-colors placeholder:text-[var(--text-secondary)]/70 focus:border-[var(--primary)]"
          />

          <button
            type="button"
            onClick={() => setShowPassword((current) => !current)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--text-secondary)] transition-colors hover:text-[var(--primary)]"
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>
      </div>

      {/* Confirm Password */}
      <div>
        <label className="mb-2 block font-[var(--font-body)] text-sm font-medium text-[var(--text-primary)]">
          Confirm password
        </label>

        <div className="relative">
          <input
            type={showConfirm ? 'text' : 'password'}
            placeholder="Confirm your password"
            required
            className="h-12 w-full rounded-xl border border-[var(--text-secondary)]/30 bg-[var(--background)] px-4 pr-12 font-[var(--font-body)] text-sm text-[var(--text-primary)] outline-none transition-colors placeholder:text-[var(--text-secondary)]/70 focus:border-[var(--primary)]"
          />

          <button
            type="button"
            onClick={() => setShowConfirm((current) => !current)}
            aria-label={showConfirm ? 'Hide password' : 'Show password'}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--text-secondary)] transition-colors hover:text-[var(--primary)]"
          >
            {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>
      </div>

      {/* Terms and Privacy */}
      <label className="flex items-start gap-2 pt-1 font-[var(--font-body)] text-xs leading-5 text-[var(--text-secondary)]">
        <input
          type="checkbox"
          required
          className="mt-1 accent-[var(--primary)]"
        />

        <span>
          I agree to the{' '}
          <Link
            to="/terms"
            className="font-medium text-[var(--text-primary)] underline underline-offset-2"
          >
            Terms
          </Link>{' '}
          and{' '}
          <Link
            to="/privacy"
            className="font-medium text-[var(--text-primary)] underline underline-offset-2"
          >
            Privacy Policy
          </Link>.
        </span>
      </label>

      {/* Submit Button */}
      <button
        type="submit"
        className="h-12 w-full rounded-full bg-[var(--primary)] font-[var(--font-body)] text-sm font-semibold text-[var(--text-light)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--secondary)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--primary)]"
      >
        Create account
      </button>

      {/* Sign In Link */}
      <p className="pt-2 text-center font-[var(--font-body)] text-sm text-[var(--text-secondary)]">
        Already have an account?{' '}
        <Link
          to="/login"
          className="font-semibold text-[var(--text-primary)] hover:underline"
        >
          Sign in
        </Link>
      </p>
    </form>
  )

  return (
    <>
      <div className="hidden lg:block">
        <AuthLayout
          title="Create your account"
          description="Start turning your voice into meaningful insights."
        >
          {form}
        </AuthLayout>
      </div>

      <div className="lg:hidden">
        <MobileAuthLayout
          title="Create your account"
          description="Start turning your voice into meaningful insights."
        >
          {form}
        </MobileAuthLayout>
      </div>
    </>
  )
}

export default SignUp
