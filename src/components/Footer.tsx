import { Mail, Instagram, Twitter, MessageCircle } from "lucide-react";

const socialLinks = [
  {
    icon: MessageCircle,
    label: "WhatsApp",
    href: "https://wa.me/03164377950",
    hoverColor: "hover:text-[#25D366]",
  },
  {
    icon: Instagram,
    label: "Instagram",
    href: "https://www.instagram.com/hassanelahi_?igsh=MmRlMGw4NTR1dm1l",
    hoverColor: "hover:text-[#E4405F]",
  },
  {
    icon: Twitter,
    label: "Twitter",
    href: "https://x.com/hassanelahi_21?t=uEdn9S0ZYoUYCDaHSnX4aQ&s=09",
    hoverColor: "hover:text-[#1DA1F2]",
  },
  {
    icon: Mail,
    label: "Email",
    href: "mailto:hassanelahi731@gmail.com",
    hoverColor: "hover:text-primary",
  },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card border-t border-border py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col items-center space-y-6">
          {/* Social Links */}
          <div className="flex gap-6">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`text-foreground/60 transition-all duration-300 ${link.hoverColor} hover:scale-110`}
                aria-label={link.label}
              >
                <link.icon className="w-6 h-6" />
              </a>
            ))}
          </div>

          {/* Copyright */}
          <div className="text-center">
            <p className="text-sm text-muted-foreground">
              © {currentYear} Hassan Elahi. All rights reserved.
            </p>
            <p className="text-xs text-muted-foreground mt-2">
              Built with passion and cutting-edge technology
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
