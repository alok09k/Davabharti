import SavedPrescription from '@/app/(order-now)/select-prescription/components/SavedPrescription'
import ShowPrescriptions from '@/app/(order-now)/select-prescription/components/ShowPrescriptions'
import UploadCard from '@/app/(order-now)/select-prescription/components/UploadCard'
import React from 'react'
import { FaFilePrescription } from 'react-icons/fa'

function UploadPrescription({href,orderType}:{href:string,orderType:"order"|"quickOrder"}) {
  return (
     <section className='w-full md:w-[30dvw] md:min-h-[70dvh] border border-gray-300 shadow px-8 py-6 '>
           <div>
            <h1 className='font-bold text-xl'>Upload Prescription</h1>
            <p className='mt-2 text-gray-600'>Please attach a prescription to proceed</p>
           <div className='flex flex-col gap-4 mt-6'>
            <UploadCard/>
            <SavedPrescription/>
           </div>
          
           <div className='mt-6'>
            <h2>Attached Prescription</h2>
             <div className='flex flex-wrap items-center gap-4 py-4 ' >
                <div className='w-30 h-30 bg-gray-100 flex justify-center items-center'>
                  <FaFilePrescription className='text-5xl text-gray-400' />
                
                </div>
                {/* here add a component that will show the uploaded prescription */}
                <ShowPrescriptions href={href} orderType={orderType} />
             </div>
           </div>

           </div>
        </section>
  )
}

export default UploadPrescription