export function focusFirstFieldError(
  errors: Record<string, string>,
  fieldIdMap: Record<string, string>
): void {
  if (typeof document === "undefined") return;

  for (const fieldKey of Object.keys(fieldIdMap)) {
    if (!errors[fieldKey]) continue;
    const element = document.getElementById(fieldIdMap[fieldKey]);
    if (!element) continue;

    if (typeof element.scrollIntoView === "function") {
      element.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    if (typeof element.focus === "function") {
      element.focus({ preventScroll: true });
    }
    return;
  }
}
