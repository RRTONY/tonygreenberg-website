"use client";

import type { ReactNode } from "react";
import { toast } from "sonner";
import { Button } from "../ui";

// The Risk page's teaser buttons: they only show a notice (the app's toast.info). The message
// arrives as a prop.

export function ToastButton({
  message,
  className,
  size,
  children,
}: {
  message: string;
  className?: string;
  size?: "sm" | "default";
  children: ReactNode;
}) {
  return (
    <Button type="button" size={size} className={className} onClick={() => toast.info(message)}>
      {children}
    </Button>
  );
}
