import React from 'react'
import Card from './Card'
import { ImFolderUpload } from 'react-icons/im'

function UploadCard() {
  return (
    <div>
        <Card label='Upload'> <ImFolderUpload className='text-4xl text-primary' /> </Card>
    </div> 
   
  )
}

export default UploadCard