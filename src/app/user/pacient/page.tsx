// "use client";

// import { useEffect, useState } from "react";
// import { HiPlus } from "react-icons/hi";
// import { IoClose } from "react-icons/io5";
// import PatientCard from "@/components/shared/card/PacientCard";
// import PatientForm from "./components/PacientForm";
// import { useAppDispatch, useAppSelector } from "@/store/hooks";
// import { fetchFamilyMembers } from "@/features/user-profile/userProfileThunks";

// export default function PatientsPage() {
//     const [showDrawer, setShowDrawer] = useState(false);

//     const handleAddPatient = (data) => {
//         const newPatient: Patient = { id: Date.now().toString(), ...data };
//         setPatients((prev) => [...prev, newPatient]);
//         setShowDrawer(false);
//     };

//     const dispatch = useAppDispatch();
//     useEffect(() => {
//         dispatch(fetchFamilyMembers());
//     }, [])

//     const { familyMembers } = useAppSelector((state) => state.userProfile);

//     return (
//         <div className="bg-gray-50 p-4 sm:p-6">
//             <div className="max-w-5xl mx-auto space-y-4">
//                 {/* Header */}
//                 <h2 className="text-lg sm:text-xl font-semibold text-gray-900">
//                     Manage Patients
//                 </h2>

//                 {/* Add New Button */}
//                 <button
//                     onClick={() => setShowDrawer(true)}
//                     className="flex items-center gap-2 text-blue-600 font-medium text-sm border border-gray-200 rounded-md px-4 py-3 bg-white hover:bg-blue-50 transition cursor-pointer"
//                 >
//                     <HiPlus className="w-5 h-5" />
//                     ADD A NEW PATIENT
//                 </button>

//                 {/* Patient List */}
//                 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
//                     {familyMembers.map((p) => (
//                         <PatientCard key={p.id} patient={p} />
//                     ))}
//                 </div>
//             </div>

//             {/* Slide Drawer */}
//             <div
//                 className={`fixed inset-0 z-50 flex justify-end transition-transform duration-300 ${showDrawer ? "translate-x-0" : "translate-x-full"
//                     }`}
//             >
//                 {/* Overlay */}
//                 <div
//                     className={`flex-1 bg-black/30 backdrop-blur-sm transition-opacity duration-300 ${showDrawer
//                             ? "opacity-100"
//                             : "opacity-0 pointer-events-none"
//                         }`}
//                     onClick={() => setShowDrawer(false)}
//                 ></div>

//                 {/* Drawer Panel */}
//                 <div className="w-full sm:w-[400px] md:w-[480px] bg-white h-full shadow-2xl flex flex-col">
//                     {/* Header */}
//                     <div className="flex items-center justify-between border-b px-5 py-4">
//                         <h3 className="text-lg font-semibold text-gray-800">
//                             Add New Patient
//                         </h3>
//                         <button
//                             onClick={() => setShowDrawer(false)}
//                             className="p-2 rounded-full hover:bg-gray-100 transition"
//                         >
//                             <IoClose className="text-2xl text-gray-600 cursor-pointer" />
//                         </button>
//                     </div>

//                     {/* Form */}
//                     <div className="flex-1 overflow-y-auto p-5">
//                         <PatientForm onSubmit={handleAddPatient} />
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// }

'use client';

import { useEffect, useState } from 'react';
import { HiPlus } from 'react-icons/hi';
import { IoClose } from 'react-icons/io5';
import PatientCard from '@/components/shared/card/PacientCard';
import PatientForm from './components/PacientForm';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import {
  fetchFamilyMembers,
  createFamilyMember,
  updateFamilyMember,
  deleteFamilyMember,
} from '@/features/user-profile/userProfileThunks';
import { setSelectedFamilyMemberForOrder } from '@/features/user-profile/userProfileSlice';
import Loader from '@/components/ui/loader';
import { FaUserGroup } from 'react-icons/fa6';

export default function PatientsPage() {
  const [showDrawer, setShowDrawer] = useState(false);
  const [editingPatient, setEditingPatient] = useState<any>(null);
  const [isEditing, setIsEditing] = useState(false);

  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(fetchFamilyMembers());
  }, [dispatch]);

  const { familyMembers, selectedFamilyMemberForOrder, loading } = useAppSelector(
    (state) => state.userProfile
  );

  const handleAddPatient = () => {
    console.log('Add patient clicked');
    setEditingPatient(null);
    setIsEditing(false);
    setShowDrawer(true);
  };

  const handleEditPatient = (id: string) => {
    console.log('Edit patient clicked:', id);
    const patientToEdit = familyMembers.find((p) => p.id === id);
    console.log('Patient to edit:', patientToEdit);
    if (patientToEdit) {
      setEditingPatient(patientToEdit);
      setIsEditing(true);
      setShowDrawer(true);
    }
  };

  const handleDeletePatient = async (id: string) => {
    console.log('Delete patient clicked:', id);
    if (confirm('Are you sure you want to delete this patient?')) {
      try {
        await dispatch(deleteFamilyMember(id)).unwrap();
        console.log('Patient deleted successfully');
        // If deleted patient was selected, clear the selection
        if (selectedFamilyMemberForOrder === id) {
          dispatch(setSelectedFamilyMemberForOrder(null));
        }
      } catch (error) {
        console.error('Failed to delete patient:', error);
      }
    }
  };

  const handleSelectPatient = (id: string) => {
    console.log('Patient selected:', id);
    dispatch(setSelectedFamilyMemberForOrder(id));
  };

  const handleFormSubmit = async (data: any) => {
    console.log('Form submitted:', data);
    try {
      if (isEditing && editingPatient) {
        await dispatch(
          updateFamilyMember({
            id: editingPatient.id,
            payload: data,
          })
        ).unwrap();
        console.log('Patient updated successfully');
      } else {
        await dispatch(createFamilyMember(data)).unwrap();
        console.log('Patient created successfully');
      }

      setShowDrawer(false);
      setEditingPatient(null);
      setIsEditing(false);
    } catch (error) {
      console.error('Failed to save patient:', error);
    }
  };

  const handleCloseDrawer = () => {
    console.log('Closing drawer');
    setShowDrawer(false);
    setEditingPatient(null);
    setIsEditing(false);
  };

  console.log('Current state:', {
    showDrawer,
    editingPatient,
    isEditing,
    familyMembersCount: familyMembers.length,
  });

  if (loading)
    return (
      <div className="flex items-center justify-center lg:ml-100 lg:mt-50">
        <div role="status">
          <svg aria-hidden="true" class="w-8 h-8 text-gray-200 animate-spin dark:text-gray-600 fill-blue-600" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="currentColor" />
            <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentFill" />
          </svg>
          <span >Loading...</span>
        </div>
      </div>
    );

  // if (!familyMembers || familyMembers.length === 0)
  //   return (
  //     <div className="flex justify-center items-center p-10 lg:ml-70 lg:mt-20 ">
  //       <div className="text-center">
  //         <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
  //           <FaUserGroup className="w-8 h-8 text-gray-400" />
  //         </div>
  //         <h3 className="text-lg font-semibold text-gray-900 mb-2">No Patient found</h3>
  //         <p className="text-gray-600">We couldn't find the patient you're looking for.</p>
  //       </div>
  //     </div>
  //   );

  return (
    <div className="bg-gray-50 p-4 sm:p-6">
      <div className="max-w-5xl mx-auto space-y-4">
        {/* Header */}
        <h2 className="text-lg sm:text-xl font-semibold text-gray-900">Manage Patients</h2>

        {/* Add New Button */}
        <button
          onClick={handleAddPatient}
          className="flex items-center gap-2 text-blue-600 font-medium text-sm border border-gray-200 rounded-md px-4 py-3 bg-white hover:bg-blue-50 transition cursor-pointer"
        >
          <HiPlus className="w-5 h-5" />
          ADD A NEW PATIENT
        </button>

        {/* Patient List */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {familyMembers.map((p) => (
            <PatientCard
              key={p.id}
              patient={p}
              selected={selectedFamilyMemberForOrder === p.id}
              onSelect={handleSelectPatient}
              onEdit={handleEditPatient}
              onDelete={handleDeletePatient}
              showRadio={true}
            />
          ))}
        </div>
      </div>

      {/* Slide Drawer */}
      <div
        className={`fixed inset-0 z-50 flex justify-end transition-transform duration-300 ${showDrawer ? 'translate-x-0' : 'translate-x-full'
          }`}
      >
        {/* Overlay */}
        <div
          className={`flex-1 bg-black/30 backdrop-blur-sm transition-opacity duration-300 ${showDrawer ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          onClick={handleCloseDrawer}
        ></div>

        {/* Drawer Panel */}
        <div className="w-full sm:w-[400px] md:w-[480px] bg-white h-full shadow-2xl flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between border-b px-5 py-4">
            <h3 className="text-lg font-semibold text-gray-800">
              {isEditing ? 'Edit Patient' : 'Add New Patient'}
            </h3>
            <button
              onClick={handleCloseDrawer}
              className="p-2 rounded-full hover:bg-gray-100 transition"
            >
              <IoClose className="text-2xl text-gray-600 cursor-pointer" />
            </button>
          </div>

          {/* Form */}
          <div className="flex-1 overflow-y-auto p-5">
            <PatientForm
              onSubmit={handleFormSubmit}
              initialData={editingPatient}
              isEditing={isEditing}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
