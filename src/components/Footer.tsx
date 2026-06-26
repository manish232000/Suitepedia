import { Link } from "react-router-dom";
import { Linkedin, ExternalLink } from "lucide-react";
import logo from "@/assets/logo.png";

const Footer = () => {
  return (
    <footer className="border-t border-border bg-background mt-20">
      <div className="container-blog py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          <div className="col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-3">
              <img src={logo} alt="suitepedia logo" width={20} height={20} className="w-5 h-5" />
              <span className="font-heading font-bold text-[15px] tracking-tight text-foreground">
                suitepedia<span className="text-primary">.com</span>
              </span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-md">
              A technical knowledge base for Oracle NetSuite — practical writeups on CRM, Suite
              Analytics, planning, procurement, and ERP architecture.
            </p>
            <p className="mt-4 text-xs text-muted-foreground font-heading">
              <span className="text-primary">$</span> maintained by{" "}
              <a
                href="https://erpwithsagar.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground underline decoration-border underline-offset-2 hover:decoration-primary"
              >
                Sagar Gupta
              </a>
            </p>
          </div>

          <div>
            <h4 className="mono-label mb-3">// categories</h4>
            <ul className="space-y-2">
              {[
                { l: "Basics", s: "basics" },
                { l: "CRM", s: "crm" },
                { l: "Suite Analytics", s: "suite-analytics" },
                { l: "Order Management", s: "order-management" },
              ].map((c) => (
                <li key={c.s}>
                  <Link
                    to={`/category/${c.s}`}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {c.l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mono-label mb-3">// site</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/about" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link to="/press" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Press
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Privacy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Terms
                </Link>
              </li>
            </ul>
            <div className="flex gap-2 mt-4">
              <a
                href="https://www.linkedin.com/in/108sagargupta/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-8 h-8 rounded-md border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/40 transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://councils.forbes.com/profile/Sagar-Gupta-ERP-Implementation-Leader-EST03-Inc/00acd26a-61c0-4768-bf02-9181439c55d3"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Forbes Profile"
                className="w-8 h-8 rounded-md border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/40 transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-border flex items-center justify-between text-xs text-muted-foreground">
          <span className="font-heading">© 2026 suitepedia.com — all rights reserved</span>
          <span className="font-heading hidden md:inline">v2.0.0 · build {new Date().getFullYear()}</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
