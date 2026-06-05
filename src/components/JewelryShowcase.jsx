import { motion } from "framer-motion";

const jewelryImages = [
  {
    image:
    //   "https://images.unsplash.com/photo-1617038220319-276d3cfab638?q=80&w=1200&auto=format&fit=crop",
    "https://www.daychainz.com/cdn/shop/articles/5mm-stainless-steel-cuban-chain-on-a-model-with-a-beige-shirt-at-an-angle_d39c04ac-caa7-4947-8cfe-13f8aa01b5eb_960x640.png?v=1755175449",
    title: "Chains",
  },
  {
    image:
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=1200&auto=format&fit=crop",
    title: "Rings",
  },
  {
    image:
      "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcRTUzG7DuVjTZCRqSbu63OQhlk9Z5bN8TW5zTMqUAlG0oXXJXfj7Xj-ZChYqwQ0uAgKlloPq8w2RoM015O_2EsztZj62D9S",
    title: "Bracelets",
  },
  {
    image:
      "https://glowory.com/cdn/shop/files/4_680e0921-5838-473b-b25d-8371ad15419a.jpg?v=1771654834&width=600",
    title: "Premium Silver",
  },
];

export default function JewelryShowcase() {
  return (
    <section className="py-28 bg-black overflow-hidden">

      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-center text-4xl md:text-6xl font-bold">
          What JEEVA Looks Like
        </h2>

        <p className="text-center text-zinc-400 mt-4 mb-16">
          Everyday jewelry for modern Indian men.
        </p>

        <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide">

          {jewelryImages.map((item) => (
            <motion.div
              key={item.title}
              whileHover={{
                y: -8,
                scale: 1.02,
              }}
              className="min-w-[320px] md:min-w-[420px] relative rounded-3xl overflow-hidden"
            >
              <img
                src={item.image}
                alt={item.title}
                className="h-[500px] w-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

              <div className="absolute bottom-6 left-6">
                <h3 className="text-3xl font-bold">
                  {item.title}
                </h3>
              </div>
            </motion.div>
          ))}

        </div>

      </div>

    </section>
  );
}