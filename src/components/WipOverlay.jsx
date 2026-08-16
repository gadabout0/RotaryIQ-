import React from 'react';
import { Construction, X } from 'lucide-react';

export default function WipOverlay({ feature, onClose }) {
  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full mx-4 text-center relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition-colors"
        >
          <X size={20} />
        </button>

        <div className="w-16 h-16 rounded-full bg-amber-50 flex items-center justify-center mx-auto mb-5">
          <Construction size={32} className="text-amber-500" />
        </div>

        <h3 className="text-lg font-bold text-slate-800 mb-2">
          Feature Work in Progress
        </h3>

        <p className="text-sm text-slate-500 mb-1 font-medium">{feature}</p>

        <p className="text-xs text-slate-400 mt-4">
          This module is currently under development and will be available in a
          future release.
        </p>

        <button
          onClick={onClose}
          className="mt-6 px-6 py-2.5 bg-slate-800 text-white text-sm font-medium rounded-lg
                     hover:bg-slate-700 transition-colors"
        >
          Go Back
        </button>
      </div>
    </div>
  );
}
