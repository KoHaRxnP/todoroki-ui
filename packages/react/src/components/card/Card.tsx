import { clsx } from 'clsx';
import React from 'react';

type CardProps = {
  className?: string;
  children: React.ReactNode;
};

export const Card = ({ className = '', children }: CardProps) => {
  return (
    <li
      className={clsx("border border-secondary bg-primary p-5 shadow-xs transition hover:shadow-md", className)}
    >
      {children}
    </li>
  );
};
