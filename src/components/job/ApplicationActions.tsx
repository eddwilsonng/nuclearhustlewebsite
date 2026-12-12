"use client";

import { useEffect, useState, type ReactNode } from "react";

export function ApplicationActions({
  children,
  hasForm,
}: {
  children: ReactNode;
  hasForm: boolean;
}) {
  const [inForm, setInForm] = useState(false);
  useEffect(() => {
    if (!hasForm) return;
    const form = document.getElementById("apply");
    if (!form || !window.IntersectionObserver) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInForm(entry.isIntersecting),
      { rootMargin: "-85px 0px -90px" },
    );
    observer.observe(form);
    return () => observer.disconnect();
  }, [hasForm]);
  return (
    <div className="jd-actions" data-in-form={hasForm && inForm}>
      {children}
    </div>
  );
}
