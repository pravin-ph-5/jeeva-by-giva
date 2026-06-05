import { motion } from "framer-motion";
import {
  Users,
  Sparkles,
  TrendingUp,
} from "lucide-react";

const cards = [
  {
    icon: Users,
    title: "Gen-Z Adoption",
    description:
      "Jewelry is becoming a form of self-expression among young men, moving beyond traditional occasions."
  },
  {
    icon: Sparkles,
    title: "Creator Economy",
    description:
      "Influencers and creators are normalizing jewelry as part of everyday style."
  },
  {
    icon: TrendingUp,
    title: "Premium Self Expression",
    description:
      "Consumers increasingly spend on products that help communicate identity and status."
  }
];

export default function WhyNow() {
  return (
    <section className="py-24 px-6 bg-[#0f0f0f]">
      <div className="max-w-7xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-6xl font-bold text-center">
            Why Now?
          </h2>

          <p className="text-zinc-400 text-center mt-4 max-w-2xl mx-auto">
            Several market shifts make this the right time for a male-first
            jewelry brand.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">

          {cards.map((card, index) => {
            const Icon = card.icon;

            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                whileHover={{
                  y: -8,
                  borderColor: "#D4AF37"
                }}
                className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8"
              >
                <Icon
                  size={40}
                  className="text-yellow-500 mb-6"
                />

                <h3 className="text-2xl font-semibold mb-4">
                  {card.title}
                </h3>

                <p className="text-zinc-400">
                  {card.description}
                </p>
              </motion.div>
            );
          })}

        </div>
      </div>
    </section>
  );
}