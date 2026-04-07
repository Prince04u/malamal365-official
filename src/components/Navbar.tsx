import { Link, useLocation } from "react-router-dom";
import logo from "@/assets/logo_malamal.jpg";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const navItems = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Agent Program", path: "/agent-program" },
  { label: "How to Play", path: "/how-to-play" },
  { label: "Gift Code", path: "/gift-code" },
  { label: "Contact", path: "/contact" },
];

const Navbar = () => {
  const location = useLocation();
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border">
      <div className="container mx-auto flex items-center justify-between py-3 px-4">
        <Link to="/" className="flex items-center gap-3">
          <img src={logo} alt="Malamal365 logo — home page" className="w-12 h-12 rounded-full shadow-gold" />
          <span className="font-heading text-xl font-bold text-gradient-gold hidden sm:block">
            MALAMAL 365
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-6">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`font-body text-sm font-medium transition-colors hover:text-primary ${
                location.pathname === item.path ? "text-primary" : "text-foreground/70"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <a
            href="https://www.malamal3653.vip/#/"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gradient-gold font-heading text-sm font-bold px-6 py-2 rounded-lg text-primary-foreground shadow-gold hover:opacity-90 transition-opacity"
          >
            Login / Register
          </a>
        </div>

        {/* Mobile Toggle */}
        <button onClick={() => setOpen(!open)} className="lg:hidden text-primary" aria-label="Toggle navigation menu">
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {open && (
        <div className="lg:hidden bg-background border-t border-border px-4 py-4 space-y-3">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setOpen(false)}
              className={`block font-body text-sm py-2 ${
                location.pathname === item.path ? "text-primary" : "text-foreground/70"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <a
            href="https://www.malamal3653.vip/#/"
            target="_blank"
            rel="noopener noreferrer"
            className="block text-center bg-gradient-gold font-heading text-sm font-bold px-6 py-2 rounded-lg text-primary-foreground"
          >
            Login / Register
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
