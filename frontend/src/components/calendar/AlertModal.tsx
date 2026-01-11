// components/calendar/AlertModal.tsx

import React from 'react';
interface AlertModalProps {
  isOpen: boolean;
  onClose: () => void;
  message: string;
}

export const AlertModal: React.FC<AlertModalProps> = ({ isOpen, onClose, message }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center"
    style={{ backgroundColor: 'rgba(200, 240, 230, 0.8)' }}
     >
      <div className="bg-white rounded-lg p-6 max-w-sm w-full shadow-xl">
        <div className="text-center">
          <p className="text-lg text-gray-800 mb-6 whitespace-pre-wrap">{message}</p>
          <button
            onClick={onClose}
            style={{ backgroundColor: '#7DD3C0' }}
            className="bg-green-700 hover:bg-green-800 text-white font-bold py-2 px-8 rounded-full transition-colors"
          >
            OK
          </button>
        </div>
      </div>
    </div>
  );
};