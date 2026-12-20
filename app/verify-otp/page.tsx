'use client'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { AuthShell } from '@/components/AuthShell'
import { Heart, ArrowRight, CheckCircle } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

export default function VerifyOTPPage() {
  const [otp, setOtp] = useState(['', '', '', '', '', ''])
  const [verified, setVerified] = useState(false)

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return
    const newOtp = [...otp]
    newOtp[index] = value
    setOtp(newOtp)
  }

  return (
    <AuthShell>
        {/* Card */}
        <Card className="gap-6 rounded-2xl border-border/60 bg-white/95 p-6 shadow-2xl shadow-primary/10 backdrop-blur sm:p-8">
          {!verified ? (
            <>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 ring-8 ring-primary/5 rounded-full flex items-center justify-center mx-auto mb-5">
                  <Heart className="w-8 h-8 text-primary" />
                </div>
                <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">Verify Email</h1>
                <p className="text-muted-foreground">We sent a 6-digit code to john@example.com</p>
              </div>

              <div className="space-y-4">
                <label className="block text-sm font-semibold text-foreground">Verification Code</label>
                <div className="flex gap-2 sm:gap-3">
                  {otp.map((digit, index) => (
                    <input
                      key={index}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOtpChange(index, e.target.value)}
                      aria-label={`Digit ${index + 1}`}
                      className="h-14 w-full min-w-0 flex-1 rounded-xl border border-input bg-background text-center text-2xl font-semibold text-foreground shadow-xs outline-none transition-[border-color,box-shadow] focus:border-primary focus:ring-4 focus:ring-primary/15"
                      placeholder="-"
                    />
                  ))}
                </div>
              </div>

              <Button
                size="lg" className="w-full text-base"
                onClick={() => setVerified(true)}
              >
                Verify <ArrowRight className="w-4 h-4 ml-2" />
              </Button>

              <div className="text-center">
                <p className="text-muted-foreground text-sm mb-2">Didn&apos;t receive the code?</p>
                <button className="text-primary hover:underline font-semibold text-sm">
                  Resend in 30s
                </button>
              </div>

              <p className="text-center text-muted-foreground text-sm">
                Wrong email?{' '}
                <Link href="/auth" className="text-primary hover:underline">
                  Go back
                </Link>
              </p>
            </>
          ) : (
            <>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 ring-8 ring-primary/5 rounded-full flex items-center justify-center mx-auto mb-5">
                  <CheckCircle className="w-8 h-8 text-primary" />
                </div>
                <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">Verified!</h1>
                <p className="text-muted-foreground">Your email has been verified successfully</p>
              </div>

              <div className="rounded-xl border border-primary/20 bg-primary/5 p-4">
                <p className="text-sm text-primary-strong">
                  ✓ Your account is now fully verified. You can start donating and making a difference!
                </p>
              </div>

              <Button asChild size="lg" className="w-full text-base">
                <Link href="/dashboard">
                  Go to Dashboard <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </>
          )}
        </Card>
    </AuthShell>
  )
}
