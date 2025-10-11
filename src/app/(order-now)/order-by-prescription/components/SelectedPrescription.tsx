'use client';
import React, { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { 
  removeSavedPrescription,
  setQuickOrderSelectedPrescriptions 
} from '@/features/prescriptions/prescriptionSlice';
import Link from 'next/link';
import { FaTrash } from 'react-icons/fa';
import { useRouter } from 'next/navigation';

export default function SelectedPrescription() {
  const dispatch = useAppDispatch();
  const router = useRouter();

  // Get selected prescription URLs from Redux state
  const selectedPrescriptionUrls = useAppSelector((state) => state.prescription.quickOrderSelectedPrescription);
  console.log(selectedPrescriptionUrls)
  // Get all prescriptions to find the actual prescription objects
  const allPrescriptions = useAppSelector((state) => state.prescription.saved);

  // Filter to get only the selected prescriptions by URL
  const selectedPrescriptions = allPrescriptions.filter(p => 
    selectedPrescriptionUrls.includes(p.url) // ✅ Filter by URL instead of ID
  );

  // Initialize with selected prescription URLs
  const [selected, setSelected] = useState<string[]>(selectedPrescriptionUrls);

  // Update local state when Redux state changes
  useEffect(() => {
    setSelected(selectedPrescriptionUrls);
  }, [selectedPrescriptionUrls]);

  // Handle deselection (remove from quickOrderSelectedPrescription)
  const handleDeselect = (url: string) => {
    const updatedSelected = selected.filter(item => item !== url);
    setSelected(updatedSelected);
    
    // Update Redux state immediately
    dispatch(setQuickOrderSelectedPrescriptions(updatedSelected));
  };

  // Delete prescription completely from saved list
  const handleDelete = (id: string, url: string) => {
    // Remove from saved prescriptions
    dispatch(removeSavedPrescription({ id }));
    
    // Also remove from selected if it's there
    const updatedSelected = selected.filter(item => item !== url);
    setSelected(updatedSelected);
    dispatch(setQuickOrderSelectedPrescriptions(updatedSelected));
  };

  // If no prescriptions selected, show Add Prescription button
  if (selectedPrescriptions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-10 w-full">
        <p className="text-gray-500 text-sm mb-4">
          No prescription selected.
        </p>
        <Link
          href="/select-prescription"
          className="px-4 py-2 bg-primary text-white rounded hover:opacity-80"
        >
          Add Prescription
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="mb-4 p-3 bg-blue-50 rounded-lg">
        <p className="text-sm text-blue-800">
          {selected.length} of {selectedPrescriptions.length} prescriptions selected
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-4 py-4">
        {selectedPrescriptions.map((p) => (
          <div
            key={p.id}
            className="relative w-32 h-32 border rounded-lg overflow-hidden shadow flex-shrink-0"
          >
            {/* Checkbox to deselect */}
            <input
              type="checkbox"
              checked={selected.includes(p.url)}
              onChange={() => handleDeselect(p.url)}
              className="absolute top-2 left-2 w-4 h-4 accent-primary cursor-pointer z-10"
            />

            {/* Delete button - remove completely */}
            <button
              onClick={() => handleDelete(p.id, p.url)}
              className="absolute top-2 right-2 text-gray-500 hover:text-red-600 z-10"
              title="Delete prescription"
            >
              <FaTrash />
            </button>

            {/* Image preview or PDF placeholder */}
            {p.mimeType.includes('image') ? (
              <img
                src={p.url}
                alt={p.fileName}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="flex flex-col items-center justify-center w-full h-full bg-gray-100 text-xs text-red-500 p-2 text-center">
                <span>PDF File</span>
                <span className="truncate w-full">{p.fileName}</span>
              </div>
            )}

            {/* Selected indicator
            {selected.includes(p.url) && (
              <div className="absolute bottom-2 left-2 bg-primary text-white text-xs px-2 py-1 rounded">
                Selected
              </div>
            )} */}
          </div>
        ))}
      </div>

      {/* Selection controls
      {selectedPrescriptions.length > 0 && (
        <div className="flex gap-2 mb-4">
          <button
            onClick={() => {
              const allUrls = selectedPrescriptions.map(p => p.url);
              setSelected(allUrls);
              dispatch(setQuickOrderSelectedPrescriptions(allUrls));
            }}
            className="px-3 py-1 bg-green-500 text-white text-sm rounded hover:opacity-80"
            disabled={selected.length === selectedPrescriptions.length}
          >
            Select All
          </button>
          <button
            onClick={() => {
              setSelected([]);
              dispatch(setQuickOrderSelectedPrescriptions([]));
            }}
            className="px-3 py-1 bg-gray-500 text-white text-sm rounded hover:opacity-80"
            disabled={selected.length === 0}
          >
            Deselect All
          </button>
        </div>
      )} */}

      {/* Show message when all prescriptions are deselected */}
      {selected.length === 0 && selectedPrescriptions.length > 0 && (
        <div className="flex flex-col items-center justify-center py-6 w-full">
          <p className="text-gray-500 text-sm mb-4">
            All prescriptions have been deselected.
          </p>
          <Link
            href="/select-prescription"
            className="px-4 py-2 bg-primary text-white rounded hover:opacity-80"
          >
            Add New Prescription
          </Link>
        </div>
      )}
    </div>
  );
}