import { Star } from "lucide-react";
import testimonialImage from "@/assets/testimonial-person.jpg";

const testimonials = [
  {
    name: "Amit Sharma",
    location: "Home Loan Customer, Mumbai",
    title: "Will surely refer to FinLoan services",
    review:
      "I had an amazing experience with their team. The loan process was smooth, transparent and the interest rates were the best I could find. Highly recommended.",
  },
  {
    name: "Priya Mehta",
    location: "Business Loan Customer, Delhi",
    title: "Fast and Hassle-Free Process",
    review:
      "The team guided me throughout the process. Documentation was quick and I received approval faster than expected. Truly professional service.",
  },
  {
    name: "Rahul Verma",
    location: "Personal Loan Customer, Bangalore",
    title: "Trusted Financial Partner",
    review:
      "Very transparent and supportive staff. They helped me choose the right product based on my needs. I will definitely use their services again.",
  },
];

const TestimonialsSection = () => {
  return (
    <section className="py-16 md:py-24 bg-section-alt">
      <div className="container">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground mb-12">
          What People Say About Us?
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-card rounded-2xl border border-border p-8 shadow-sm hover:shadow-md transition"
            >
              <h3 className="text-lg font-bold text-foreground mb-3">
                {testimonial.title}
              </h3>

              <p className="text-muted-foreground leading-relaxed text-sm">
                {testimonial.review}
              </p>

              <div className="flex items-center gap-1 mt-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>

              <div className="flex items-center gap-4 my-6">
                <div>
                  <p className="font-semibold text-foreground">
                    {testimonial.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {testimonial.location}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
