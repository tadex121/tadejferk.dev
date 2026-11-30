import HomePage from "@/components/HomePage";
import { buildMetadata } from "@/lib/site";

export const metadata = buildMetadata("sl");

export default function Page() {
  return <HomePage locale="sl" />;
}
