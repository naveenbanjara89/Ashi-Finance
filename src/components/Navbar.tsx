import { useState } from "react";
import { Menu, X, Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import ThemeToggle from "@/components/ThemeToggle";
import logo from "@/assets/com_logo.png";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Loans", href: "/loans" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const phoneNumber = "919039583799";
const message = encodeURIComponent(
  "Hello, I want to know more about your loan services.",
);

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
      <div className="container flex items-center justify-between h-16">
        <a
          href="/"
          className="text-2xl font-extrabold tracking-tight text-primary"
        >
          <img className="size-16" src={logo} alt="logo" />
        </a>

        <nav className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href={`https://wa.me/${phoneNumber}?text=${message}`}
            target="_blank"
            className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-primary"
          >
            <MessageCircle className="w-4 h-4" />
            +91 98765 43210
          </a>
          {/* <ThemeToggle /> */}
        </div>

        <button className="lg:hidden" onClick={() => setOpen(!open)}>
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-border bg-background p-4 space-y-3">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="block text-sm font-medium text-muted-foreground hover:text-primary"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};

export default Navbar;
