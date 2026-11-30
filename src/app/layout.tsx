import type { ReactNode } from "react";
import RootDocument from "@/app/_shared/RootDocument";

// One shared root layout, so switching between / and /en is a client-side navigation.
export default function RootLayout({ children }: { children: ReactNode }) {
  return <RootDocument lang="sl">{children}</RootDocument>;
}
