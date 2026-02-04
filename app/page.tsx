import Image from "next/image";
import Navbar from "@/app/components/navbar";
import Hero from "@/app/components/Hero";

//yes
export default function Home() {
  return (
      <div className={"max-w-7xl mx-auto px-6 justify-center"}>
            <Navbar />
            <Hero/>
      </div>
  );
}
