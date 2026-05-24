import { motion } from "framer-motion";
import type { ElementInfo } from "../types/weather";

type ElementBadgeProps = {
  element: ElementInfo;
};

export default function ElementBadge({ element }: ElementBadgeProps) {
  return (
    <motion.div
      key={element.type}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className={`rounded-2xl border p-4 shadow-lg backdrop-blur-xl ${element.badgeClassName}`}
    >
      <p className="text-xs uppercase tracking-[0.2em] opacity-80">元素状态</p>
      <h3 className="mt-1 text-xl font-semibold">{element.title}</h3>
      <p className="mt-2 text-sm leading-relaxed opacity-90">
        {element.description}
      </p>
    </motion.div>
  );
}
