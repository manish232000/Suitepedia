import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, Search, User } from "lucide-react";
import logo from "@/assets/logo.png";
import { AnimatePresence, motion } from "framer-motion";
import { useAuth } from "@/hooks/useAuth";

const navLinks = [
  { label: "articles", path: "/" },
  { label: "featured", path: "/featured" },
  { label: "crm", path: "/category/crm" },
  { label: "analytics", path: "/category/suite-analytics" },
  { label: "basics", path: "/category/basics" },
  { label: "about", path: "/about" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { user } = useAuth();

  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border">
      <nav className="container-blog flex items-center justify-between h-14">
        <Link to="/" className="flex items-center gap-2 group">
          <img src={logo} alt="suitepedia logo" width={20} height={20} className="w-5 h-5" />
          <span className="font-heading font-bold text-[15px] tracking-tight text-foreground">
            suitepedia<span className="text-primary">.com</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const active =
              location.pathname === link.path ||
              (link.path !== "/" && location.pathname.startsWith(link.path));
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`px-3 py-1.5 rounded-md font-heading text-[13px] transition-colors ${
                  active
                    ? "text-foreground bg-secondary"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            aria-label="Search"
            className="hidden md:inline-flex items-center gap-2 rounded-md border border-border bg-card px-2.5 py-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            <Search className="w-3.5 h-3.5" />
            <span className="font-heading">search</span>
            <kbd className="ml-2 rounded border border-border bg-secondary px-1 py-0.5 text-[10px] font-heading">⌘K</kbd>
          </button>
          <Link
            to={user ? "/account" : "/auth"}
            className="hidden md:inline-flex items-center gap-1.5 rounded-md border border-border bg-card px-2.5 py-1.5 text-xs font-heading text-muted-foreground hover:text-foreground transition-colors"
          >
            <User className="w-3.5 h-3.5" />
            {user ? "account" : "sign in"}
          </Link>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-md hover:bg-secondary transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-border bg-background overflow-hidden"
          >
            <div className="container-blog py-3 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-2.5 rounded-md font-heading text-sm text-foreground hover:bg-secondary transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
