import React from 'react';

interface TooltipProps {
  text: string;
}

const Tooltip: React.FC<TooltipProps> = ({ text }) => {
  if (!text) return null;

  return (
    <span className="group relative inline-flex items-center cursor-help" tabIndex={0} role="tooltip" aria-label={text}>
      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-slate-400 group-hover:text-sky-600 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
      <span className="absolute bottom-full right-0 z-20 mb-2 w-max max-w-xs rounded-md bg-slate-800 px-3 py-2 text-sm font-medium text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100 group-focus:opacity-100">
        {text}
        <span className="absolute -bottom-1 right-2 -z-10 h-2 w-2 rotate-45 bg-slate-800"></span>
      </span>
    </span>
  );
};

export default Tooltip;
