"use client"

import { FormEvent, useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { useAuth } from '@/lib/auth-context'
import { Button } from '@/components/ui/button' // فرض می‌کنیم از shadcn/ui استفاده می‌کنید
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'

export default function LoginPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { refreshUser } = useAuth()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [loginError, setLoginError] = useState<string | null>(null)
  const [redirectMessage, setRedirectMessage] = useState<string | null>(null)

  // چک کردن پارامتر 'error' در URL برای نمایش پیام‌های احتمالی از قبل (مثلا بعد از ریست رمز)
  useEffect(() => {
    const authError = searchParams.get('error')
    if (authError === 'session_expired') {
      setRedirectMessage('Your session has expired. Please log in again.')
    } else if (authError) {
      setRedirectMessage(authError)
    }
  }, [searchParams])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    // اعتبارسنجی اولیه
    if (!email.trim() || !password) {
      setLoginError('Please enter both email and password.')
      return
    }

    setIsSubmitting(true)
    setLoginError(null) // پاک کردن خطای قبلی

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include', // مهم برای ارسال کوکی‌ها
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
          password,
        }),
      })

      const result = await response.json()

      if (!response.ok || !result.success) {
        // نمایش خطای خاص از سمت سرور اگر وجود دارد
        throw new Error(result.error || 'Invalid credentials. Please try again.')
      }

      // اگر لاگین موفق بود، اطلاعات کاربر را refresh کن
      await refreshUser()

      // هدایت به صفحه داشبورد یا صفحه‌ای که کاربر از آن آمده بود
      const redirectUrl = searchParams.get('redirect') || '/dashboard'
      router.replace(redirectUrl)
      router.refresh() // برای اطمینان از به‌روزرسانی سمت سرور
    } catch (err: any) {
      console.error('[LOGIN] Login failed:', err)
      setLoginError(err.message || 'An unexpected error occurred during login.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-12">
      <div className="w-full max-w-xl"> {/* کمی عریض‌تر شد */}
        <div className="mb-10 text-center">
          {/* لوگوی سایت یا نام برند */}
          <Link href="/" className="flex items-center justify-center gap-2">
            {/* <Logo className="size-8" /> */} {/* اگر لوگو دارید */}
            <span className="text-3xl font-extrabold tracking-tight">YourBrand</span>
          </Link>
          <p className="mt-2 text-lg text-muted-foreground">
            Welcome back! Please sign in to access your account.
          </p>
        </div>

        <div className="rounded-3xl border bg-card p-8 shadow-lg"> {/* ظاهر کارت کمی تغییر کرد */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight">Login to your account</h1>
            {redirectMessage && (
              <p className="mt-2 text-sm text-yellow-600 dark:text-yellow-400">{redirectMessage}</p>
            )}
          </div>

          <form onSubmit={handleSubmit} className="space-y-6"> {/* فاصله بین فیلدها بیشتر شد */}
            <div className="space-y-2">
              <Label htmlFor="email" className="text-base">
                Email Address
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="your.email@example.com"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                aria-describedby="email-error" // برای دسترسی‌پذیری
                className="h-12 px-4 py-3 text-lg" // بزرگتر شدن فیلد ورودی
                disabled={isSubmitting}
              />
              {/* اینجا می‌توان خطای مربوط به ایمیل را نمایش داد، اگر اعتبارسنجی سمت کلاینت داشتیم */}
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password" className="text-base">
                  Password
                </Label>
                <Link
                  href="/forgot-password"
                  className="text-sm font-medium text-primary underline-offset-4 hover:underline"
                >
                  Forgot password?
                </Link>
              </div>
              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                aria-describedby="password-error" // برای دسترسی‌پذیری
                className="h-12 px-4 py-3 text-lg" // بزرگتر شدن فیلد ورودی
                disabled={isSubmitting}
              />
              {/* اینجا می‌توان خطای مربوط به رمز عبور را نمایش داد */}
            </div>

            {loginError && (
              <div
                role="alert"
                className="rounded-md border border-destructive/50 bg-destructive/10 p-3 text-sm text-destructive"
              >
                <p>{loginError}</p>
              </div>
            )}

            <Button type="submit" className="w-full h-14 text-lg font-semibold" disabled={isSubmitting}>
              {isSubmitting ? 'Signing in...' : 'Sign In'}
            </Button>
          </form>

          <Separator className="my-8" /> {/* فاصله بیشتر */}

          <div className="text-center text-sm text-muted-foreground">
            Don&apos;t have an account?{' '}
            <Link
              href="/signup" // مسیر ثبت نام
              className="font-medium text-primary underline-offset-4 hover:underline"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}
