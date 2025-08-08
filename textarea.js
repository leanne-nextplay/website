import React from 'react';
export function Textarea({ className = '', ...props }) {
  return <textarea className={`w-full border rounded-xl px-3 py-2 outline-none focus:ring focus:ring-orange-200 ${className}`} {...props} />;
}
export default Textarea;
