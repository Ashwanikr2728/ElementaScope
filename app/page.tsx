"use client";
import CircularEco from "@/components/CE";
import Contact from "@/components/Contact";
import Faq from "@/components/Faq";
import Feature from "@/components/feature-sec";
import FooterSection from "@/components/footer";
import Hero from "@/components/hero-sec";
import HowItWorksSection from "@/components/How-It-Work_sec";
import Navbar from "@/components/Navbar";
import Research from "@/components/Research";
import Loader from "@/components/ui/Loader";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useEffect, useState } from "react";

export default function Home() {
  const [pageLoad, setPageLoad] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => setPageLoad(false), 0);
    return () => clearTimeout(timer);
  }, []);

  useGSAP(() => {
    const tl = gsap.timeline();
    tl.from("#nav", {
      duration: 1,
      y: -30,
      opacity: 0,
      ease: "expo.in",
    });
  });

  return (
    <>
      {pageLoad ? (
        <div className="flex items-center justify-center min-h-screen bg-gradient-to-b from-blue-100 via-purple-100 to-pink-100">
          <Loader />
        </div>
      ) : (
        <div className="min-h-screen w-full">
          <div id="nav">
            <Navbar />
          </div>
          <Hero />
          <Feature />
          <CircularEco />
          <HowItWorksSection />
          <Research />
          <Faq />
          <Contact />
          <FooterSection />
        </div>
      )}
    </>
  );
}
