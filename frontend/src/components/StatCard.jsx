import { motion } from "framer-motion";

function StatCard({ title, value, subtitle }) {
  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ type: "spring", stiffness: 320, damping: 24 }}
      className="glass-card p-6 rounded-[26px]"
    >
      <p className="editorial-kicker">{title}</p>
      <p className="text-3xl font-semibold text-[#2b2026] dark:text-[#f5ede8] mt-2 tracking-tight">
        {value}
      </p>
      {subtitle && (
        <p className="text-[11px] font-editorial italic text-[#7c5265] dark:text-[#e6b39d] mt-1">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

export default StatCard;
