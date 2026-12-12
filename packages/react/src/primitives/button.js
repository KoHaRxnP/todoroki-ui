import React from "react";
import { classNames } from "@todoroki/core";

/** A small, accessible starting point for the Todoroki button primitive. */
export function Button({ variant = "primary", className, children, ...props }) {
  return React.createElement(
    "button",
    { ...props, className: classNames("tdk-button", `tdk-button--${variant}`, className) },
    children,
  );
}
