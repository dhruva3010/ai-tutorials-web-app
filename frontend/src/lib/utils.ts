export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(" ");
}

export function getStoredUserId(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("ai-learning-user-id");
}

export function setStoredUserId(id: string): void {
  if (typeof window === "undefined") return;
  localStorage.setItem("ai-learning-user-id", id);
}
