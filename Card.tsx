import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

const Card: React.FC<CardProps> = ({ children, className = '' }) => {
  return (
    <div className={`bg-white border border-gray-100 rounded-2xl shadow-lg shadow-slate-200/50 p-6 ${className}`}>
      {children}
    </div>
  );
};

export default Card;