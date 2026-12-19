import type { Metadata } from "next";
import { InternshipsView } from "@/features/internships/internships-view";

export const metadata: Metadata = {
  title: "Internships",
};

export default function InternshipsPage() {
  return <InternshipsView />;
}
