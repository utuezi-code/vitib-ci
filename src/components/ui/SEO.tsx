import { useEffect } from "react";

/** Lightweight SEO helper: sets document title + meta description without extra dependencies. */
export function SEO({ title, description }: { title: string; description?: string }) {
  useEffect(() => {
    const fullTitle = `${title} — VITIB 2035`;
    document.title = fullTitle;

    if (description) {
      let tag = document.querySelector('meta[name="description"]');
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute("name", "description");
        document.head.appendChild(tag);
      }
      tag.setAttribute("content", description);
    }
  }, [title, description]);

  return null;
}
