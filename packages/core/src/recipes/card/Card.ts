import { cn } from "../../utils";

export type CardRecipeOptions = {
  className?: string;
};

export function cardClassName({ className }: CardRecipeOptions) {
    return cn("border border-secondary bg-primary p-5 shadow-xs transition hover:shadow-md", className);
}