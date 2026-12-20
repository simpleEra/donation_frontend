// components/donation/StepAmount.tsx
'use client'

import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'

interface StepAmountProps {
  amount: string
  customAmount: string
  onAmountChange: (amount: string) => void
  onCustomAmountChange: (customAmount: string) => void
  onNext: () => void
}

export function StepAmount({
  amount,
  customAmount,
  onAmountChange,
  onCustomAmountChange,
  onNext,
}: StepAmountProps) {
  const presetAmounts = [500, 1000, 2500, 5000, 10000]
  const finalAmount = customAmount ? parseInt(customAmount) : parseInt(amount)

  const handlePresetClick = (amt: number) => {
    onAmountChange(amt.toString())
    onCustomAmountChange('')
  }

  const handleNext = () => {
    if (!finalAmount) {
      alert('Please select or enter an amount')
      return
    }
    onNext()
  }

  return (
    <div className="bg-white rounded-2xl p-6 sm:p-10 border border-border/70 shadow-sm space-y-8">
      <div>
        <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">How much would you like to donate?</h2>
        <p className="text-base sm:text-lg text-foreground/60">Every contribution makes a real difference</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {presetAmounts.map(amt => (
          <button
            key={amt}
            onClick={() => handlePresetClick(amt)}
            className={`p-5 sm:p-6 rounded-xl border transition-all duration-200 text-center font-bold text-lg tabular-nums active:scale-[0.98] ${
              amount === amt.toString()
                ? 'border-primary bg-primary/5 text-primary ring-4 ring-primary/10'
                : 'border-border hover:border-primary/40 hover:bg-primary/[0.03] text-foreground'
            }`}
          >
            {(amt / 1000).toFixed(1)}K
          </button>
        ))}
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium text-foreground">Or enter a custom amount</label>
        <div className="relative">
          <input
            type="number"
            value={customAmount}
            onChange={(e) => onCustomAmountChange(e.target.value)}
            placeholder="Enter amount"
            className="w-full px-4 py-4 border border-input bg-background rounded-xl shadow-xs outline-none transition-[border-color,box-shadow] hover:border-foreground/20 focus:border-primary focus:ring-4 focus:ring-primary/15 text-foreground font-semibold"
          />
        </div>
      </div>

      {finalAmount > 0 && (
        <div className="p-4 rounded-xl bg-primary/5 border border-primary/20 text-center">
          <p className="text-sm text-foreground/60 mb-1">You are about to donate</p>
          <p className="text-3xl font-bold text-primary">{finalAmount.toLocaleString()}</p>
        </div>
      )}

      <Button onClick={handleNext} size="lg" className="w-full rounded-xl h-12 font-semibold">
        Continue <ArrowRight className="w-4 h-4" />
      </Button>
    </div>
  )
}