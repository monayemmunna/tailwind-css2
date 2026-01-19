import Image from "next/image";
import Hero from "./components/Hero";

export default function Home() {
  return (
    <div className="h-screen flex bg-neutral-900 justify-center">
      <Hero />
    </div>
  );
}
