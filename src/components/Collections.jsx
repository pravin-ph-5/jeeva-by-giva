import { motion } from "framer-motion";

const collections = [
  {
    title: "The Founder",
    image:
    //   "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
    stack: [
      "Minimal Chain",
      "Silver Ring",
      "Titan Bracelet",
    ],
  },
  {
    title: "The Athlete",
    image:
    //   "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1517836357463-d25dfeac3438",
    stack: [
      "Bold Chain",
      "Leather Bracelet",
      "Black Ring",
    ],
  },
  {
    title: "The Groom",
    image:
    //   "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d",
    stack: [
      "Luxury Chain",
      "Gold Ring",
      "Premium Bracelet",
    ],
  },
  {
    title: "The Minimalist",
    image:
    //   "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1504593811423-6dd665756598",
    stack: [
      "Slim Chain",
      "Minimal Ring",
      "Silver Bracelet",
    ],
  },
];

export default function Collections() {
  return (
    <section
      id="collections"
      className="py-28 bg-[#0f0f0f]"
    >
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-center text-4xl md:text-6xl font-bold">
          Creator Collections
        </h2>

        <p className="text-center text-zinc-400 mt-4">
          Shop the look, not the product.
        </p>

        <div className="grid md:grid-cols-2 gap-10 mt-16">

          {collections.map((collection) => (
            <motion.div
              key={collection.title}
              whileHover={{ y: -10 }}
              className="bg-zinc-900 rounded-3xl overflow-hidden border border-zinc-800"
            >
              <img
                src={collection.image}
                alt={collection.title}
                className="h-[420px] w-full object-cover"
              />

              <div className="p-8">

                <h3 className="text-3xl font-bold mb-6">
                  {collection.title}
                </h3>

                <div className="space-y-3">

                  {collection.stack.map((item) => (
                    <div
                      key={item}
                      className="bg-zinc-800 rounded-xl px-4 py-3"
                    >
                      {item}
                    </div>
                  ))}

                </div>

              </div>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}