import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  Users,
  Target,
  Award,
  TrendingUp,
  Building2,
  HandshakeIcon,
} from "lucide-react";
import Avatar from "@/assets/avatar.png";
import Avatar2 from "@/assets/avatar2.png";
import Avatar3 from "@/assets/avatar3.jpeg";

const values = [
  {
    icon: Target,
    title: "Mission Driven",
    desc: "Simplifying access to financial products for every Indian household.",
  },
  {
    icon: Users,
    title: "Customer First",
    desc: "Over 5 lakh+ customers served with personalised loan solutions.",
  },
  {
    icon: Award,
    title: "Trust & Transparency",
    desc: "RBI-compliant processes with zero hidden charges.",
  },
  {
    icon: TrendingUp,
    title: "Growth Focused",
    desc: "Helping businesses and individuals achieve their financial goals.",
  },
];

const milestones = [
  {
    year: "2010",
    text: "Founded with a vision to simplify loan distribution in India.",
  },
  {
    year: "2014",
    text: "Crossed ₹10,000 Cr in loan disbursals across all categories.",
  },
  { year: "2018", text: "Expanded to 100+ cities with 200+ banking partners." },
  {
    year: "2022",
    text: "Launched digital-first platform for instant loan approvals.",
  },
  { year: "2025", text: "Reached ₹1.4 Lakh Cr+ in total loan disbursals." },
];

const team = [
  { name: "Rajesh Sharma", role: "CEO & Founder", icon: Building2 },
  { name: "Priya Mehta", role: "Chief Financial Officer", icon: TrendingUp },
  { name: "Amit Patel", role: "Head of Partnerships", icon: HandshakeIcon },
];

const AboutUs = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="bg-primary text-primary-foreground py-16 md:py-24">
        <div className="container text-center max-w-3xl">
          <h1 className="text-3xl md:text-5xl font-extrabold mb-4">
            About AshiFinance
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/80 leading-relaxed">
            India's trusted loan distribution company — connecting millions with
            the right financial products since 2010.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-14 md:py-20">
        <div className="container max-w-4xl">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-6">
            Our Story
          </h2>
          <p className="text-muted-foreground text-center leading-relaxed">
            FinLoan was founded with a simple belief — everyone deserves easy
            access to the best financial products. Over the past 12 years, we've
            built India's largest loan distribution network, partnering with 50+
            banks and NBFCs to offer Home Loans, Personal Loans, Business Loans,
            and more. Our technology-driven approach ensures faster approvals,
            transparent processes, and the best interest rates for our
            customers.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="py-14 md:py-20 bg-secondary">
        <div className="container">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-10">
            Our Values
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => (
              <div
                key={v.title}
                className="bg-card rounded-xl p-6 text-center shadow-sm border border-border"
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <v.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{v.title}</h3>
                <p className="text-sm text-muted-foreground">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className=" mx-auto flex max-md:flex-col justify-between">
        <img className="mx-auto h-96" src={Avatar2} alt="" />
        <div className="container max-w-3xl my-6">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-10">
            Our Journey
          </h2>
          <div className="space-y-6">
            {milestones.map((m) => (
              <div key={m.year} className="flex gap-4 items-start">
                <span className="text-primary font-extrabold text-lg min-w-[60px]">
                  {m.year}
                </span>
                <div className="w-3 h-3 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                <p className="text-muted-foreground">{m.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default AboutUs;
