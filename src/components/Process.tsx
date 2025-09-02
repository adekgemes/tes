import { motion } from 'framer-motion';

const steps = [
  {
    step: 'Step 1',
    title: 'Smart Analyzing',
    description:
      'We assess your needs and identify AI solutions to streamline workflows and improve efficiency.',
    icon: '🔍',
  },
  {
    step: 'Step 2',
    title: 'AI Development',
    description:
      'Our team builds intelligent automation systems tailored to your business processes.',
    icon: '⚙️',
  },
  {
    step: 'Step 3',
    title: 'Seamless Integration',
    description:
      'We smoothly integrate AI solutions into your existing infrastructure with minimal disruption.',
    icon: '🔗',
  },
  {
    step: 'Step 4',
    title: 'Continuous Optimization',
    description:
      'We refine performance, analyze insights, and enhance automation for long-term growth.',
    icon: '📊',
  },
];

export default function Process() {
  return (
    <section id="process" className="py-20 bg-dark-950">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold mb-4 text-white">
            Our Simple, Smart, and{' '}
            <span className="text-primary-500">Scalable Process</span>
          </h2>
          <p className="text-gray-400 text-lg">
            We design, develop, and implement automation tools that help you
            work smarter, not harder
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              className="relative p-8 bg-dark-800 border border-primary-500/20 rounded-xl hover:border-primary-500/50 transition-all duration-300"
              whileHover={{ scale: 1.02, y: -5 }}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
            >
              <div className="flex items-start space-x-4">
                <div className="text-4xl">{step.icon}</div>
                <div className="flex-1">
                  <div className="text-primary-500 font-semibold mb-2">
                    {step.step}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">
                    {step.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>

              {/* Connection line */}
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-primary-500/30" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
