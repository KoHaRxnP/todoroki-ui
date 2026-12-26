import { cardClassName, CardRecipeOptions } from '@todoroki-ui/core/recipes';

type CardProps = CardRecipeOptions & {
  children: any;
};

export const Card = ({ className = '', children }: CardProps) => {
  return (
    <li
      class={cardClassName({ className })}
    >
      {children}
    </li>
  );
};
