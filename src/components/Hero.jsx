import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1920&auto=format&fit=crop')",
        backgroundSize: "cover",
        backgroundPosition: "center"
      }}
    >
      <div className="absolute inset-0 bg-black/75" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="uppercase tracking-[6px] text-yellow-500 mb-6"
        >
          Product Concept for GIVA
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-8xl font-bold leading-tight"
        >
          Women Have GIVA.
          <br />
          <span className="text-yellow-500">
            Men Deserve JEEVA.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="max-w-3xl mx-auto mt-8 text-lg md:text-2xl text-zinc-300"
        >
          The SNITCH Of Jewelry <br/>
          A male-first jewelry brand designed for India's next
          generation of founders, creators, professionals and
          trendsetters.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="flex flex-col md:flex-row gap-4 justify-center mt-12"
        >
          <a
            href="#problem"
            className="bg-yellow-500 text-black px-8 py-4 rounded-full font-semibold hover:scale-105 transition"
          >
            Explore The Vision
          </a>

          <a
            href="#stylist"
            className="border border-white px-8 py-4 rounded-full hover:bg-white hover:text-black transition"
          >
            Try AI Stylist
          </a>
        </motion.div>

      </div>
    </section>
  );
}