import { Shield, Zap, Users, Award, Clock, Headphones } from "lucide-react";

const advantages = [
  {
    icon: Shield,
    title: "India's Largest Loan Distributor",
    desc: "Partnered with 275+ banks & NBFCs",
  },
  {
    icon: Award,
    title: "Top India's Finserve",
    desc: "Recognized industry leader in financial services",
  },
  {
    icon: Zap,
    title: "12 Years of Experience",
    desc: "Decades of trust and expertise",
  },
  {
    icon: Users,
    title: "Instant Approvals",
    desc: "Quick loan processing with minimal documentation",
  },
  {
    icon: Clock,
    title: "Hassle-Free Process",
    desc: "Simple & transparent application process",
  },
  {
    icon: Headphones,
    title: "Easy Disbursement",
    desc: "Fast disbursal directly to your account",
  },
];

const AdvantagesSection = () => {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">
          Advantages of Choosing Us
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {advantages.map((a) => (
            <div
              key={a.title}
              className="flex items-start gap-4 p-5 rounded-lg hover:bg-secondary transition-colors"
            >
              <div className="w-10 h-10 rounded-full bg-coral-light flex items-center justify-center flex-shrink-0">
                <a.icon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">{a.title}</h3>
                <p className="text-sm text-muted-foreground mt-1">{a.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AdvantagesSection;
