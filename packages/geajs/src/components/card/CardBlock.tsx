import { cardBlockClassName, CardBlockRecipeOptions } from '@todoroki-ui/core/recipes';
import { Card } from './Card';

type CardBlockProps = CardBlockRecipeOptions & {
  children: ElementsOf<typeof Card>
};

export const CardBlock = ({
  columns = 'auto',
  className = '',
  children,
}: CardBlockProps) => {
  return (
    <ul
      class={cardBlockClassName({ className, columns })}
    >
      {children}
    </ul>
  );
};
