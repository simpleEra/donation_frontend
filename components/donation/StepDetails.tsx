// components/donation/StepDetails.tsx
'use client'

import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'

interface StepDetailsProps {
  donorName: string
  donorEmail: string
  anonymous: boolean
  receipt: boolean
  onDonorNameChange: (name: string) => void
  onDonorEmailChange: (email: string) => void
  onAnonymousChange: (val: boolean) => void
  onReceiptChange: (val: boolean) => void
  onBack: () => void
  onNext: () => void
}

export function StepDetails({
  donorName,
  donorEmail,
  anonymous,
  receipt,
  onDonorNameChange,
  onDonorEmailChange,
  onAnonymousChange,
  onReceiptChange,
  onBack,
  onNext,
}: StepDetailsProps) {
  const handleNext = () => {
    if (!donorName || !donorEmail) {
      alert('Please fill in your details')
      return
    }
    onNext()
  }

  return (
    <div className="bg-white rounded-2xl p-6 sm:p-10 border border-border/70 shadow-sm space-y-8">
      <div>
        <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">Donation Details</h2>
        <p className="text-base sm:text-lg text-foreground/60">Please provide your contact information</p>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Full Name</label>
          <input
            type="text"
            value={donorName}
            onChange={e => onDonorNameChange(e.target.value)}
            placeholder="Your name"
            className="w-full px-4 py-3 border border-input bg-background rounded-xl shadow-xs outline-none transition-[border-color,box-shadow] hover:border-foreground/20 focus:border-primary focus:ring-4 focus:ring-primary/15 text-foreground"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Email Address</label>
          <input
            type="email"
            value={donorEmail}
            onChange={e => onDonorEmailChange(e.target.value)}
            placeholder="your@email.com"
            className="w-full px-4 py-3 border border-input bg-background rounded-xl shadow-xs outline-none transition-[border-color,box-shadow] hover:border-foreground/20 focus:border-primary focus:ring-4 focus:ring-primary/15 text-foreground"
          />
        </div>

        <label className="flex items-center gap-3 p-4 rounded-xl border border-border/80 hover:border-primary/40 hover:bg-primary/[0.03] cursor-pointer transition-colors has-[:checked]:border-primary has-[:checked]:bg-primary/5">
          <input
            type="checkbox"
            checked={anonymous}
            onChange={e => onAnonymousChange(e.target.checked)}
            className="w-5 h-5 rounded border-2 border-border accent-primary cursor-pointer"
          />
          <span className="text-foreground font-medium">Make this donation anonymous</span>
        </label>

        <label className="flex items-center gap-3 p-4 rounded-xl border border-border/80 hover:border-primary/40 hover:bg-primary/[0.03] cursor-pointer transition-colors has-[:checked]:border-primary has-[:checked]:bg-primary/5">
          <input
            type="checkbox"
            checked={receipt}
            onChange={e => onReceiptChange(e.target.checked)}
            className="w-5 h-5 rounded border-2 border-border accent-primary cursor-pointer"
          />
          <span className="text-foreground font-medium">I want a tax receipt</span>
        </label>
      </div>

      <div className="flex gap-3">
        <Button onClick={onBack} variant="outline" size="lg" className="flex-1 rounded-xl h-12 font-semibold">
          Back
        </Button>
        <Button onClick={handleNext} size="lg" className="flex-1 rounded-xl h-12 font-semibold">
          Review <ArrowRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  )
}