import { motion } from "framer-motion";

const advantages = [
  "Brand Trust",
  "Manufacturing",
  "Supply Chain",
  "Customer Base"
];

export default function WhyGiva() {
  return (
    <section className="py-24 px-6 bg-[#0f0f0f]">

      <div className="max-w-6xl mx-auto">

        <h2 className="text-center text-4xl md:text-6xl font-bold">
          Why GIVA Can Win
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-16">

          {advantages.map((item) => (
            <motion.div
              key={item}
              whileHover={{ scale: 1.05 }}
              className="bg-zinc-900 p-8 rounded-3xl text-center"
            >
              {item}
            </motion.div>
          ))}

        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-center text-3xl md:text-5xl font-bold text-yellow-500 mt-20"
        >
          GIVA doesn't need a new company.
          <br />
          It needs a new category (JEEVA).
        </motion.p>

      </div>
    </section>
  );
}