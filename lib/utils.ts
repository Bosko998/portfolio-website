import { type ClassValue, clsx } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString + "-01");
  const options: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "long",
  };
  return date.toLocaleDateString("en-US", options);
}

export function scrollToSection(id: string) {
  // Dispatch custom event for section navigation
  const event = new CustomEvent("navigate-section", {
    detail: { sectionId: id },
  });
  window.dispatchEvent(event);
}
