import {
  Home,
  Car,
  GraduationCap,
  User,
  CreditCard,
  Briefcase,
  Building,
  Landmark,
} from "lucide-react";

const services = [
  {
    icon: Home,
    title: "Home Loan",
    desc: "Get your dream home with low EMIs and quick approvals",
  },
  {
    icon: Building,
    title: "Loan Against Property",
    desc: "Unlock the value of your property with competitive rates",
  },
  {
    icon: User,
    title: "Personal Loan",
    desc: "Instant personal loans for all your financial needs",
  },
  {
    icon: Briefcase,
    title: "Business Loan",
    desc: "Fuel your business growth with flexible loan options",
  },
  {
    icon: GraduationCap,
    title: "Education Loan",
    desc: "Invest in your future with affordable education financing",
  },
  {
    icon: Car,
    title: "Car Loan",
    desc: "Drive your dream car with attractive interest rates",
  },
  {
    icon: Landmark,
    title: "Gold Loan",
    desc: "Quick funds against your gold at the best rates",
  },
  {
    icon: CreditCard,
    title: "Credit Card",
    desc: "Premium credit cards with exclusive rewards & cashbacks",
  },
];

const ServicesSection = () => {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            We Facilitate
          </h2>
          <p className="mt-3 text-muted-foreground max-w-2xl mx-auto">
            Connecting you with the best financial products from India's leading
            banks and NBFCs
          </p>
        </div>
        <a
          href="/loans"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {services.map((s) => (
            <div
              key={s.title}
              className="group bg-card border border-border rounded-lg p-6 hover:shadow-lg hover:border-primary/30 transition-all duration-300 cursor-pointer"
            >
              <div className="w-12 h-12 rounded-lg bg-coral-light flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <s.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {s.title}
              </h3>
              <p className="text-sm text-muted-foreground">{s.desc}</p>
              <span className="inline-block mt-3 text-sm font-medium text-primary group-hover:underline">
                Know More →
              </span>
            </div>
          ))}
        </a>
      </div>
    </section>
  );
};

export default ServicesSection;
