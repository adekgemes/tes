import { motion } from 'framer-motion';

const benefits = [
  {
    title: 'Increased Productivity',
    description:
      'Gain actionable insights with AI-driven analytics to improve decision-making and strategy.',
    icon: '📈',
  },
  {
    title: 'Better Customer Experience',
    description:
      'Personalized AI interactions improve response times, customer engagement, and overall satisfaction.',
    icon: '😊',
  },
  {
    title: '24/7 Availability',
    description:
      'AI-powered systems operate around the clock, ensuring seamless support and execution without downtime.',
    icon: '🌙',
  },
  {
    title: 'Cost Reduction',
    description:
      'AI automation minimizes manual work, cuts operational costs, and optimizes resource allocation for better profitability.',
    icon: '💰',
  },
  {
    title: 'Data-Driven Insights',
    description:
      'Leverage AI to analyze vast data sets, identify trends, and make smarter, faster, and more accurate business decisions.',
    icon: '📊',
  },
  {
    title: 'Scalability & Growth',
    description:
      'AI adapts to your business needs, allowing you to scale efficiently without increasing workload or costs.',
    icon: '🚀',
  },
];

export default function Benefits() {
  return (
    <section id="benefits" className="py-20 bg-dark-900">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold mb-4 text-white">
            The Key Benefits of{' '}
            <span className="text-primary-500">
              AI for Your Business Growth
            </span>
          </h2>
          <p className="text-gray-400 text-lg">
            Discover how AI automation enhances efficiency, reduces costs, and
            drives business growth with smarter, faster processes.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, i) => (
            <motion.div
              key={i}
              className="p-6 bg-dark-800 border border-primary-500/20 rounded-xl hover:border-primary-500/50 hover:shadow-lg hover:shadow-primary-500/20 transition-all duration-300 group text-center"
              whileHover={{ scale: 1.05 }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="text-5xl mb-4 group-hover:animate-bounce">
                {benefit.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3 text-white group-hover:text-primary-500 transition-colors">
                {benefit.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
