import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** "1 client", "2 clients". */
export const count = (n: number, noun: string) => `${n} ${noun}${n === 1 ? "" : "s"}`;

const SOCIAL_HOSTS = { instagram: "instagram.com", youtube: "youtube.com", facebook: "facebook.com" };
export type SocialNetwork = keyof typeof SOCIAL_HOSTS;

/**
 * A trainer's link, however it was saved: some forms ask for a username, another
 * for the full address. The result always points at the network itself.
 */
export function socialLink(network: SocialNetwork, value: string) {
  let path = value
    .trim()
    .replace(/^(https?:\/\/)?(www\.|m\.)?/i, "")
    .replace(/^(instagram|youtube|facebook)\.com\//i, "")
    .replace(/\/+$/, "");
  if (network !== "youtube") path = path.replace(/^@/, "");
  return { url: `https://${SOCIAL_HOSTS[network]}/${path}`, handle: path };
}
