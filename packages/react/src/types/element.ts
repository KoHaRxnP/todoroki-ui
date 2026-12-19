import type React from 'react';

export type ElementOf<
  T extends React.ElementType,
> = React.ReactElement<
  React.ComponentProps<T>,
  T
>;

export type ElementsOf<
  T extends React.ElementType,
> = ElementOf<T> | ElementOf<T>[];