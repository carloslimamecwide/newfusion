import { siteName } from "@/lib/site";

export function Wordmark() {
  return <span className="wordmark" aria-hidden="true">{siteName.toLowerCase()}.</span>;
}
