"use client";

import { useEffect } from "react";

export default function NotFoundEffect() {
  useEffect(() => {
    document.body.classList.add("page-404-active");
    document.body.setAttribute("data-is-404", "true");
    return () => {
      document.body.classList.remove("page-404-active");
      document.body.removeAttribute("data-is-404");
    };
  }, []);

  return null;
}
