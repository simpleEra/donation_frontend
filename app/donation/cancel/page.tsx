// app/donation/cancel/page.tsx
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { XCircle } from 'lucide-react';

export default function DonationCancelPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 via-background to-background px-4">
      <div className="max-w-md w-full bg-white rounded-3xl border border-border/70 p-8 sm:p-12 text-center shadow-xl shadow-black/5 animate-in fade-in-0 zoom-in-95 duration-500">
        <div className="w-20 h-20 rounded-full bg-amber-100 ring-8 ring-amber-50 flex items-center justify-center mx-auto mb-6">
          <XCircle className="w-10 h-10 text-amber-600" />
        </div>
        <h1 className="text-3xl font-bold text-foreground mb-3">Donation Cancelled</h1>
        <p className="text-muted-foreground mb-2">
          You cancelled the payment. No charges were made.
        </p>
        <p className="text-muted-foreground text-sm mb-8">
          You can try again whenever you're ready.
        </p>
        <div className="space-y-3">
          <Button asChild size="lg" className="w-full">
            <Link href="/campaigns">Try Again</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="w-full">
            <Link href="/">Go to Homepage</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}