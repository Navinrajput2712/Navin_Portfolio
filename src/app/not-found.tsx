import type { Metadata } from "next";
import NotFoundTerminal from "@/components/notfound/NotFoundTerminal";
import { pages } from "@/data/pages";

export const metadata: Metadata = { title: pages.notFound.meta, robots: { index: false } };

export default function NotFound() {
  return <NotFoundTerminal />;
}
