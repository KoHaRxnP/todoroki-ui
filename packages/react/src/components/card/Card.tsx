import { cardClassName, CardRecipeOptions } from '@todoroki-ui/core/recipes';
import React from 'react';

type CardProps = CardRecipeOptions & {
  children: React.ReactNode;
};

export const Card = ({ className = '', children }: CardProps) => {
  return (
    <li
      className={cardClassName({ className })}
    >
      {children}
    </li>
  );
};
