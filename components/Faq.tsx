"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";
gsap.registerPlugin(ScrollTrigger);

interface FAQItemProps {
  question: string;
  answer: string;
  index: number;
}

function FAQItem({ question, answer, index }: FAQItemProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.3,
        delay: index * 0.15,
        ease: "easeOut",
      }}
      className={cn(
        "group border-x-black border-y-emerald-700 rounded-lg border-[1px]",
        "transition-all duration-200 ease-in-out",
        isOpen ? "bg-card/30 shadow-sm" : "hover:bg-card/50"
      )}
    >
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between gap-4 px-6 py-4"
      >
        <h3
          className={cn(
            "text-left text-base font-medium transition-colors duration-200",
            "text-foreground/80",
            isOpen && "text-foreground"
          )}
        >
          {question}
        </h3>
        <motion.div
          animate={{
            rotate: isOpen ? 180 : 0,
            scale: isOpen ? 1.1 : 1,
          }}
          transition={{
            duration: 0.3,
            ease: "easeInOut",
          }}
          className={cn(
            "shrink-0 rounded-full p-0.5",
            "transition-colors duration-200",
            isOpen ? "text-primary" : "text-muted-foreground"
          )}
        >
          <ChevronDown className="h-4 w-4" />
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{
              height: "auto",
              opacity: 1,
              transition: {
                height: {
                  duration: 0.4,
                  ease: [0.04, 0.62, 0.23, 0.98],
                },
                opacity: {
                  duration: 0.25,
                  delay: 0.1,
                },
              },
            }}
            exit={{
              height: 0,
              opacity: 0,
              transition: {
                height: {
                  duration: 0.3,
                  ease: "easeInOut",
                },
                opacity: {
                  duration: 0.25,
                },
              },
            }}
          >
            <div className="border-border/40 border-t px-6 pt-2 pb-4">
              <motion.p
                initial={{ y: -8, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -8, opacity: 0 }}
                transition={{
                  duration: 0.3,
                  ease: "easeOut",
                }}
                className="text-muted-foreground text-sm leading-relaxed"
              >
                {answer}
              </motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function Faq() {
  const faqs: Omit<FAQItemProps, "index">[] = [
    {
      question: "What is Life Cycle Assessment (LCA)?",
      answer:
        "LCA is a methodology to evaluate the environmental, economic, and social impacts of a product or process throughout its entire life cycle—from raw material extraction to disposal.",
    },
    {
      question: "Why is LCA important in the mining industry?",
      answer:
        "Mining processes have significant environmental impacts. LCA helps identify these impacts, optimize resource use, reduce emissions, and promote sustainable practices.",
    },
    {
      question: "What data is needed for an LCA study?",
      answer:
        "Yes, all MVPBlocks components are designed to work seamlessly with both light and dark modes. They automatically adapt to your site's theme settings, providing a consistent user experience regardless of the user's preference.",
    },
    {
      question: "Is it suitable for beginners?",
      answer:
        "Absolutely! The AI simplifies complex LCA calculations, making it accessible for engineers, researchers, and students without deep LCA expertise.",
    },
    {
      question: "Can this tool handle complex multi-step processes?",
      answer:
        "Yes! The AI can analyze multiple stages simultaneously—from raw material extraction to disposal—highlighting critical environmental hotspots.",
    },
  ];

  useGSAP(() => {
    const tl = gsap.timeline();
    tl.from(".head > *", {
      opacity: 0,
      y: 30,
      duration: 1,
      stagger: 0.1,
      scrollTrigger: {
        trigger: ".head",
        start: "top 80%",
        end: "bottom 20%",
        scrub: 1,
      },
    });
    gsap.from(".ques", {
      opacity: 0,
      yPercent: 100,
      duration: 0.8,
      scrollTrigger: {
        trigger: ".head",
        start: "top 15%",
        end: "bottom 40%",
        toggleActions: "play none none none",
        scrub: 2,
      },
    });
  });

  return (
    <section className="bg-gradient-to-b min-h-screen from-white via-blue-200 to-white pt-20 relative w-full overflow-hidden py-16">
      {/* Decorative elements */}
      <div className="bg-primary/5 absolute top-20 -left-20 h-64 w-64 rounded-full blur-3xl" />
      <div className="bg-primary/5 absolute -right-20 bottom-20 h-64 w-64 rounded-full blur-3xl" />

      <div className="relative container mx-auto max-w-6xl px-4">
        <div className="head overflow-hidden mx-auto mb-12 max-w-2xl text-center">
          <Badge
            variant="outline"
            className="border-primary mb-4 px-3 py-1 text-xs font-medium tracking-wider uppercase"
          >
            FAQs
          </Badge>

          <h2 className="from-primary mb-3 bg-gradient-to-r to-rose-400 bg-clip-text text-4xl font-bold tracking-wide text-transparent">
            Frequently Asked
            <span className="bg-gradient-to-r from-sky-400 via-blue-500 to-green-400 bg-clip-text animate-gradient-x text-transparent">
              Questions
            </span>
          </h2>
          <p className="text-muted-foreground text-sm">
            Everything you need to know about LCA Tool
          </p>
        </div>

        <div className="ques mx-auto max-w-4xl space-y-2">
          {faqs.map((faq, index) => (
            <FAQItem key={index} {...faq} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
