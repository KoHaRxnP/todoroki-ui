import { cn } from '@todoroki-ui/core';
import React from 'react';

type CardProps = {
  className?: string;
  children: React.ReactNode;
};

export const Card = ({ className = '', children }: CardProps) => {
  return (
    <li
      className={cn("border border-secondary bg-primary p-5 shadow-xs transition hover:shadow-md", className)}
    >
      {children}
    </li>
  );
};
