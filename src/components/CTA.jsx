import { motion } from "framer-motion";

export default function CTA() {
  return (
    <section className="py-32 px-6 text-center">

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
      >
        <h2 className="text-5xl md:text-7xl font-bold">
          The SNITCH Of Jewelry
        </h2>

        <h2 className="text-5xl md:text-7xl font-bold text-yellow-500 mt-4">
          Starts Here.
        </h2>

        <p className="max-w-2xl mx-auto mt-8 text-zinc-400">
          A concept exploring how GIVA can
          build India's most loved men's jewelry brand.
        </p>

        <button className="mt-10 bg-yellow-500 text-black font-bold px-10 py-5 rounded-full hover:scale-105 transition">
          Let's Build JEEVA
        </button>
      </motion.div>

    </section>
  );
}