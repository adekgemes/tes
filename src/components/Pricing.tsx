import { motion } from 'framer-motion';

const plans = [
  {
    name: 'Starter',
    price: '€37',
    period: '/month',
    description: 'Perfect for small businesses starting with AI automation.',
    features: [
      'Basic workflow automation',
      'AI-powered personal assistant',
      'Standard analytics & reporting',
      'Email & chat support',
      'Up to 3 AI integrations',
    ],
    popular: false,
    buttonText: 'Choose this plan',
  },
  {
    name: 'Professional',
    price: '€75',
    period: '/month',
    description:
      'Perfect for growing businesses with advanced automation needs.',
    features: [
      'Advanced workflow automation',
      'AI-driven sales & marketing tools',
      'Enhanced data analytics & insights',
      'Priority customer support',
      'Up to 10 AI integrations',
    ],
    popular: true,
    buttonText: 'Choose this plan',
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    description: 'Perfect for large organizations with complex requirements.',
    features: [
      'Fully customizable AI automation',
      'Dedicated AI business consultant',
      'Enterprise-grade compliance',
      '24/7 VIP support',
      'Unlimited AI integrations',
    ],
    popular: false,
    buttonText: 'Schedule a call',
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-20 bg-dark-950">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold mb-4 text-white">
            The Best AI Automation, at the{' '}
            <span className="text-primary-500">Right Price</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Choose a plan that fits your business needs and start automating
            with AI
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              className={`relative p-8 rounded-xl border transition-all duration-300 ${
                plan.popular
                  ? 'border-primary-500 bg-dark-800 shadow-lg shadow-primary-500/20'
                  : 'border-primary-500/20 bg-dark-800 hover:border-primary-500/50'
              }`}
              whileHover={{ scale: 1.02, y: -5 }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-primary-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-white mb-2">
                  {plan.name}
                </h3>
                <div className="mb-4">
                  <span className="text-4xl font-bold text-primary-500">
                    {plan.price}
                  </span>
                  <span className="text-gray-400">{plan.period}</span>
                </div>
                <p className="text-gray-400">{plan.description}</p>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-gray-300">
                    <span className="text-primary-500 mr-3">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-3 rounded-full font-semibold transition-all duration-300 ${
                  plan.popular
                    ? 'bg-primary-500 text-white hover:bg-primary-600 shadow-lg shadow-primary-500/50'
                    : 'border-2 border-primary-500 text-primary-500 hover:bg-primary-500 hover:text-white'
                }`}
              >
                {plan.buttonText}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
