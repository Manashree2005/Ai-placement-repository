import { motion } from "framer-motion";

export default function StatCard({
  title,
  value,
  icon
}) {
  return (
    <motion.div
      whileHover={{
        scale: 1.05,
      }}
      transition={{
        duration: 0.2,
      }}
      className="
      bg-slate-900
      p-6
      rounded-2xl
      shadow-lg
      border
      border-slate-800
      hover:border-indigo-500
      hover:shadow-indigo-500/20
      transition-all
      "
    >
      <div className="flex justify-between items-center">

        <div>

          <p className="text-gray-400">
            {title}
          </p>

          <h1 className="text-3xl font-bold mt-2">
            {value}
          </h1>

        </div>

        <div className="text-3xl">
          {icon}
        </div>

      </div>
    </motion.div>
  );
}