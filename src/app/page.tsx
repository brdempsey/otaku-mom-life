import Image from "next/image";
import HeroSection from "./components/hero-section";

export default function Home() {
  return (
    <main className="flex flex-col row-start-2 bg-[] items-start sm:items-start">
    <HeroSection />
  </main>
  );
}

