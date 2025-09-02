import { useState } from 'react';
import { Link } from 'react-scroll';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const navItems = [
    { label: 'Home', to: 'hero' },
    { label: 'Services', to: 'services' },
    { label: 'Process', to: 'process' },
    { label: 'Benefits', to: 'benefits' },
    { label: 'Pricing', to: 'pricing' },
    { label: 'Contact', to: 'footer' },
  ];

  return (
    <nav className="fixed w-full bg-dark-950/95 backdrop-blur-sm border-b border-primary-500/20 shadow-lg z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        <div className="text-2xl font-bold text-primary-500 animate-glow cursor-pointer">
          XTRACT
        </div>

        <button
          className="md:hidden text-primary-500 hover:text-primary-400 transition text-2xl"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>

        <ul
          className={`${
            open
              ? 'flex flex-col absolute top-16 left-0 w-full bg-dark-950/95 backdrop-blur-sm p-4 space-y-4'
              : 'hidden'
          } md:flex md:flex-row md:space-y-0 md:space-x-8 md:relative md:top-0 md:w-auto md:bg-transparent md:p-0 list-none`}
        >
          {navItems.map((item) => (
            <li key={item.to}>
              <Link
                to={item.to}
                smooth
                duration={500}
                className="cursor-pointer text-gray-300 hover:text-primary-500 transition-colors duration-300 font-medium block"
                offset={-80}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
