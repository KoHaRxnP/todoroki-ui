import { cardBlockClassName, CardBlockRecipeOptions } from '@todoroki-ui/core/recipes';
import { ElementsOf } from '../../types/element';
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
      role='card-block'
      className={cardBlockClassName({ className, columns })}
    >
      {children}
    </ul>
  );
};
