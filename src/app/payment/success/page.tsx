'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect } from 'react';

export default function PaymentSuccessPage() {
  const router = useRouter();
  const params = useSearchParams();
  const status = params.get('status'); // backend might append ?status=success or ?status=failed

  useEffect(() => {
    if (status === 'success') {
      router.push('/user/orders');
    } else {
      router.push('/payment/failed');
    }
  }, [status, router]);

  return (
    <div className="flex items-center justify-center h-[70vh]">
      <div className="text-center">
        <h1 className="text-2xl font-semibold text-gray-800">
          {status === 'success' ? 'Payment Successful!' : 'Payment Failed'}
        </h1>
        <p className="text-gray-500 mt-2">
          Redirecting you to your orders page...
        </p>
      </div>
    </div>
  );
}
