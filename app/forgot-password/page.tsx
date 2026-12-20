'use client'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { AuthShell } from '@/components/AuthShell'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

export default function ForgotPasswordPage() {
  const [step, setStep] = useState(1)
  const [email, setEmail] = useState('')
  const [code, setCode] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  return (
    <AuthShell>
        {/* Card */}
        <Card className="gap-6 rounded-2xl border-border/60 bg-white/95 p-6 shadow-2xl shadow-primary/10 backdrop-blur sm:p-8">
          {step === 1 && (
            <>
              <div className="text-center">
                <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">Reset Password</h1>
                <p className="text-muted-foreground">Enter your email to receive a reset code</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Email Address</label>
                <Input
                  className="h-11"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <Button
                size="lg" className="w-full text-base"
                onClick={() => setStep(2)}
              >
                Send Reset Code <ArrowRight className="w-4 h-4 ml-2" />
              </Button>

              <p className="text-center text-muted-foreground">
                Remember your password?{' '}
                <Link href="/auth" className="text-primary hover:underline font-semibold">
                  Sign in
                </Link>
              </p>
            </>
          )}

          {step === 2 && (
            <>
              <div className="text-center">
                <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">Verify Code</h1>
                <p className="text-muted-foreground">Enter the code sent to {email}</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Verification Code</label>
                <Input
                  className="h-12 text-center text-lg font-semibold tracking-[0.5em]"
                  placeholder="000000"
                  maxLength={6}
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                />
              </div>

              <div className="text-center text-sm text-muted-foreground">
                Didn&apos;t receive the code?{' '}
                <button className="text-primary hover:underline font-semibold">
                  Resend
                </button>
              </div>

              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={() => setStep(1)}
                  className="gap-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back
                </Button>
                <Button
                  className="flex-1"
                  onClick={() => setStep(3)}
                >
                  Verify <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </>
          )}

          {step === 3 && (
            <>
              <div className="text-center">
                <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">Create New Password</h1>
                <p className="text-muted-foreground">Enter your new password</p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">New Password</label>
                  <Input
                    type="password"
                    placeholder="••••••••"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Confirm Password</label>
                  <Input
                    type="password"
                    placeholder="••••••••"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                  />
                </div>
              </div>

              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={() => setStep(2)}
                  className="gap-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back
                </Button>
                <Button className="flex-1">
                  Reset Password <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </>
          )}
        </Card>
    </AuthShell>
  )
}
