"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { FaBook } from "react-icons/fa";
import { BiLinkExternal } from "react-icons/bi";
import Link from "next/link";

type Publication = {
  title: string;
  authors: string;
  venue: string;
  status: "accepted" | "under-review";
  description: string;
  link: string;
  linkLabel: string;
};

const publications: Publication[] = [
  {
    title:
      "Math-Vision Diagrams: A Comprehensive Benchmark for Evaluating LLM Mathematical Diagram Generation Capabilities",
    authors:
      "Harish Kashyap, Kiran Byadarhaly, Sriram Chakaravarthy, Sanyukta Tuti, Aryan Mistry",
    venue: "Accepted at ICANN 2026",
    status: "accepted",
    description:
      "Introduces a benchmark of prompt–image pairs for evaluating LLMs on generating mathematically precise diagrams, spanning spatial reasoning, mathematical reasoning, and rendering.",
    link: "https://arxiv.org/abs/2608.08964",
    linkLabel: "arXiv:2608.08964",
  },
  {
    title:
      "Beyond Fixed Vocabularies: An Annotation-Free Benchmark and Metric for LLM-Proposed Per-Problem Verification of Math Diagrams",
    authors:
      "Shahrzad Esmat, Kiran Byadarhaly, Aryan Mistry, Sanyukta Tuti, Harish Kashyap",
    venue: "Under review, WACV 2027 (Evaluations and Datasets Track)",
    status: "under-review",
    description:
      "Introduces MathFigBench, an annotation-free benchmark of 217 geometry problems with machine-generated diagrams, and REACH, a metric that scores diagram-verification criteria on precision, discrimination, and vacuity separately.",
    link: "https://openreview.net/forum?id=dgsq67F6XO",
    linkLabel: "OpenReview",
  },
];

const Publications = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <div className="container-padding py-16 md:py-24">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 50 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
        transition={{ duration: 0.8 }}
        className="max-w-6xl mx-auto"
      >
        <h2 className="text-4xl font-bold mb-16 text-center text-gradient">
          Research Publications
        </h2>

        <div className="space-y-8">
          {publications.map((pub, index) => (
            <motion.div
              key={pub.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-lg rounded-2xl p-6 md:p-8 border border-white/10"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-purple-600 flex items-center justify-center text-white flex-shrink-0">
                  <FaBook className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start flex-wrap gap-2">
                    <h3 className="text-xl font-bold text-white">
                      {pub.title}
                    </h3>
                    <span
                      className={`text-xs px-3 py-1 rounded-full font-medium whitespace-nowrap ${
                        pub.status === "accepted"
                          ? "bg-emerald-900/50 text-emerald-300"
                          : "bg-amber-900/50 text-amber-300"
                      }`}
                    >
                      {pub.venue}
                    </span>
                  </div>
                  <p className="text-gray-400 mt-2 text-sm">{pub.authors}</p>
                  <p className="text-gray-300 mt-4">{pub.description}</p>

                  <Link
                    href={pub.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 mt-4 text-sm text-purple-300 hover:text-purple-200 transition-colors"
                  >
                    <BiLinkExternal className="text-lg" />
                    <span>{pub.linkLabel}</span>
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default Publications;
