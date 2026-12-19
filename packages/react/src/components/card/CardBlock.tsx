import React from 'react';
import { cardBlockClassName } from '@todoroki-ui/core/recipes';

type CardBlockProps = {
  columns?: 1 | 2 | 3 | 4 | 'auto';
  className?: string;
  children:
    | React.ReactElement<React.JSX.IntrinsicElements['li']>
    | React.ReactElement<React.JSX.IntrinsicElements['li']>[];
};

export const CardBlock = ({
  columns = 'auto',
  className = '',
  children,
}: CardBlockProps) => {
  return (
    <ul
      className={cardBlockClassName({ className, columns })}
    >
      {children}
    </ul>
  );
};
