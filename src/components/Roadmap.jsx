import { motion } from "framer-motion";

const roadmap = [
  "Launch JEEVA",
  "AI Stylist",
  "Virtual Try-On",
  "Creator Collections",
  "Community Commerce"
];

export default function Roadmap() {
  return (
    <section className="py-24 px-6">

      <div className="max-w-4xl mx-auto">

        <h2 className="text-center text-4xl md:text-6xl font-bold">
          Product Roadmap
        </h2>

        <div className="mt-16">

          {roadmap.map((step, index) => (
            <motion.div
              key={step}
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.2 }}
              className="flex gap-6 mb-10"
            >
              <div className="w-5 h-5 rounded-full bg-yellow-500 mt-2" />

              <div>
                <p className="text-yellow-500">
                  Phase {index + 1}
                </p>

                <h3 className="text-2xl font-semibold">
                  {step}
                </h3>
              </div>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}