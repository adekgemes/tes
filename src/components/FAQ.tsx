import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const faqs = [
  {
    question: 'How can AI automation help my business?',
    answer:
      'AI automation can streamline repetitive tasks, reduce errors, improve efficiency, and free up your team to focus on strategic work. It can handle everything from data entry to customer support, sales processes, and analytics.',
  },
  {
    question: 'Is AI automation difficult to integrate?',
    answer:
      'Not at all! Our team handles the entire integration process. We work with your existing systems and ensure minimal disruption to your operations while implementing powerful automation solutions.',
  },
  {
    question: 'What industries can benefit from AI automation?',
    answer:
      'Virtually every industry can benefit - from healthcare and finance to retail, manufacturing, and professional services. AI automation is adaptable to any business process that involves repetitive tasks or data processing.',
  },
  {
    question: 'Do I need technical knowledge to use AI automation?',
    answer:
      'No technical knowledge required! We design user-friendly solutions and provide comprehensive training. Our AI systems are built to be intuitive and easy to use for everyone on your team.',
  },
  {
    question: 'What kind of support do you offer?',
    answer:
      "We provide 24/7 support, regular system optimization, training for your team, and ongoing consultation to ensure you're getting maximum value from your AI automation investment.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-20 bg-dark-950">
      <div className="max-w-4xl mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold mb-4 text-white">
            We've Got the{' '}
            <span className="text-primary-500">Answers You're Looking For</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Quick answers to your AI automation questions.
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              className="border border-primary-500/20 rounded-xl bg-dark-800 overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <button
                className="w-full p-6 text-left flex justify-between items-center hover:bg-dark-700 transition-colors"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              >
                <h3 className="text-lg font-semibold text-white pr-4">
                  {faq.question}
                </h3>
                <span
                  className={`text-primary-500 text-2xl transition-transform ${
                    openIndex === i ? 'rotate-45' : ''
                  }`}
                >
                  +
                </span>
              </button>

              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-6 text-gray-400 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
