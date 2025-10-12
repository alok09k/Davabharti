import React from 'react';
import Card from './Card';
import { IoDocumentsSharp } from 'react-icons/io5';

function SavedPrescription() {
  return (
    <div>
      <Card label="Saved Prescription">
        {' '}
        <IoDocumentsSharp className="text-4xl text-primary" />{' '}
      </Card>
    </div>
  );
}

export default SavedPrescription;
