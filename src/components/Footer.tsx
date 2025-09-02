import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <footer
      id="footer"
      className="bg-dark-950 border-t border-primary-500/20 py-16"
    >
      <div className="max-w-6xl mx-auto px-4">
        {/* CTA Section */}
        <motion.div
          className="text-center mb-16 p-12 bg-gradient-to-r from-primary-500/10 to-primary-600/10 rounded-2xl border border-primary-500/20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold mb-4 text-white">
            Let AI do the Work so you can{' '}
            <span className="text-primary-500">Scale Faster</span>
          </h2>
          <p className="text-gray-400 text-lg mb-8">
            Book a Call Today and Start Automating
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="px-8 py-4 bg-primary-500 text-white rounded-full hover:bg-primary-600 transition-all duration-300 font-semibold shadow-lg shadow-primary-500/50">
              Book a free call
            </button>
            <button className="px-8 py-4 border-2 border-primary-500 text-primary-500 rounded-full hover:bg-primary-500 hover:text-white transition-all duration-300 font-semibold">
              Use For Free
            </button>
          </div>
        </motion.div>

        {/* Footer Links */}
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="text-2xl font-bold text-primary-500 mb-4 animate-glow">
              XTRACT
            </div>
            <p className="text-gray-400 mb-4">
              Xtract -- Automate Smarter, Optimize Faster, and Grow Stronger.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="text-gray-400 hover:text-primary-500 transition"
              >
                📧
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-primary-500 transition"
              >
                📱
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-primary-500 transition"
              >
                💼
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-primary-500 transition"
              >
                🐦
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a
                  href="#services"
                  className="hover:text-primary-500 transition"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="#process"
                  className="hover:text-primary-500 transition"
                >
                  Process
                </a>
              </li>
              <li>
                <a
                  href="#benefits"
                  className="hover:text-primary-500 transition"
                >
                  Benefits
                </a>
              </li>
              <li>
                <a
                  href="#pricing"
                  className="hover:text-primary-500 transition"
                >
                  Pricing
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Pages</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="#" className="hover:text-primary-500 transition">
                  Home
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-500 transition">
                  About
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-500 transition">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-500 transition">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Newsletter</h4>
            <p className="text-gray-400 mb-4">Join our newsletter</p>
            <div className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-4 py-2 bg-dark-800 border border-primary-500/20 rounded-l-lg text-white focus:outline-none focus:border-primary-500"
              />
              <button className="px-4 py-2 bg-primary-500 text-white rounded-r-lg hover:bg-primary-600 transition">
                →
              </button>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-primary-500/20 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} XTRACT. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
