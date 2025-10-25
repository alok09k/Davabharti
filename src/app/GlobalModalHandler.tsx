'use client';

import { useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useModal } from '@/context/ModalContext';

export default function GlobalModalHandler() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { openAuthModal } = useModal();

  useEffect(() => {
    const modalParam = searchParams.get('openAuthModal');

    if (modalParam === 'signup') {
      // 👇 open signup/profile completion modal
      openAuthModal('signup');

      // ✅ Clean the URL after opening modal
      router.replace('/');
    }
  }, [searchParams, openAuthModal, router]);

  return null; // nothing to render, just side effect
}
