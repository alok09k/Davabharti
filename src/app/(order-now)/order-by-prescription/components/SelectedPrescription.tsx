'use client';
import React, { useEffect, useState, useCallback } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import {
  removeSavedPrescription,
  setQuickOrderSelectedPrescriptions,
} from '@/features/prescriptions/prescriptionSlice';
import Link from 'next/link';
import { FaTrash } from 'react-icons/fa';

// Extended prescription type for display
interface DisplayPrescription {
  id: string;
  uniqueKey: string;
  url: string;
  fileName: string;
  mimeType: string;
  uploadedAt: string;
  isExternal: boolean;
}

export default function SelectedPrescription() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const searchParams = useSearchParams();

  // Get selected prescription URLs from Redux state
  const selectedPrescriptionUrls = useAppSelector(
    (state) => state.prescription.quickOrderSelectedPrescription
  );
  // Get all prescriptions to find the actual prescription objects
  const allPrescriptions = useAppSelector((state) => state.prescription.saved);

  // Check for prescriptions from query parameters (both single and multiple)
  const selectedPrescriptionFromUrl = searchParams.get('selectedPrescription');
  const selectedPrescriptionsFromUrl = searchParams.get('selectedPrescriptions');

  // Function to get all available prescription URLs from URL params
  const getUrlPrescriptions = useCallback(() => {
    const urlPrescriptions: string[] = [];
    
    if (selectedPrescriptionFromUrl) {
      const decodedUrl = decodeURIComponent(selectedPrescriptionFromUrl);
      urlPrescriptions.push(decodedUrl);
    }

    if (selectedPrescriptionsFromUrl) {
      const decodedUrls = selectedPrescriptionsFromUrl.split(',').map(url => decodeURIComponent(url));
      urlPrescriptions.push(...decodedUrls);
    }

    return [...new Set(urlPrescriptions)]; // Remove duplicates
  }, [selectedPrescriptionFromUrl, selectedPrescriptionsFromUrl]);

  // Get all available prescription URLs (from Redux + URL)
  const getAllAvailableUrls = useCallback(() => {
    const urlPrescriptions = getUrlPrescriptions();
    const allUrls = [...selectedPrescriptionUrls, ...urlPrescriptions];
    return [...new Set(allUrls)]; // Remove duplicates
  }, [selectedPrescriptionUrls, getUrlPrescriptions]);

  // State for which prescriptions are currently selected (checked)
  const [selectedUrls, setSelectedUrls] = useState<string[]>(() => {
    return getAllAvailableUrls();
  });

  // Create display prescriptions from all available URLs
  const allDisplayPrescriptions: DisplayPrescription[] = getAllAvailableUrls().map((url, index) => {
    const savedPrescription = allPrescriptions.find(p => p.url === url);
    
    if (savedPrescription) {
      return {
        ...savedPrescription,
        uniqueKey: `saved-${savedPrescription.id}-${index}`,
        isExternal: false
      };
    } else {
      return {
        id: `external-${index}`,
        uniqueKey: `external-${index}-${url.split('/').pop()?.split('.')[0] || 'unknown'}`,
        url: url,
        fileName: 'Selected Prescription',
        mimeType: url.toLowerCase().includes('.pdf') ? 'application/pdf' : 'image/jpeg',
        uploadedAt: new Date().toISOString(),
        isExternal: true
      };
    }
  });

  // Function to update URL parameters
  const updateUrlParams = useCallback((urls: string[]) => {
    const currentUrl = new URL(window.location.href);

    // Remove existing prescription parameters
    currentUrl.searchParams.delete('selectedPrescription');
    currentUrl.searchParams.delete('selectedPrescriptions');

    // Add updated parameters if there are selected prescriptions
    if (urls.length > 0) {
      if (urls.length === 1) {
        currentUrl.searchParams.set('selectedPrescription', encodeURIComponent(urls[0]));
      } else {
        const encodedUrls = urls.map(url => encodeURIComponent(url)).join(',');
        currentUrl.searchParams.set('selectedPrescriptions', encodedUrls);
      }
    }

    // Update the URL without page reload
    window.history.replaceState({}, '', currentUrl.toString());
  }, []);

  // Initialize selected URLs when component mounts or URL params change
  useEffect(() => {
    const availableUrls = getAllAvailableUrls();
    setSelectedUrls(availableUrls);
    
    // Sync with Redux if there are new URLs from URL params
    const urlPrescriptions = getUrlPrescriptions();
    if (urlPrescriptions.length > 0) {
      const hasNewUrls = urlPrescriptions.some(url => !selectedPrescriptionUrls.includes(url));
      if (hasNewUrls) {
        dispatch(setQuickOrderSelectedPrescriptions(availableUrls));
      }
    }
  }, [selectedPrescriptionFromUrl, selectedPrescriptionsFromUrl, selectedPrescriptionUrls, dispatch, getAllAvailableUrls, getUrlPrescriptions]);

  // Handle checkbox toggle (select/unselect)
  const handleToggleSelection = (url: string) => {
    const isCurrentlySelected = selectedUrls.includes(url);
    let updatedSelected: string[];

    if (isCurrentlySelected) {
      // Unselect: remove from selected list
      updatedSelected = selectedUrls.filter(selectedUrl => selectedUrl !== url);
    } else {
      // Select: add to selected list
      updatedSelected = [...selectedUrls, url];
    }

    setSelectedUrls(updatedSelected);
    dispatch(setQuickOrderSelectedPrescriptions(updatedSelected));
    updateUrlParams(updatedSelected);
  };

  // Delete prescription completely from saved list and remove from selection
  const handleDelete = (id: string, url: string, isExternal: boolean) => {
    // Only remove from saved prescriptions if it exists there (not external prescriptions)
    if (!isExternal) {
      dispatch(removeSavedPrescription({ id }));
    }

    // Always remove from selected
    const updatedSelected = selectedUrls.filter(selectedUrl => selectedUrl !== url);
    setSelectedUrls(updatedSelected);
    dispatch(setQuickOrderSelectedPrescriptions(updatedSelected));
    updateUrlParams(updatedSelected);
  };

  // If no prescriptions selected, show Add Prescription button
  if (allDisplayPrescriptions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-10 w-full">
        <p className="text-gray-500 text-sm mb-4">No prescription selected.</p>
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
          {selectedUrls.length} of {allDisplayPrescriptions.length} prescriptions selected
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-4 py-4">
        {allDisplayPrescriptions.map((p) => (
          <div
            key={p.uniqueKey}
            className="relative w-32 h-32 border rounded-lg overflow-hidden shadow flex-shrink-0"
          >
            {/* Checkbox to select/unselect */}
            

            {/* Delete button - remove completely */}
            <button
              onClick={() => handleDelete(p.id, p.url, p.isExternal)}
              className="absolute top-2 right-2 text-gray-500 hover:text-red-600 z-10"
              title="Delete prescription"
            >
              <FaTrash />
            </button>

            {/* Image preview or PDF placeholder */}
            {p.mimeType.includes('image') ? (
              <img src={p.url} alt={p.fileName} className="w-full h-full object-cover" />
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
      {selectedUrls.length === 0 && allDisplayPrescriptions.length > 0 && (
        <div className="flex flex-col items-center justify-center py-6 w-full">
          <p className="text-gray-500 text-sm mb-4">All prescriptions have been deselected.</p>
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
