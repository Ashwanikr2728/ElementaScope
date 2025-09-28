"use client";

import { ArrowRight, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/all";
import Image from "next/image";
import metalHero from "@/public/metal-hero.png";
import { TextPlugin } from "gsap/TextPlugin";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";

gsap.registerPlugin(TextPlugin);

export default function Hero() {
  const { data: session } = authClient.useSession();
  const router = useRouter();
  const handleSignout = async () => {
    try {
      await authClient.signOut({
        fetchOptions: {
          onSuccess: () => {
            router.push("/");
          },
        },
      });
    } catch {}
  };

  useGSAP(() => {
    const titleSplit = SplitText.create("#hero-text1", { type: "chars" });
    const paraSplit = SplitText.create(".hero-para", { type: "lines" });
    const tl = gsap.timeline();
    const tl2 = gsap.timeline({ repeat: -1, repeatDelay: 0.3 });
    const heroTl = gsap.timeline();
    const word = ["CHOICE", "ACTION", "DECISION", "PURCHASE"];

    heroTl
      .from("#hero-img", {
        opacity: 0,
        yPercent: 100,
        duration: 1,
        ease: "expo.out",
      })
      .to("#hero-img", {
        rotate: 360,
        duration: 15,
        repeat: -1,
        ease: "linear",
        transformOrigin: "center center",
      });

    tl.from(titleSplit.chars, {
      yPercent: 100,
      opacity: 0,
      stagger: 0.02,
      ease: "power2.out",
    })
      .to(".hero-text2", {
        duration: 1,
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        ease: "circ.out",
      })
      .from(paraSplit.lines, {
        duration: 1,
        y: 20,
        opacity: 0,
        stagger: 0.3,
        ease: "power2.out",
      })
      .to("#dynamic-word", {
        opacity: 0.7,
        backgroundColor: "black",
        color: "white",
        ease: "power1.inOut",
      });
    word.forEach((word) => {
      tl2
        .to("#dynamic-word", {
          duration: 1,
          text: word,
          ease: "power1",
          delay: 1.5,
        })
        .to({}, { duration: 1 });
    });
  }, []);

  return (
    <>
      <div
        id="hero"
        className="flex items-center lg:gap-8 lg:px-5 mx-auto  bg-gradient-to-b from-green-400/70 via-white to-sky-200"
      >
        <div className="overflow-hidden">
          <Image
            id="hero-img"
            className="hidden lg:block md:block [transform-style:preserve-3d]"
            src={metalHero}
            alt="hero-img"
            height={600}
            width={600}
          />
        </div>
        <div className=" relative w-full overflow-hidden">
          <div className="relative z-10 container mx-auto px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
            <div className="mx-auto max-w-5xl">
              {/* Badge */}
              <div className="mx-auto mb-6 flex justify-center">
                <div className="border-border bg-background/80 inline-flex items-center rounded-full border px-3 py-1 text-sm backdrop-blur-sm">
                  <span className="bg-primary mr-2 rounded-full px-2 py-0.5 text-xs font-semibold text-white">
                    New
                  </span>
                  <span className="text-muted-foreground font-semibold">
                    Introducing AI- powered LCA Tool
                  </span>
                  <ChevronRight className="text-muted-foreground ml-1 h-4 w-4" />
                </div>
              </div>

              <div id="">
                <h1 className=" text-center text-2xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight lg:leading-snug">
                  <span
                    id="hero-text1"
                    className="inline-block text-center font-semibold break-words overflow-hidden"
                  >
                    <span className="relative inline-block">
                      <span className="relative z-10 px-2">Visualize</span>
                      <span
                        className="absolute inset-0 bg-amber-900/50 -rotate-2 rounded-lg transform -skew-y-1"
                        aria-hidden
                      ></span>
                    </span>{" "}
                    the Sustainability <span>Footprint</span> of Every{" "}
                    <span
                      style={{ minWidth: "8ch" }}
                      className="rounded-3xl px-1.5"
                      id="dynamic-word"
                    >
                      Choice
                    </span>
                  </span>
                  <span
                    className="hero-text2 mt-2 inline-block px-3 rounded-3xl bg-gradient-to-r from-emerald-500/70 to-yellow-400/70 text-black text-center "
                    style={{
                      clipPath: "polygon(50% 0, 50% 0, 50% 100%, 50% 100%)",
                    }}
                  >
                    with Proposed LCA tool
                  </span>
                </h1>

                {/* Description */}
                <p className="overflow-hidden block hero-para text-black mx-auto mt-6 max-w-2xl text-center text-sm lg:text-lg">
                  An AI-powered Life Cycle Assessment (LCA) tool designed to
                  help Engineers measure and minimize environmental impact
                  effortlessly. Insightful, data-driven, and easy to use.
                </p>
              </div>

              {/* CTA Buttons */}
              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                {session ? (
                  <>
                    <Button
                      size="lg"
                      className="group bg-primary text-primary-foreground hover:shadow-primary/30 relative overflow-hidden rounded-full px-6 shadow-lg transition-all duration-300"
                    >
                      <Link href="/elementaAI">
                        <span className="relative z-10 flex items-center ">
                          Get Started
                          <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </span>
                      </Link>
                      <span className="from-primary via-primary/90 to-primary/80 absolute inset-0 z-0 bg-gradient-to-r opacity-0 transition-opacity duration-300 group-hover:opacity-100"></span>
                    </Button>
                  </>
                ) : (
                  <>
                    <Button
                      size="lg"
                      className="group bg-primary text-primary-foreground hover:shadow-primary/30 relative overflow-hidden rounded-full px-6 shadow-lg transition-all duration-300"
                    >
                      <Link href="/login">
                        <span className="relative z-10 flex items-center ">
                          Login to Continue
                          <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </span>
                      </Link>
                      <span className="from-primary via-primary/90 to-primary/80 absolute inset-0 z-0 bg-gradient-to-r opacity-0 transition-opacity duration-300 group-hover:opacity-100"></span>
                    </Button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
