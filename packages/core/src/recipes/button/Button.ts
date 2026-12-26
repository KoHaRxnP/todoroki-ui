import { cn } from "../../utils";

export type ButtonRecipeOptions = {
  className?: string;
};

export function buttonClassName({ className }: ButtonRecipeOptions) {
    return cn("rounded border border-secondary bg-primary px-5 py-3 shadow-xs transition hover:shadow-md hover:border-secondary-subsidy hover:bg-secondary-subsidy disabled:cursor-not-allowed disabled:opacity-25", className);
}