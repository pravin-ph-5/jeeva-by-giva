import { motion } from "framer-motion";

const sources = [
  "Instagram Sellers",
  "Amazon",
  "Local Stores",
  "Random D2C Brands"
];

export default function Problem() {
  return (
    <section
      id="problem"
      className="py-28 px-6 bg-[#0f0f0f]"
    >
      <div className="max-w-7xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-center text-4xl md:text-6xl font-bold">
            The Market Gap
          </h2>

          <p className="text-center text-zinc-400 mt-6 max-w-3xl mx-auto text-lg">
            Men buy jewelry every day, but there is no dominant,
            trusted digital-first brand that owns the category.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-16">

          {sources.map((source, index) => (
            <motion.div
              key={source}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              whileHover={{
                y: -8,
                borderColor: "#D4AF37"
              }}
              className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 text-center"
            >
              <h3 className="text-xl font-semibold">
                {source}
              </h3>
            </motion.div>
          ))}

        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <p className="text-zinc-500 uppercase tracking-[5px] mb-6">
            Opportunity
          </p>

          <h3 className="text-3xl md:text-5xl font-bold">
            SNITCH owns
            <span className="text-yellow-500">
              {" "}Men's Fashion
            </span>
          </h3>

          <h3 className="text-3xl md:text-5xl font-bold mt-4">
            JEEVA can own
            <span className="text-yellow-500">
              {" "}Men's Jewelry
            </span>
          </h3>
        </motion.div>

      </div>
    </section>
  );
}