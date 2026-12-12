/**
 * Framework-independent foundations for Todoroki UI.
 * Keep this package free of framework and DOM dependencies.
 */

export const prefix = "todoroki";

/** Join class names, ignoring empty values. */
export function classNames(...values) {
  return values.filter((value) => typeof value === "string" && value.length > 0).join(" ");
}

/** Create a CSS custom-property name in the Todoroki namespace. */
export function token(name) {
  return `--${prefix}-${name}`;
}
