import React from 'react';
import { cn } from '@todoroki-ui/core';

type CardBlockProps = {
  columns?: 1 | 2 | 3 | 4 | 'auto';
  className?: string;
  children:
    | React.ReactElement<React.JSX.IntrinsicElements['li']>
    | React.ReactElement<React.JSX.IntrinsicElements['li']>[];
};

const columnClasses = {
  auto: 'grid-cols-[repeat(auto-fill,minmax(280px,1fr))] *:rounded-xl',

  1: 'grid-cols-1 *:first:rounded-t-xl *:last:rounded-b-xl',

  2: cn(
    'grid-cols-1 sm:grid-cols-2',
    'max-sm:*:first:rounded-t-xl max-sm:*:last:rounded-b-xl',
    'sm:*:first:rounded-tl-xl',
    'sm:*:nth-[2]:rounded-tr-xl sm:*:nth-[-n+2]:last:rounded-tr-xl',
    'sm:*:nth-[2n+1]:nth-last-[-n+2]:rounded-bl-xl',
    'sm:*:last:rounded-br-xl sm:*:nth-[2n]:nth-last-[-n+2]:rounded-br-xl',
  ),

  3: cn(
    'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
    'max-sm:*:first:rounded-t-xl max-sm:*:last:rounded-b-xl',
    'sm:max-lg:*:first:rounded-tl-xl',
    'sm:max-lg:*:nth-[2]:rounded-tr-xl sm:max-lg:*:nth-[-n+2]:last:rounded-tr-xl',
    'sm:max-lg:*:nth-[2n+1]:nth-last-[-n+2]:rounded-bl-xl',
    'sm:max-lg:*:last:rounded-br-xl sm:max-lg:*:nth-[2n]:nth-last-[-n+2]:rounded-br-xl',
    'lg:*:first:rounded-tl-xl',
    'lg:*:nth-[3]:rounded-tr-xl lg:*:nth-[-n+3]:last:rounded-tr-xl',
    'lg:*:nth-[3n+1]:nth-last-[-n+3]:rounded-bl-xl',
    'lg:*:last:rounded-br-xl lg:*:nth-[3n]:nth-last-[-n+3]:rounded-br-xl',
  ),

  4: cn(
    'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
    'max-sm:*:first:rounded-t-xl max-sm:*:last:rounded-b-xl',
    'sm:max-lg:*:first:rounded-tl-xl',
    'sm:max-lg:*:nth-[2]:rounded-tr-xl sm:max-lg:*:nth-[-n+2]:last:rounded-tr-xl',
    'sm:max-lg:*:nth-[2n+1]:nth-last-[-n+2]:rounded-bl-xl',
    'sm:max-lg:*:last:rounded-br-xl sm:max-lg:*:nth-[2n]:nth-last-[-n+2]:rounded-br-xl',
    'lg:*:first:rounded-tl-xl',
    'lg:*:nth-[4]:rounded-tr-xl lg:*:nth-[-n+4]:last:rounded-tr-xl',
    'lg:*:nth-[4n+1]:nth-last-[-n+4]:rounded-bl-xl',
    'lg:*:last:rounded-br-xl lg:*:nth-[4n]:nth-last-[-n+4]:rounded-br-xl',
  ),
};

export const CardBlock = ({
  columns = 'auto',
  className = '',
  children,
}: CardBlockProps) => {
  return (
    <ul
      className={cn(
        'grid gap-2 list-none p-0 m-0',
        columnClasses[columns],
        className,
      )}
    >
      {children}
    </ul>
  );
};
