
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Eye, EyeOff } from 'lucide-react'
import AuthLayout from '@/components/AuthLayout'
import MobileAuthLayout from '@/components/MobileAuthLayout'

const SignIn = () => {
  const [showPassword, setShowPassword] = useState(false)

  const form = (
    <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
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
        <div className="mb-2 flex items-center justify-between">
          <label className="font-[var(--font-body)] text-sm font-medium text-[var(--text-primary)]">
            Password
          </label>
          <Link
            to="/forgot-password"
            className="font-[var(--font-body)] text-xs text-[var(--text-secondary)] transition-colors hover:text-[var(--primary)]"
          >
            Forgot password?
          </Link>
        </div>

        <div className="relative">
          <input
            type={showPassword ? 'text' : 'password'}
            placeholder="Enter your password"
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

      {/* Remember Me */}
      <label className="flex items-center gap-2 pt-1 font-[var(--font-body)] text-xs text-[var(--text-secondary)]">
        <input
          type="checkbox"
          className="accent-[var(--primary)]"
        />
        Remember me
      </label>

      {/* Submit Button */}
      <button
        type="submit"
        className="h-12 w-full rounded-full bg-[var(--primary)] font-[var(--font-body)] text-sm font-semibold text-[var(--text-light)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--secondary)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--primary)]"
      >
        Sign in
      </button>

      {/* Sign Up Link */}
      <p className="pt-2 text-center font-[var(--font-body)] text-sm text-[var(--text-secondary)]">
        Don't have an account?{' '}
        <Link
          to="/register"
          className="font-semibold text-[var(--text-primary)] hover:underline"
        >
          Create account
        </Link>
      </p>
    </form>
  )

  return (
    <>
      <div className="hidden lg:block">
        <AuthLayout
          title="Welcome back"
          description="Sign in to continue with Meeco."
        >
          {form}
        </AuthLayout>
      </div>

      <div className="lg:hidden">
        <MobileAuthLayout
          title="Welcome back"
          description="Sign in to continue with Meeco."
        >
          {form}
        </MobileAuthLayout>
      </div>
    </>
  )
}

export default SignIn
