import React from 'react';
import type { LucideProps } from 'lucide-react';

interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  Icon?: React.ComponentType<LucideProps>;
}

const InputField: React.FC<InputFieldProps> = ({ label, Icon, ...props }) => {
  return (
    <div className="w-full">
      <label className="block text-sm font-medium text-slate-600 mb-2">{label}</label>
      <div className="relative">
        {Icon && <Icon className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />}
        <input
          className={`w-full p-3.5 ${Icon ? 'pl-11' : ''} bg-slate-50 border border-slate-300 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
          {...props}
        />
      </div>
    </div>
  );
};

export default InputField;