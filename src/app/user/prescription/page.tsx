'use client';

import React, { useEffect, useState } from 'react';
import PrescriptionCard from '@/components/shared/card/PrescriptionCard';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchPrescriptions } from '@/features/user-profile/userProfileThunks';

export default function PrescriptionsPage() {
  // const [prescriptions, setPrescriptions] = useState([
  //   { id: 1, image: 'https://via.placeholder.com/300x200.png?text=Prescription+1' },
  //   { id: 2, image: 'https://via.placeholder.com/300x200.png?text=Prescription+2' },
  //   { id: 3, image: 'https://via.placeholder.com/300x200.png?text=Prescription+3' },
  //   { id: 4, image: 'https://via.placeholder.com/300x200.png?text=Prescription+4' },
  // ]);

  const handleDelete = (id: number) => {
  };

  const dispatch = useAppDispatch();
  useEffect(() => {
    dispatch(fetchPrescriptions());
  }, []);

  const { prescriptions, loading, error } = useAppSelector((state) => state.userProfile);

  console.log(prescriptions)

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 md:p-8">
      <h2 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-6">My Prescriptions</h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {prescriptions.map((p) => (
          <PrescriptionCard key={p.id} id={p.id} image={p.imageUrl} onDelete={handleDelete} />
        ))}
      </div>
    </div>
  );
}
