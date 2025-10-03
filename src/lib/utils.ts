/**
 * Converts a project name or title into a URL-friendly slug.
 * - Lowercases all characters
 * - Removes accents and special characters
 * - Replaces spaces with dashes
 */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD") // decompose accented characters
    .replace(/[\u0300-\u036f]/g, "") // remove diaritics
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-");
}

/**
 * Merge class names conditionally
 * @param classes - list of class names (strings, undefined, boolean)
 * @returns merged class names string
 */
export function cn(
  ...classes: Array<string | undefined | false | null>
): string {
  return classes.filter(Boolean).join(" ");
}
