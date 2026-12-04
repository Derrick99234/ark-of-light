"use client";

import { useState, type ReactNode } from "react";

/**
 * Form that shows the thank-you message (the `.thanks` element after it) on submit.
 * Submissions are not sent anywhere yet: connect an email service or server action here.
 */
export function DemoForm({ className, children }: { className?: string; children: ReactNode }) {
  const [sent, setSent] = useState(false);
  return (
    <form
      className={`${className ?? ""}${sent ? " sent" : ""}`}
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      {children}
    </form>
  );
}
