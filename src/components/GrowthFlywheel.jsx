import { motion } from "framer-motion";

const steps = [
  "Creators",
  "Style Inspiration",
  "AI Stylist",
  "Purchase",
  "UGC"
];

export default function GrowthFlywheel() {
  return (
    <section className="py-24 px-6 bg-[#0f0f0f]">

      <div className="max-w-6xl mx-auto">

        <h2 className="text-center text-4xl md:text-6xl font-bold">
          Growth Flywheel
        </h2>

        <div className="flex flex-col md:flex-row items-center justify-center gap-6 mt-16">

          {steps.map((step, index) => (
            <motion.div
              key={step}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: index * 0.2 }}
              className="flex items-center"
            >
              <div className="w-44 h-44 rounded-full border border-yellow-500 flex items-center justify-center text-center p-4">
                {step}
              </div>

              {index < steps.length - 1 && (
                <span className="hidden md:block text-yellow-500 text-4xl px-4">
                  →
                </span>
              )}
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}