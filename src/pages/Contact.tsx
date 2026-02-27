import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

const contactInfo = [
  {
    icon: Phone,
    label: "Phone",
    value: "+91 90395 83799",
    href: "tel:+919039583799",
  },
  {
    icon: Mail,
    label: "Email",
    value: "ashifinance6@gmail.com",
    href: "mailto:ashifinance6@gmail.com",
  },
  {
    icon: MapPin,
    label: "Address",
    value: "Bhopal , Madhya Pradesh, India",
  },
  {
    icon: Clock,
    label: "Working Hours",
    value: "Mon – Sat: 9:00 AM – 6:00 PM",
  },
];

const Contact = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="bg-primary text-primary-foreground py-16 md:py-24">
        <div className="container text-center max-w-3xl">
          <h1 className="text-3xl md:text-5xl font-extrabold mb-4">
            Contact Us
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/80">
            Have a question or need assistance? We're here to help you find the
            best financial solution.
          </p>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
            {/* Contact Info */}
            <div className="lg:col-span-2 space-y-6">
              <h2 className="text-2xl font-bold mb-2">Get In Touch</h2>
              <p className="text-muted-foreground mb-6">
                Reach out to us through any of the channels below or fill in the
                form and our team will respond promptly.
              </p>
              {contactInfo.map((c) => (
                <div key={c.label} className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <c.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">{c.label}</p>
                    {c.href ? (
                      <a
                        href={c.href}
                        className="text-muted-foreground text-sm hover:text-primary transition-colors"
                      >
                        {c.value}
                      </a>
                    ) : (
                      <p className="text-muted-foreground text-sm">{c.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              {/* Map Placeholder */}

              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d234700.34659287508!2d77.24073741787899!3d23.199639106426822!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x397c428f8fd68fbd%3A0x2155716d572d4f8!2sBhopal%2C%20Madhya%20Pradesh!5e0!3m2!1sen!2sin!4v1771585965289!5m2!1sen!2sin"
                width="600"
                height="450"
                loading="lazy"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
