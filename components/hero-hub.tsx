"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Icon } from "@/components/icons";

const nodes = [
  {
    className: "hub-node-core",
    icon: "users" as const,
    title: "IT Recruitment",
    status: "Core practice",
  },
  {
    className: "hub-node-services",
    icon: "code" as const,
    title: "IT Services",
    status: "Proposed",
  },
  {
    className: "hub-node-property",
    icon: "building" as const,
    title: "Real Estate & Interiors",
    status: "Planned",
  },
  {
    className: "hub-node-fintech",
    icon: "coins" as const,
    title: "FinTech Solutions",
    status: "Planned",
  },
];

export function HeroHub() {
  const reduceMotion = useReducedMotion();

  return (
    <div
      aria-label="Anvseta connects its core IT recruitment practice with planned technology, real estate and FinTech directions."
      className="hero-hub"
      role="img"
    >
      <svg aria-hidden="true" className="hub-connections" viewBox="0 0 640 500">
        <defs>
          <linearGradient id="hub-line" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#14B8A6" />
            <stop offset="1" stopColor="#4F46E5" />
          </linearGradient>
        </defs>
        {[
          "M320 250 C260 210 214 130 112 90",
          "M320 250 C380 210 426 130 528 90",
          "M320 250 C260 290 214 370 112 410",
          "M320 250 C380 290 426 370 528 410",
        ].map((path, index) => (
          <motion.path
            animate={reduceMotion ? undefined : { pathLength: 1, opacity: 0.9 }}
            d={path}
            initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
            key={path}
            stroke="url(#hub-line)"
            strokeDasharray="5 8"
            strokeLinecap="round"
            strokeWidth="2"
            transition={{
              duration: 1.15,
              delay: reduceMotion ? 0 : 0.22 + index * 0.13,
              ease: "easeOut",
            }}
          />
        ))}
        {[
          [112, 90],
          [528, 90],
          [112, 410],
          [528, 410],
        ].map(([cx, cy], index) => (
          <motion.circle
            animate={reduceMotion ? undefined : { scale: [1, 1.13, 1] }}
            className="hub-pulse"
            cx={cx}
            cy={cy}
            key={`${cx}-${cy}`}
            r="5"
            transition={{
              duration: 2.8,
              delay: index * 0.2,
              repeat: reduceMotion ? 0 : Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </svg>

      <div className="hub-center">
        <span className="hub-center-mark">
          <Icon className="size-6" name="bridge" />
        </span>
        <span className="hub-center-name">ANVSETA</span>
        <strong>One place.<br />Multiple options.</strong>
      </div>

      {nodes.map((node, index) => (
        <motion.div
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          className={`hub-node ${node.className}`}
          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
          key={node.title}
          transition={{ duration: 0.5, delay: reduceMotion ? 0 : 0.5 + index * 0.12 }}
        >
          <span className="hub-node-icon">
            <Icon className="size-5" name={node.icon} />
          </span>
          <span className="hub-node-copy">
            <strong>{node.title}</strong>
            <small>{node.status}</small>
          </span>
        </motion.div>
      ))}
    </div>
  );
}
