"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { FaBriefcase } from "react-icons/fa";
import type { IconType } from "react-icons"; // ✅ type import
import AnimatedTimeline from "./AnimatedTimeline";

type ExperienceItem = {
  title: string;
  company: string;
  location: string;
  period: string;
  description: string[];
  icon: IconType; // ✅ simpler & safe with react-icons
  iconBg: string;
};

const experiences: ExperienceItem[] = [
  {
    title: "Generative AI Engineer",
    company: "Pandita AI Inc",
    location: "California, United States",
    period: "Jul 2026 – Present",
    description: [
      "Contribute to development and evaluation of in-house AI models, focused on reasoning, structured generation, tool use, and domain-specific intelligence.",
      "Build end-to-end systems that translate natural language into mathematical diagrams, UML, enterprise architecture, and operational workflows.",
      "Develop agentic AI capabilities including multi-step planning, tool use, workflow orchestration, validation, and autonomous task execution.",
      "Co-authored Math-Vision Diagrams, a benchmark for evaluating mathematical diagram generation, accepted at ICANN 2026.",
    ],
    icon: FaBriefcase,
    iconBg: "#7c3aed",
  },
  {
    title: "Artificial Intelligence Research Intern",
    company: "Pandita AI Inc",
    location: "San Francisco Bay Area, United States",
    period: "Sep 2025 – May 2026",
    description: [
      "Developed a custom LLM (V-Series) for mathematical diagram generation; built a supervised fine-tuning pipeline over 100k+ multimodal samples, improving diagram correctness and consistency by 35–40% on internal benchmarks.",
      "Built an agentic data + model pipeline automating U-Math dataset curation, visual-subset extraction, and caption generation, cutting manual dataset prep time by 90%+.",
      "Contributed to R-Series research on constraint-aware diagram generation, designing differentiable geometric-consistency checks that reduced invalid or hallucinated outputs by ~25% in early experiments.",
    ],
    icon: FaBriefcase,
    iconBg: "#0ea5e9",
  },
  {
    title: "Graduate Research Assistant",
    company: "New York University",
    location: "New York, United States",
    period: "Sep 2025 – Apr 2026",
    description: [
      "Mentored by Irving Fang (PhD) on multimodal imitation learning for robotic manipulation; built a ROS-based pipeline fusing RGB-D, tactile, vibration, and IMU signals from tele-op demonstrations.",
      "Prototyped diffusion-based and Transformer (ACT, ALOHA, RVT-2) behavior-cloning policies; ran ablation studies quantifying sensor contributions to contact-rich manipulation.",
      "Extended the Co-VisiON benchmark to outdoor datasets (DIODE, UASOL, DIML) with occlusion-aware co-visibility graphs and a Dockerized PyTorch+PyG pipeline (DDP/mixed precision, W&B tracking).",
    ],
    icon: FaBriefcase,
    iconBg: "#0891b2",
  },
  {
    title: "Artificial Intelligence Researcher — Self-Drive (VIP)",
    company: "NYU Tandon School of Engineering",
    location: "New York, United States",
    period: "Jan 2025 – May 2026",
    description: [
      "Engineered a ROS Noetic-based autonomous navigation stack on TurtleBot3; fine-tuned YOLOv8 with 300+ annotated images.",
      "Implemented ViT-DINO + VLAD retrieval across ~10k frames for target re-ID; integrated A* on a waypoint graph.",
      "Achieved ~25% faster navigation with 100% collision-free runs; 1st place (Final, 10+ teams) and runner-up (Early Bird).",
    ],
    icon: FaBriefcase,
    iconBg: "#1d4ed8",
  },
  {
    title: "Machine Learning Engineer (Customer Experience)",
    company: "Cisco Systems Inc.",
    location: "Bengaluru, IN",
    period: "Aug 2022 – Aug 2024",
    description: [
      "Productionized an RCA + ticket clustering pipeline (ServiceNow) using Sentence-Transformers, HDBSCAN, and XGBoost; ~3.2k tickets/day; reduced L2 escalations by ~31% over a 90-day A/B.",
      "Built an LLM-powered network compliance assistant (GPT-4 with RAG & function calling): parsed CLI via pyATS (Genie), generated configs with Jinja2, validated with Batfish & OPA; ~30% fewer misconfigurations.",
      "Led a team of 4 interns; designed modular Airflow DAGs with MLflow tracking and quality gates; improved training reliability and observability.",
      "Developed predictive analytics for network telemetry (ARIMA/Prophet; DBSCAN/K-Means) with Kafka Streams + Spark ETL; stored in BigQuery & Elasticsearch.",
    ],
    icon: FaBriefcase,
    iconBg: "#4c1d95",
  },
  {
    title: "Technical Undergraduate Intern",
    company: "Cisco Systems Inc.",
    location: "Bengaluru, IN",
    period: "Feb 2022 – Jun 2022",
    description: [
      "Built a web-based Case Escalation Tracker (Python/JS/MongoDB) used to manage 5,000+ customer support cases.",
      "Earned Cisco DevNet Associate & CCNA; specialized in Software-Defined Access.",
    ],
    icon: FaBriefcase,
    iconBg: "#831843",
  },
  {
    title: "Machine Learning Intern",
    company: "Verzeo (in collaboration with IIT Kharagpur)",
    location: "Bhubaneswar, Odisha, IN",
    period: "Jul 2020 – Dec 2020",
    description: [
      "Engineered a loan-default prediction model achieving 89.5% accuracy to forecast target outcomes.",
      "Crafted interactive dashboards for 10+ departments, streamlining reporting and saving ~15 hours/week of manual data compilation.",
    ],
    icon: FaBriefcase,
    iconBg: "#0f766e",
  },
];

const Experience = () => {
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
          Work Experience
        </h2>

        <div className="max-w-6xl mx-auto">
          <AnimatedTimeline
            items={experiences.map((exp) => ({
              title: exp.title,
              company: exp.company,
              period: exp.period,
              location: exp.location,
              responsibilities: exp.description,
              icon: exp.icon,
            }))}
          />
        </div>
      </motion.div>
    </div>
  );
};

export default Experience;
