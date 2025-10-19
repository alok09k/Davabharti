// utils/toasts.ts
import { toast } from 'sonner';
import { Lightbulb } from 'lucide-react';
import { IoMdNotifications } from "react-icons/io";
import React from 'react';

export const Toast = (message: string) => {
  toast.custom(() => (
    <div className="flex items-start gap-3 border border-blue-200 bg-blue-50 text-blue-900 rounded-xl px-4 py-3 shadow-sm w-full max-w-md">
      <div className="flex-shrink-0 mt-0.5">
        <IoMdNotifications className="w-5 h-5 text-primary" />
      </div>
      <div className="flex-1">
        <p className="text-sm text-primary mt-0.5">{message}</p>
      </div>
    </div>
  ));
};
