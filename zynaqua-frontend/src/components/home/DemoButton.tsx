"use client";

import { Button, type ButtonProps } from "@/components/ui";
import { useDemoSheet } from "./DemoSheetProvider";

export function DemoButton({ children = "Book Free Demo", onClick, ...props }: ButtonProps) {
  const { open } = useDemoSheet();
  return (
    <Button
      {...props}
      onClick={(event) => {
        onClick?.(event);
        open();
      }}
    >
      {children}
    </Button>
  );
}
