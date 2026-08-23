import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

// Ghép class có điều kiện và xử lý các class Tailwind bị trùng hoặc xung đột.
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
