import React from 'react';

export const Alert = ({ 
  children, 
  className = "" 
}) => (
  <div className={`relative w-full rounded-lg border p-4 ${className}`} role="alert">
    {children}
  </div>
);

export const AlertDescription = ({ 
  children, 
  className = "" 
}) => (
  <div className={`text-sm ${className}`}>
    {children}
  </div>
);
