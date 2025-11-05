import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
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

const Contact = () => {
  const [whatsappNumber, setWhatsappNumber] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const encodedMessage = encodeURIComponent(
      `WhatsApp: ${whatsappNumber}\nMessage: ${message}`
    );
    window.open(`https://wa.me/03164377950?text=${encodedMessage}`, "_blank");
  };

  return (
    <section
      id="contact"
      className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-background"
    >
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-center mb-12 sm:mb-16">
          Get In <span className="bg-gradient-hero bg-clip-text text-transparent">Touch</span>
        </h2>

        {/* Social Icons */}
        <div className="flex justify-center gap-6 sm:gap-8 mb-12 sm:mb-16">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`text-foreground/60 transition-all duration-300 ${link.hoverColor} hover:scale-110`}
              aria-label={link.label}
            >
              <link.icon className="w-8 h-8 sm:w-10 sm:h-10" />
            </a>
          ))}
        </div>

        {/* Contact Form */}
        <div className="bg-card rounded-2xl p-6 sm:p-8 lg:p-10 shadow-soft border border-border">
          <h3 className="text-xl sm:text-2xl font-semibold mb-6 text-center">Send Me a Message</h3>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label htmlFor="whatsapp" className="text-sm font-medium text-foreground">
                Your WhatsApp Number
              </label>
              <Input
                id="whatsapp"
                type="tel"
                placeholder="+1 234 567 8900"
                value={whatsappNumber}
                onChange={(e) => setWhatsappNumber(e.target.value)}
                required
                className="bg-background border-border focus:border-primary transition-colors"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="message" className="text-sm font-medium text-foreground">
                Message
              </label>
              <Textarea
                id="message"
                placeholder="Tell me about your project..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                rows={5}
                className="bg-background border-border focus:border-primary transition-colors resize-none"
              />
            </div>
            <Button
              type="submit"
              size="lg"
              className="w-full bg-gradient-hero hover:opacity-90 transition-all shadow-glow"
            >
              Send Message
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
