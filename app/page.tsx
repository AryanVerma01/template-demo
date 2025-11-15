import HeroImage from "@/components/HeroImage";
import HeroSection from "@/components/herosection";
import Modetoggle from "@/components/Modetoggle";
import SVG from "@/components/Modetoggle";
import Navbar from "@/components/navbar";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen font-manrope ">
        <Navbar/>
        <HeroSection/>
        <HeroImage/>
        <Modetoggle/>
    </div>
  );
}
