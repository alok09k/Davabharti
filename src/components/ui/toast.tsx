// utils/toasts.ts
import { toast } from 'sonner';
import { IoMdNotifications } from 'react-icons/io';

export const Toast = (message: string) => {
  toast.custom(() => (
    <div className="flex items-center gap-4 bg-blue-600 text-white 
      border border-blue-700 shadow-2xl rounded-xl px-6 py-4 
      w-full max-w-[420px]">

      {/* Icon */}
      <div className="flex-shrink-0">
        <IoMdNotifications className="w-7 h-7 text-white" />
      </div>

      {/* Text */}
      <p className="text-base font-semibold leading-snug flex-1">
        {message}
      </p>
    </div>
  ));
};
