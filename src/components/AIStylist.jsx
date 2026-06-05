import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export default function AIStylist() {
  const [style, setStyle] = useState("");
  const [result, setResult] = useState(null);

  const generateRecommendation = () => {
    const recommendations = {
      Minimal: {
        collection: "The Builder Collection",
        items: [
          "Slim Cuban Chain",
          "Minimal Silver Ring",
          "Titan Bracelet"
        ]
      },
      Bold: {
        collection: "The Creator Collection",
        items: [
          "Statement Chain",
          "Black Onyx Ring",
          "Premium Bracelet"
        ]
      },
      Luxury: {
        collection: "The Executive Collection",
        items: [
          "Gold Vermeil Chain",
          "Signature Ring",
          "Luxury Bracelet"
        ]
      }
    };

    setResult(
      recommendations[style] ||
      recommendations["Minimal"]
    );
  };

  return (
    <section
      id="stylist"
      className="py-24 px-6 bg-black"
    >
      <div className="max-w-5xl mx-auto">

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
        >
          <h2 className="text-center text-4xl md:text-6xl font-bold">
            AI Stylist
          </h2>

          <p className="text-center text-zinc-400 mt-4">
            Personalized jewelry recommendations
            based on your style.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="bg-zinc-900 rounded-3xl p-8 mt-12"
        >
          <label className="block mb-4 text-zinc-300">
            Select Your Style
          </label>

          <select
            className="w-full bg-zinc-800 p-4 rounded-xl"
            onChange={(e) => setStyle(e.target.value)}
          >
            <option>Select Style</option>
            <option>Minimal</option>
            <option>Bold</option>
            <option>Luxury</option>
          </select>

          <button
            onClick={generateRecommendation}
            className="mt-6 bg-yellow-500 text-black font-semibold px-8 py-4 rounded-xl hover:scale-105 transition"
          >
            Generate Collection
          </button>

          {result && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-8 bg-black rounded-2xl p-6 border border-yellow-500"
            >
              <div className="flex items-center gap-3">
                <Sparkles className="text-yellow-500" />

                <h3 className="text-2xl font-bold">
                  {result.collection}
                </h3>
              </div>

              <ul className="mt-6 space-y-3">
                {result.items.map((item) => (
                  <li key={item}>
                    • {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </motion.div>

      </div>
    </section>
  );
}