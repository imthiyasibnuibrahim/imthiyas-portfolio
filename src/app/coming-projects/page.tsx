import type { Metadata } from "next";
import Navigation from "@/components/Navigation";
import AgriBotShowcase from "@/components/AgriBotShowcase";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Coming Projects | Imthiyas — AgriBot AI Farming Assistant",
  description:
    "Explore upcoming projects in development, including AgriBot — an offline-first PWA combining a 4-agent AI agricultural advisory system with a 10 km geospatial machinery-sharing network.",
};

export default function ComingProjectsPage() {
  return (
    <main className="min-h-screen relative flex flex-col bg-background text-foreground">
      <Navigation />
      <AgriBotShowcase variant="full" />
      <Footer />
    </main>
  );
}
