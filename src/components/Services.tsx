import { motion } from 'framer-motion';

const services = [
  {
    title: 'Workflow Automation',
    description:
      'Automate repetitive tasks such as data entry, reporting, and approval chains saving time and cutting down errors.',
    icon: '⚡',
    features: ['Internal Task Bots', '100+ Automations'],
  },
  {
    title: 'AI Assistant',
    description:
      'From managing calendars to drafting emails and summarizing meetings, our AI assistants work around the clock.',
    icon: '🤖',
    features: ['Summaries', 'Scheduling', 'Many more'],
  },
  {
    title: 'Sales & Marketing',
    description:
      'AI tools for lead generation, personalized outreach, and automated content creation that scales your sales efforts.',
    icon: '📈',
    features: ['Leads', 'Content', 'Social post'],
  },
  {
    title: 'Custom Projects',
    description:
      "Whether you're starting from scratch or enhancing an existing system, we offer strategic consulting and develop custom AI projects.",
    icon: '🎯',
    features: ['Strategy', 'Custom AI', 'Consulting'],
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-dark-900">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold mb-4 text-white">
            Our <span className="text-primary-500">Services</span>
          </h2>
          <p className="text-gray-400 text-lg">
            AI Solutions That Take Your Business to the Next Level
          </p>
          <p className="text-gray-500 mt-2">
            We design, develop, and implement automation tools that help you
            work smarter, not harder
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((svc, i) => (
            <motion.div
              key={i}
              className="p-6 bg-dark-800 border border-primary-500/20 rounded-xl hover:border-primary-500/50 hover:shadow-lg hover:shadow-primary-500/20 transition-all duration-300 group"
              whileHover={{ scale: 1.05, y: -5 }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
            >
              <div className="text-4xl mb-4 group-hover:animate-bounce">
                {svc.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3 text-white group-hover:text-primary-500 transition-colors">
                {svc.title}
              </h3>
              <p className="text-gray-400 leading-relaxed mb-4">
                {svc.description}
              </p>
              <div className="space-y-1">
                {svc.features.map((feature, idx) => (
                  <div
                    key={idx}
                    className="text-sm text-primary-400 bg-primary-500/10 px-2 py-1 rounded inline-block mr-2"
                  >
                    {feature}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
