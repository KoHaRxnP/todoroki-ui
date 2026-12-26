import { buttonClassName, ButtonRecipeOptions } from '@todoroki-ui/core/recipes';
import React from 'react';

type ButtonProps = React.ComponentProps<'button'> & ButtonRecipeOptions & {
  children: React.ReactNode;
};

export const Button = ({ className = '', children, ...props }: ButtonProps) => {
  return (
    <button
      className={buttonClassName({ className })}
      {...props}
    >
      {children}
    </button>
  );
};
