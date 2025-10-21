// utils/toasts.ts
import { toast } from 'sonner';
import { IoMdNotifications } from 'react-icons/io';
import React from 'react';

export const Toast = (message: string) => {
  toast.custom(() => (
    <div className="flex items-start gap-4 border border-primary/30 bg-white rounded-xl px-5 py-4 shadow-lg w-full max-w-lg">
      <div className="flex-shrink-0 mb-1">
        <IoMdNotifications className="w-7 h-7 text-primary" />
      </div>
      <div className="flex-1">
        <p className="text-lg font-semibold text-primary">{message}</p>
      </div>
    </div>
  ));
};
