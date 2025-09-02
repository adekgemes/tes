import { motion } from 'framer-motion';

const testimonials = [
  {
    name: 'James Carter',
    role: 'CEO at TechFlow Solutions',
    quote:
      'AI automation transformed our operations by eliminating repetitive tasks and improving efficiency. Scaling our workflow has never been easier!',
    avatar: '👨‍💼',
  },
  {
    name: 'Sophia Martinez',
    role: 'Operations Manager at NexaCorp',
    quote:
      'With AI, we cut manual work and improved accuracy. Our team now focuses on high-impact tasks while automation handles the rest!',
    avatar: '👩‍💼',
  },
  {
    name: 'David Reynolds',
    role: 'Head of Sales at GrowthPeak',
    quote:
      'AI-driven insights doubled our sales efficiency. We now engage leads at the right time with smarter, data-backed decisions!',
    avatar: '👨‍💻',
  },
  {
    name: 'Emily Wong',
    role: 'Customer Success Lead at SupportHive',
    quote:
      'Customer support is now seamless. Our response time improved drastically, and satisfaction levels are at an all-time high, thanks to xtract',
    avatar: '👩‍💻',
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-dark-900">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold mb-4 text-white">
            Why Businesses Love Our{' '}
            <span className="text-primary-500">AI Solutions</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Real businesses, real results with AI automation.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={i}
              className="p-6 bg-dark-800 border border-primary-500/20 rounded-xl hover:border-primary-500/50 hover:shadow-lg hover:shadow-primary-500/20 transition-all duration-300"
              whileHover={{ scale: 1.02, y: -5 }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="text-center mb-4">
                <div className="text-4xl mb-2">{testimonial.avatar}</div>
                <h4 className="font-semibold text-white">{testimonial.name}</h4>
                <p className="text-sm text-gray-400">{testimonial.role}</p>
              </div>
              <p className="text-gray-300 italic leading-relaxed">
                "{testimonial.quote}"
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
