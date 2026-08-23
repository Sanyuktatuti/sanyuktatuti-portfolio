"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { personalInfo } from "@/constants";

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  const currentFocus = [
    "Agentic AI systems & LLM tool use",
    "LLM fine-tuning (LoRA/QLoRA), RAG & evaluation",
    "Robotics: SLAM & visual navigation",
    "Multimodal imitation learning for robotic manipulation",
  ];

  return (
    <div className="container-padding py-16 md:py-24">
      <motion.div
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        className="max-w-6xl mx-auto"
      >
        <motion.h2
          variants={itemVariants}
          className="text-4xl font-bold mb-8 text-center text-gradient"
        >
          About Me
        </motion.h2>

        <motion.div
          variants={itemVariants}
          className="bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-lg rounded-2xl p-6 md:p-8 border border-white/10 max-w-6xl mx-auto"
        >
          <div className="space-y-6 text-gray-300">
            <p className="text-lg">
              I'm Sanyukta Tuti, a Generative AI Engineer at Pandita AI and
              M.S. Computer Science candidate at NYU Tandon. I build in-house
              LLMs and agentic systems that turn language into structured,
              verifiable outputs — mathematical diagrams, UML, enterprise
              architecture, and operational workflows.
            </p>

            <p className="text-lg">
              My work spans LLM fine-tuning, RAG, agentic orchestration, and
              evaluation, alongside research in robotics (SLAM and visual
              navigation) and multimodal imitation learning through NYU's
              Vertically Integrated Projects program. I enjoy building
              pipelines that aren't just academically sound, but also robust,
              scalable, and impactful in real-world settings.
            </p>

            <p className="text-lg">
              Previously at Cisco, I built production ML systems for network
              forecasting, incident intelligence, and compliance automation —
              including an RCA and ticket-clustering pipeline that cut Level 2
              escalations by ~31%, and an LLM-powered compliance assistant
              that reduced misconfigurations by ~30% across pilot deployments.
            </p>

            <p className="text-lg">
              My research on LLM mathematical diagram generation has been
              accepted at ICANN 2026 and is currently under review at WACV
              2027. My broader goal is to bridge cutting-edge AI research with
              scalable, production-ready systems that solve real business and
              societal challenges.
            </p>

            <div className="mt-8">
              <h3 className="text-xl font-semibold mb-4">Current Focus</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {currentFocus.map((focus, index) => (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    className="flex items-center space-x-2"
                  >
                    <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                    <span>{focus}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default About;
