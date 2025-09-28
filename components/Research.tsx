"use client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Image from "next/image";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

type Card = { title: string; description: string; image: string };

const cards: Card[] = [
  {
    title: "Life cycle assessment of opencast lignite mining",
    description:
      "The life cycle phase of fossil fuel extraction is sectionly considered in the life cycle assessment (LCA) when evaluating the energy production processes. It is then only one of many unit processes, which contribute to the blurring of mining-relevant results.",
    image: "/research_page/img1.jpg",
  },
  {
    title: "Application of life cycle assessment in the mining industry",
    description:
      "Background, aim, and scopeIn spite of the increasing application of life cycle assessment (LCA) for engineering evaluation of systems and products, the application of LCA in the mining industry is limited.",
    image: "/research_page/img2.jpg",
  },
  {
    title:
      "From Life Cycle Assessment (LCA) to Life Cycle Sustainability Assessment (LCSA)",
    description:
      "The family of LCA ISO Standards is used to evaluate not only environmental, economic, and social impacts of a product throughout its life cycle but also those that can be assigned to baskets of goods, companies, households, countries, and the planet.",
    image: "/research_page/img6.jpg",
  },
  {
    title:
      "Life-Cycle Assessment of the Environmental Impact Assessment of the Mining Industry in Mongolia",
    description:
      "This study evaluates the environmental impacts of the mining industry in Mongolia using Life-Cycle Assessment (LCA) methodology. It focuses on assessing carbon footprint, resource consumption, and ecological effects from extraction to processing stages, providing insights for sustainable mining practices.",
    image: "/research_page/img4.jpg",
  },
  {
    title: "Life Cycle Assessment a Coal Mining in East Kalimantan",
    description:
      "A Life Cycle Assessment study aimed at identifying the environmental impacts of a coal mining process has been carried out. The scope of the process includes land clearing to coal barging (cradle to gate).",
    image: "/research_page/img5.jpg",
  },
];

export default function Research() {
  useGSAP(() => {
    gsap.from(".headin", {
      opacity: 0,
      y: -30,
      duration: 0.7,
      scrollTrigger: {
        trigger: ".research",
        start: "top 50%",
        end: "top 50%",
        scrub: 2,
      },
    });

    const cardsEls = document.querySelectorAll(".tabs");
    cardsEls.forEach((card) => {
      gsap.from(card, {
        opacity: 0,
        y: 50,
        rotateY: 180,
        duration: 0.1,
        scrollTrigger: {
          trigger: card,
          start: "top 80%",
          end: "top 60%",
          scrub: 1,
        },
      });

      gsap.from(card.querySelectorAll(".cardContent > *"), {
        opacity: 0,
        y: 20,
        duration: 0.6,
        stagger: 0.1,
        scrollTrigger: {
          trigger: card,
          start: "top 80%",
          end: "top 60%",
          scrub: 2,
        },
      });
    });
  });

  return (
    <section id="resources" className="pt-20 pb-20 px-4 research bg-gradient-to-b from-white via-blue-200 to-white">
      <div className="text-center mb-10">
        <h1 className="headin overflow-hidden text-3xl sm:text-5xl md:text-6xl font-bold tracking-tighter whitespace-nowrap text-center">
          Explore <span>Research</span>{" "}
          <span className="bg-gradient-to-r from-sky-400 via-blue-500 to-green-400 bg-clip-text animate-gradient-x text-transparent">
            Reference
          </span>
        </h1>
      </div>
      <div className="cardContainer pt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {cards.map((card, idx) => (
          <Card
            key={idx}
            className="tabs overflow-hidden rounded-2xl bg-gradient-to-br from-white via-indigo-50 to-purple-50 text-gray-900 shadow-md hover:shadow-lg transition"
          >
            <CardHeader>
              <Image
                alt={card.title}
                src={card.image}
                width={400}
                height={200}
                className="rounded-t-2xl w-full object-cover"
              />
            </CardHeader>
            <CardContent className="cardContent p-4 flex flex-col flex-1">
              <CardTitle className="leading-snug">{card.title}</CardTitle>
              <p className="text-xs text-gray-600 mt-4">{card.description}</p>

              <div className="mt-auto pt-4 flex">
                <Button className="ml-auto relative overflow-hidden rounded-xl bg-gradient-to-r from-sky-400 via-blue-500 to-green-400 text-white font-semibold tracking-wide uppercase px-6 py-2 shadow-md transition-all duration-300 hover:scale-105 hover:-translate-y-0.3 hover:shadow-[0_0_20px_rgba(147,51,234,0.4)]">
                  <span className="relative z-10">Learn more</span>
                  <span className="absolute inset-0 bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 opacity-0 hover:opacity-20 transition duration-300"></span>
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
