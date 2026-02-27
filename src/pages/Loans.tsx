import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import {
  Home,
  Car,
  GraduationCap,
  User,
  Briefcase,
  Building,
  Landmark,
  CreditCard,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const phoneNumber = "919039583799";
const message = encodeURIComponent(
  "Hello, I want to know more about your loan services.",
);

const loanProducts = [
  {
    icon: Home,
    title: "Home Loan",
    rate: "8.40%",
    tenure: "Up to 30 years",
    amount: "Up to ₹5 Cr",
    features: [
      "Low interest rates",
      "Long tenure up to 30 years",
      "Balance transfer available",
    ],
    documents: [
      "PAN Card (Mandatory)",
      "Aadhaar Card / Passport / Voter ID / Driving License",
      "Passport size photos",
      "Last 3 months salary slips (Salaried)",
      "Last 6 months bank statement",
      "Form 16 (Last 2 years) / ITR (2–3 years)",
      "Profit & Loss / Balance Sheet (Self-Employed)",
      "Property Sale Agreement / Title Documents",
      "Encumbrance Certificate / Approved Building Plan",
      "Occupancy Certificate (if ready property)",
    ],
  },
  {
    icon: Briefcase,
    title: "Business Loan",
    rate: "9.00%",
    tenure: "Up to 7 years",
    amount: "Up to ₹2 Cr",
    features: [
      "Collateral or unsecured options",
      "Working capital support",
      "Quick approval",
    ],
    documents: [
      "PAN Card (Business + Applicant)",
      "Aadhaar Card / Passport / Voter ID",
      "GST Registration Certificate",
      "Udyam Registration / Shop Certificate",
      "Last 2–3 years ITR",
      "Profit & Loss Statement",
      "Balance Sheet",
      "CA-certified financial statements",
      "Last 6–12 months business bank statement",
      "Business should be 1–2 years old",
      "Good CIBIL score (700+)",
    ],
  },
  {
    icon: Building,
    title: "Loan Against Property",
    rate: "9.00%",
    tenure: "Up to 18 years",
    amount: "Up to ₹5 Cr",
    features: [
      "High loan-to-value ratio",
      "Flexible repayment options",
      "Overdraft facility available",
    ],
    documents: [
      "PAN Card (Mandatory)",
      "Aadhaar / Address proof",
      "Passport size photos",
      "Income proof (Salary slips / ITR)",
      "Last 6 months bank statement",
      "Property ownership documents",
      "Property valuation report",
      "Existing loan statement (if any)",
    ],
  },
  {
    icon: User,
    title: "Personal Loan",
    rate: "10.49%",
    tenure: "Up to 5 years",
    amount: "Up to ₹40 Lakh",
    features: [
      "No collateral required",
      "Instant disbursal",
      "Flexible EMI options",
    ],
    documents: [
      "PAN Card (Mandatory)",
      "Aadhaar Card / Passport / Voter ID / Driving License",
      "Address proof (Utility bill / Rental agreement)",
      "Last 3 months salary slips",
      "Last 6 months bank statement",
      "Form 16 / ITR",
      "Passport size photos (2–4)",
      "Good CIBIL score (700+ preferred)",
    ],
  },
];

const Loans = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="bg-primary py-16 md:py-24">
        <div className="container text-center">
          <h1 className="text-3xl md:text-5xl font-extrabold text-primary-foreground mb-4">
            Explore Our Loan Products
          </h1>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto text-lg">
            Compare rates, tenures, and features across India's top lenders.
            Find the perfect loan tailored to your needs.
          </p>
        </div>
      </section>

      {/* Loan Cards */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {loanProducts.map((loan) => (
              <div
                key={loan.title}
                className="group border border-border rounded-lg bg-card p-6 md:p-8 hover:shadow-xl hover:border-primary/30 transition-all duration-300"
              >
                {/* Header */}
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-14 h-14 rounded-lg bg-coral-light flex items-center justify-center shrink-0 group-hover:bg-primary transition-colors">
                    <loan.icon className="w-7 h-7 text-primary group-hover:text-white" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-foreground">
                      {loan.title}
                    </h2>
                    <p className="text-sm text-muted-foreground mt-1">
                      Starting from {loan.rate} p.a.
                    </p>
                  </div>
                </div>

                {/* Info */}
                <div className="grid grid-cols-3 gap-4 mb-6 p-4 rounded-md bg-muted/50">
                  <div>
                    <p className="text-xs text-muted-foreground">
                      Interest Rate
                    </p>
                    <p className="text-lg font-bold text-primary">
                      {loan.rate}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Tenure</p>
                    <p className="text-sm font-semibold">{loan.tenure}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Max Amount</p>
                    <p className="text-sm font-semibold">{loan.amount}</p>
                  </div>
                </div>

                {/* Features */}
                <div className="mb-4">
                  <p className="font-semibold text-sm mb-2">Features:</p>
                  <ul className="space-y-1">
                    {loan.features.map((f) => (
                      <li
                        key={f}
                        className="flex items-center gap-2 text-sm text-muted-foreground"
                      >
                        <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Documents */}
                <div className="mb-6">
                  <p className="font-semibold text-sm mb-2">
                    Documents Required:
                  </p>
                  <ul className="space-y-1">
                    {loan.documents.map((doc) => (
                      <li
                        key={doc}
                        className="flex items-center gap-2 text-sm text-muted-foreground"
                      >
                        <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                        {doc}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA */}
                <a
                  href={`https://wa.me/${phoneNumber}?text=${message}`}
                  target="_blank"
                >
                  <Button className="w-full group-hover:bg-primary/90">
                    Apply Now <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Bottom */}
      <section className="bg-muted py-16">
        <div className="container text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
            Not sure which loan is right for you?
          </h2>
          <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
            Our experts will help you find the best loan product based on your
            profile and requirements.
          </p>
          <a href="tel:+919039583799">
            <Button size="lg" className="text-base font-semibold px-8">
              Talk to an Expert
            </Button>
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Loans;
