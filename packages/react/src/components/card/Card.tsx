import { cardClassName, CardRecipeOptions } from '@todoroki-ui/core/recipes';
import React from 'react';

type CardProps = CardRecipeOptions & {
  children: React.ReactNode;
};

export const Card = ({ className = '', children }: CardProps) => {
  return (
    <li
      role='card'
      className={cardClassName({ className })}
    >
      {children}
    </li>
  );
};
