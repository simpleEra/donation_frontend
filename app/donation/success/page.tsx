'use client';

import { useEffect, useRef } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { CheckCircle, Loader2, AlertCircle } from 'lucide-react';
import { useConfirmPaymentMutation } from '@/lib/reudx/fetchers/payment/paymentAPi';

export default function DonationSuccessPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const sessionId = searchParams.get('session_id');

  const hasCalled = useRef(false); // ✅ prevent double call

  const [
    confirmPayment,
    { data, isLoading, isError, isSuccess, error }
  ] = useConfirmPaymentMutation();

  useEffect(() => {
    if (!sessionId) {
      router.push('/');
      return;
    }

    // ✅ prevent multiple API calls (VERY IMPORTANT)
    if (hasCalled.current) return;
    hasCalled.current = true;

    confirmPayment(sessionId);
  }, [sessionId, confirmPayment, router]);

  // 🔄 Loading state
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/10 via-background to-primary/5">
        <div className="text-center">
          <Loader2 className="w-10 h-10 animate-spin text-primary mx-auto mb-4" />
          <p className="font-medium text-foreground">Confirming your donation...</p>
          <p className="text-sm text-muted-foreground mt-1.5">
            Please wait while we verify your payment.
          </p>
        </div>
      </div>
    );
  }

  // ❌ Error state
  if (isError) {
    console.error('Confirmation error:', error);

    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-rose-50 via-background to-background px-4">
        <div className="max-w-md w-full bg-white rounded-3xl border border-border/70 p-8 sm:p-10 text-center shadow-xl shadow-black/5 animate-in fade-in-0 zoom-in-95 duration-500">
          <div className="w-20 h-20 rounded-full bg-rose-100 ring-8 ring-rose-50 flex items-center justify-center mx-auto mb-6">
            <AlertCircle className="w-10 h-10 text-red-600" />
          </div>

          <h1 className="text-2xl font-bold text-foreground mb-3">
            Verification Failed
          </h1>

          <p className="text-muted-foreground mb-2">
            We couldn't confirm your donation at this time.
          </p>

          <p className="text-sm text-muted-foreground mb-6">
            If the amount was deducted, contact support with session ID:
            <br />
            <span className="mt-2 inline-block rounded-lg bg-muted px-2.5 py-1 font-mono text-xs break-all text-foreground/80">
              {sessionId}
            </span>
          </p>

          <Button asChild size="lg" className="w-full">
            <Link href="/">Go to Homepage</Link>
          </Button>
        </div>
      </div>
    );
  }

  // ✅ Success state
  if (isSuccess) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/10 via-background to-primary/5 px-4">
        <div className="max-w-md w-full bg-white rounded-3xl border border-border/70 p-8 sm:p-12 text-center shadow-xl shadow-primary/10 animate-in fade-in-0 zoom-in-95 duration-500">
          <div className="w-20 h-20 rounded-full bg-primary/10 ring-8 ring-primary/5 flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-primary" />
          </div>

          <h1 className="text-3xl font-bold text-foreground mb-3">
            Thank You! 🎉
          </h1>

          <p className="text-lg text-foreground/80 mb-2">
            Your donation has been successfully recorded.
          </p>

          {/* ✅ extra info */}
          {data?.alreadyProcessed && (
            <p className="text-sm text-yellow-600 mb-2">
              This payment was already processed earlier.
            </p>
          )}

          <p className="text-muted-foreground mb-8">
            A confirmation email has been sent to your inbox.
          </p>

          <div className="space-y-3">
            <Button asChild size="lg" className="w-full">
              <Link href="/campaigns">Explore More Campaigns</Link>
            </Button>

            <Button asChild size="lg" variant="outline" className="w-full">
              <Link href="/">Go to Homepage</Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return null;
}