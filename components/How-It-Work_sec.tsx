"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/all";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function HowItWorksSection() {
  const process = [
    {
      id: 1,
      src: "/how_it_works/upload_type.jpg",
      alt: "Import your data",
      description:
        "Upload the required input as a file — ElementaScope allows you to seamlessly provide your data in the format you already have.",
      icon: "📂",
    },
    {
      id: 2,
      src: "/how_it_works/get_modal.png",
      alt: "Get full report in minutes",
      description:
        "Automatically generate end-to-end LCA models with AI — reuse processes across SKUs, intelligently fill data gaps using AI-powered proxy matching from secondary databases.",
      icon: "⚡",
    },
    {
      id: 3,
      src: "/how_it_works/data_rating.jpg",
      alt: "Instantly access data quality",
      description:
        "Instantly access a complete LCA Quality Report covering every stage of the product lifecycle — from raw material extraction to the end product — powered by impact-weighted normalization and scoring.",
      icon: "📊",
    },
    {
      id: 4,
      src: "/how_it_works/detailed_report.png",
      alt: "Discover results immediately",
      description:
        "Go from input to full environmental impact analysis in minutes. Spot initial hotspots and receive intelligent suggestions to improve model confidence and Data Quality Ratings (DQR).",
      icon: "🔍",
    },
    {
      id: 5,
      src: "/how_it_works/benchmarks.jpg",
      alt: "Access powerful insights",
      description:
        "Dive into your results anytime, with both academically rigorous impact breakdowns and business-friendly insights ready to drive decisions across your organization.",
      icon: "💡",
    },
    {
      id: 6,
      src: "/how_it_works/3rd_party_reviewer.png",
      alt: "Report and certify with ease",
      description:
        "Generate automated reports and grant scoped access to third-party reviewers. LiveCycle models are brutally transparent, turning the LCA review process from weeks into days.",
      icon: "✅",
    },
  ];

  useGSAP(() => {
    const tl1 = gsap.timeline();
    const para = SplitText.create(".pLines", { type: "lines" });

    tl1.from(".title", {
      opacity: 0,
      y: 20,
      scrollTrigger: {
        trigger: "#sec",
        start: "top 50%",
        end: "bottom 90%",
        scrub: 2,
      },
    });
    tl1.from(para.lines, {
      opacity: 0,
      y: 30,
      stagger: 0.5,
      scrollTrigger: {
        trigger: ".pLines",
        start: "top 50%",
        end: "bottom 70%",
        scrub: 2,
      },
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "#sec",
        start: "top top",
        end: () =>
          `+=${
            document.querySelector(".cards-wrapper")!.scrollWidth -
            window.innerWidth
          }px`,
        scrub: 3,
        pin: true,
      },
    });

    tl.to(".cards", {
      x: () =>
        `-${
          document.querySelector(".cards-wrapper")!.scrollWidth -
          window.innerWidth
        }px`,
      ease: "none",
    });
  });

  return (
    <section
      id="sec"
      className="pt-20 pb-16 px-4 overflow-x-hidden bg-gradient-to-br from-purple-50 via-pink-50 to-rose-100"
      style={{ minHeight: "100vh" }}
    >
      <div className="mt-[30px] flex flex-col text-center max-w-3xl mx-auto">
        <h1 className="title overflow-hidden text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight whitespace-nowrap">
          How{" "}
          <span className="bg-gradient-to-r from-sky-400 via-blue-500 to-green-400 bg-clip-text animate-gradient-x text-transparent">
            ElementaScope
          </span>{" "}
          Works
        </h1>
        <p className="pLines mt-6 block overflow-hidden text-gray-600 text-lg tracking-normal">
          Discover how our AI-powered LCA tool simplifies sustainability and
          brings clarity to every decision.
        </p>
      </div>

      <div
        className="cards-wrapper mt-16 w-max overflow-hidden"
        style={{ minHeight: "500px" }}
      >
        <div className="cards flex gap-12">
          {process.map((step) => (
            <div
              key={step.id}
              className="flex-shrink-0 space-x-3 flex flex-col md:flex-row p-6 md:p-10 bg-white rounded-2xl shadow w-[90vw] max-w-[800px]"
            >
              <div className="md:w-1/2 w-full overflow-hidden">
                <img
                  src={step.src}
                  alt={step.alt}
                  className="w-full md:w-[400px] h-auto md:h-[450px] rounded-4xl object-cover"
                />
              </div>
              <div className="relative md:w-1/2 w-full p-8 flex flex-col items-center rounded-tl-4xl rounded-bl-4xl bg-gradient-to-br from-blue-50 via-green-50 to-green-100">
                <div className="mt-20">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-5xl">{step.icon}</span>
                    <h3 className="text-2xl font-bold mb-4">{step.alt}</h3>
                  </div>
                  <div>
                    <p className="text-gray-600 leading-relaxed">
                      {step.description}
                    </p>
                    <button className="absolute bottom-10 right-10 self-start mt-auto px-6 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-green-400 text-white font-medium hover:scale-105 transition">
                      Learn More
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
