import type { Metadata } from "next";
import { AcademicsView } from "@/features/academics/academics-view";

export const metadata: Metadata = {
  title: "Academics",
};

export default function AcademicsPage() {
  return <AcademicsView />;
}
