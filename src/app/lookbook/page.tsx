import LiceriaLookbookApp from "@/components/editorial/LiceriaLookbookApp";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Liceria & Co. | Editorial Lookbook 2025",
  description: "High-fashion digital lookbook single-page application built with Next.js, React, Tailwind CSS, and Framer Motion.",
};

export default function LookbookPage() {
  return <LiceriaLookbookApp />;
}
