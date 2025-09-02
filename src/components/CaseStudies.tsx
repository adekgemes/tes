import { motion } from 'framer-motion';

const cases = [
  {
    title: 'AI‑driven forecasting cut inventory waste by 40 % for TrailForge',
    impact: [
      '40 % less inventory waste',
      '35 % faster production',
      '20 % more accurate forecasting',
      '25 % faster fulfillment',
    ],
    img: '/assets/trailforge.jpg',
  },
  {
    title:
      'AI‑powered workflows reduced error rate by 80 % in daily operations',
    impact: [
      '80 % error reduction',
      '90 % data‑log accuracy',
      '30 % faster delivery',
      '60+ hours saved',
    ],
    img: '/assets/medixchain.jpg',
  },
  {
    title: 'Automating 50 % of operations saved 20 % in costs within 2 months',
    impact: [
      '50 % operations automated',
      '20 % cost reduction',
      '70+ hours saved per month',
      '2× faster client onboarding',
    ],
    img: '/assets/finsolve.jpg',
  },
];

export default function CaseStudies() {
  return (
    <section id="cases" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">Case Studies</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {cases.map((c, i) => (
            <motion.div
              key={i}
              className="border rounded-lg overflow-hidden hover:shadow-xl transition"
              whileHover={{ scale: 1.02 }}
            >
              <img
                src={c.img}
                alt={c.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="font-semibold mb-2">{c.title}</h3>
                <ul className="list-disc list-inside text-gray-600">
                  {c.impact.map((itm, idx) => (
                    <li key={idx}>{itm}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
