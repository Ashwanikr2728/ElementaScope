import {
  LucideIcon,
  Recycle,
  ShieldCheck,
  Globe,
  BarChart3,
  Wallet,
  TrendingUp,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/all";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

// Define the feature item type
type FeatureItem = {
  icon: LucideIcon;
  title: string;
  description: string;
  position?: "left" | "right";
  cornerStyle?: string;
};

// Create feature data arrays for left and right columns
const leftFeatures: FeatureItem[] = [
  {
    icon: Globe,
    title: "Environmental Insight",
    description:
      "Understand the complete environmental footprint of materials, processes, and products.",
    position: "left",
    cornerStyle: "sm:translate-x-4 sm:rounded-br-[2px]",
  },
  {
    icon: BarChart3,
    title: "Data-Driven Decisions",
    description:
      "Leverage AI-powered analytics to make smarter, sustainable choices.",
    position: "left",
    cornerStyle: "sm:-translate-x-4 sm:rounded-br-[2px]",
  },
  {
    icon: Wallet,
    title: "Cost Efficiency",
    description:
      "Identify waste and optimize resources to reduce overall costs.",
    position: "left",
    cornerStyle: "sm:translate-x-4 sm:rounded-tr-[2px]",
  },
];

const rightFeatures: FeatureItem[] = [
  {
    icon: ShieldCheck,
    title: "Compliance & Standards",
    description:
      "Easily align with global sustainability frameworks and regulations.",
    position: "right",
    cornerStyle: "sm:-translate-x-4 sm:rounded-bl-[2px]",
  },
  {
    icon: Recycle,
    title: "Sustainable Innovation",
    description:
      "Design eco-friendly products and processes from the ground up.",
    position: "right",
    cornerStyle: "sm:translate-x-4 sm:rounded-bl-[2px]",
  },
  {
    icon: TrendingUp,
    title: "Future-Proofing",
    description:
      "Predict long-term environmental impact and stay ahead of industry change.",
    position: "right",
    cornerStyle: "sm:-translate-x-4 sm:rounded-tl-[2px]",
  },
];

// Feature card component
const FeatureCard = ({ feature }: { feature: FeatureItem }) => {
  const Icon = feature.icon;

  return (
    <div>
      <div
        className={cn(
          "relative rounded-2xl px-5 pt-4 pb-4 text-sm",
          "bg-gradient-to-br from-yellow-200/80 to-green-400/80",
          "border border-green-400/40 shadow-lg shadow-green-200/50",
          "hover:scale-[1.02] hover:shadow-xl transition-all duration-300",
          feature.cornerStyle
        )}
      >
        <div className="text-primary mb-3 text-[2rem]">
          <Icon />
        </div>
        <h2 className="text-black mb-2.5 text-2xl">{feature.title}</h2>
        <p className="text-muted-foreground text-base text-pretty">
          {feature.description}
        </p>
        {/* Decorative elements */}
        <span className="from-primary/0 via-primary to-primary/0 absolute -bottom-px left-1/2 h-px w-1/2 -translate-x-1/2 bg-gradient-to-r opacity-60"></span>
        <span className="absolute inset-0 bg-[radial-gradient(30%_5%_at_50%_100%,hsl(var(--primary)/0.15)_0%,transparent_100%)] opacity-60"></span>
      </div>
    </div>
  );
};

export default function Feature() {
  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);

    ScrollTrigger.matchMedia({
      // 📱 Mobile
      "(max-width: 768px)": function () {
        gsap.from("#left-col > div", {
          opacity: 0,
          y: -50,
          duration: 1,
          stagger: 0.3,
          ease: "power2.out",
          scrollTrigger: {
            trigger: "#left-col",
            start: "top 80%",
            toggleActions: "play none none none",
          },
        });

        gsap.from("#right-col > div", {
          opacity: 0,
          y: -50,
          duration: 1,
          stagger: 0.3,
          ease: "power2.out",
          scrollTrigger: {
            trigger: "#right-col",
            start: "top 80%",
            toggleActions: "play none none none",
            scrub: 2,
          },
        });
      },

      // Desktop
      "(min-width: 769px)": function () {
        const tl = gsap.timeline();
        const paraSplits = SplitText.create("#para-liness", { type: "lines" });

        tl.from("#left-col > div", {
          opacity: 0,
          xPercent: 300,
          stagger: 0.2,
          duration: 1.5,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "#left-col",
            start: "top 80%",
            end: "bottom 90%",
            toggleActions: "play none none none",
            scrub: 2,
          },
        })
          .from("#right-col > div", {
            opacity: 0,
            xPercent: -300,
            stagger: 0.2,
            duration: 1.5,
            ease: "power3.out",
            scrollTrigger: {
              trigger: "#left-col",
              start: "top 80%",
              end: "bottom 90%",
              toggleActions: "play none none none",
              scrub: 2,
            },
          })
          .from(".featureTitle", {
            opacity: 0,
            y: 20,
            scrollTrigger: {
              trigger: ".featureTitle",
              start: "top 90%",
              end: "bottom 50%",
              scrub: 3,
            },
          })
          .to("#keys", {
            clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
            scrollTrigger: {
              trigger: "#keys",
              start: "top 90%",
              end: "bottom 50%",
              scrub: 3,
            },
          });
        gsap.from(paraSplits.lines, {
          opacity: 0,
          y: 30,
          stagger: 0.5,
          ease: "power2.out",
          scrollTrigger: {
            trigger: "#para-liness",
            start: "top 95%",
            end: "bottom 70%",
            scrub: 2,
          },
        });
      },
    });
  });

  return (
    <>
      <section
        className=" pt-40 pb-8  bg-gradient-to-t from-green-400/10 via-white to-sky-200"
        id="features"
      >
        <div className="mx-6 max-w-[1120px] pt-2 pb-16 max-[300px]:mx-4 min-[1150px]:mx-auto">
          <div className=" flex justify-center">
            <h2
              id="keys"
              className="bg-gradient-to-r from-blue-500 to-green-400 
             rounded-full text-white sm:mb-2.5 mb-2 w-max 
             lg:text-4xl text-3xl md:text-[2rem] px-6 py-2"
              style={{
                clipPath: "polygon(50% 0, 50% 0, 50% 100%, 50% 100%)",
              }}
            >
              Key Benefits of LCA
            </h2>
          </div>
          <div className="flex flex-col-reverse mt-10 gap-6 md:grid md:grid-cols-3">
            {/* Left column */}
            <div id="left-col" className="flex flex-col gap-6 overflow-hidden">
              {leftFeatures.map((feature, index) => (
                <FeatureCard key={`left-feature-${index}`} feature={feature} />
              ))}
            </div>

            {/* Center column */}
            <div className="order-[1] mb-6 self-center sm:order-[0] md:mb-0">
              <div className=" featureTitle bg-secondary text-foreground ring-border relative mx-auto mb-4.5 w-fit rounded-full rounded-bl-[2px] px-4 py-2 text-sm ring">
                <span className="overflow-hidden relative z-1 flex items-center gap-2">
                  Features
                </span>
                <span className="from-primary/0 via-primary to-primary/0 absolute -bottom-px left-1/2 h-px w-2/5 -translate-x-1/2 bg-gradient-to-r"></span>
                <span className="absolute inset-0 bg-[radial-gradient(30%_40%_at_50%_100%,hsl(var(--primary)/0.25)_0%,transparent_100%)]"></span>
              </div>

              <p
                id="para-liness"
                className="overflow-hidden block text-muted-foreground mx-auto max-w-[18rem] text-center text-pretty"
              >
                Sustainability becomes simple when everything is in one tool
              </p>
            </div>

            {/* Right column */}
            <div id="right-col" className="flex flex-col overflow-hidden gap-6">
              {rightFeatures.map((feature, index) => (
                <FeatureCard key={`right-feature-${index}`} feature={feature} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
