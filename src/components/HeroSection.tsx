import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-image.jpg";
import heroImage1 from "@/assets/heroimage.jpeg";

const phoneNumber = "919039583799";
const message = encodeURIComponent(
  "Hello, I want to know more about your loan services.",
);

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Happy family"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/50 to-transparent" />
      </div>
      <div className="relative container py-20 md:py-32 lg:py-40">
        <div className="max-w-xl space-y-6">
          <div className="inline-block bg-primary/90 rounded-md px-3 py-1">
            <span className="text-sm font-semibold text-primary-foreground tracking-wide uppercase">
              Free CIBIL Score Check
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight text-primary-foreground">
            Your Trusted Loan Distribution Partner
          </h1>
          <p className="text-lg text-primary-foreground/80 max-w-md">
            Get the best loan offers from India's top-tier lenders. Quick
            approvals, lowest interest rates, and hassle-free processing.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href={`https://wa.me/${phoneNumber}?text=${message}`}
              target="_blank"
            >
              <Button size="lg" className="text-base font-semibold px-8">
                Apply Now
              </Button>
            </a>

            <a href="/loans">
              <Button
                size="lg"
                variant="outline"
                className="text-base font-semibold px-8 border-primary-foreground/30 text-primary-foreground bg-primary-foreground/10"
              >
                Check Eligibility
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
