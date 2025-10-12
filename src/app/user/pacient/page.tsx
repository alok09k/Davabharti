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

"use client";

import { useEffect, useState } from "react";
import { HiPlus } from "react-icons/hi";
import { IoClose } from "react-icons/io5";
import PatientCard from "@/components/shared/card/PacientCard";
import PatientForm from "./components/PacientForm";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { 
  fetchFamilyMembers, 
  createFamilyMember, 
  updateFamilyMember, 
  deleteFamilyMember 
} from "@/features/user-profile/userProfileThunks";
import { setSelectedFamilyMemberForOrder } from "@/features/user-profile/userProfileSlice";

export default function PatientsPage() {
    const [showDrawer, setShowDrawer] = useState(false);
    const [editingPatient, setEditingPatient] = useState<any>(null);
    const [isEditing, setIsEditing] = useState(false);

    const dispatch = useAppDispatch();
    
    useEffect(() => {
        dispatch(fetchFamilyMembers());
    }, [dispatch]);

    const { familyMembers, selectedFamilyMemberForOrder } = useAppSelector((state) => state.userProfile);

    const handleAddPatient = () => {
        console.log("Add patient clicked");
        setEditingPatient(null);
        setIsEditing(false);
        setShowDrawer(true);
    };

    const handleEditPatient = (id: string) => {
        console.log("Edit patient clicked:", id);
        const patientToEdit = familyMembers.find(p => p.id === id);
        console.log("Patient to edit:", patientToEdit);
        if (patientToEdit) {
            setEditingPatient(patientToEdit);
            setIsEditing(true);
            setShowDrawer(true);
        }
    };

    const handleDeletePatient = async (id: string) => {
        console.log("Delete patient clicked:", id);
        if (confirm("Are you sure you want to delete this patient?")) {
            try {
                await dispatch(deleteFamilyMember(id)).unwrap();
                console.log("Patient deleted successfully");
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
        console.log("Patient selected:", id);
        dispatch(setSelectedFamilyMemberForOrder(id));
    };

    const handleFormSubmit = async (data: any) => {
        console.log("Form submitted:", data);
        try {
            if (isEditing && editingPatient) {
                await dispatch(updateFamilyMember({
                    id: editingPatient.id,
                    payload: data
                })).unwrap();
                console.log("Patient updated successfully");
            } else {
                await dispatch(createFamilyMember(data)).unwrap();
                console.log("Patient created successfully");
            }
            
            setShowDrawer(false);
            setEditingPatient(null);
            setIsEditing(false);
        } catch (error) {
            console.error('Failed to save patient:', error);
        }
    };

    const handleCloseDrawer = () => {
        console.log("Closing drawer");
        setShowDrawer(false);
        setEditingPatient(null);
        setIsEditing(false);
    };

    console.log("Current state:", { showDrawer, editingPatient, isEditing, familyMembersCount: familyMembers.length });

    return (
        <div className="bg-gray-50 p-4 sm:p-6">
            <div className="max-w-5xl mx-auto space-y-4">
                {/* Header */}
                <h2 className="text-lg sm:text-xl font-semibold text-gray-900">
                    Manage Patients
                </h2>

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
                className={`fixed inset-0 z-50 flex justify-end transition-transform duration-300 ${showDrawer ? "translate-x-0" : "translate-x-full"
                    }`}
            >
                {/* Overlay */}
                <div
                    className={`flex-1 bg-black/30 backdrop-blur-sm transition-opacity duration-300 ${showDrawer
                            ? "opacity-100"
                            : "opacity-0 pointer-events-none"
                        }`}
                    onClick={handleCloseDrawer}
                ></div>

                {/* Drawer Panel */}
                <div className="w-full sm:w-[400px] md:w-[480px] bg-white h-full shadow-2xl flex flex-col">
                    {/* Header */}
                    <div className="flex items-center justify-between border-b px-5 py-4">
                        <h3 className="text-lg font-semibold text-gray-800">
                            {isEditing ? "Edit Patient" : "Add New Patient"}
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