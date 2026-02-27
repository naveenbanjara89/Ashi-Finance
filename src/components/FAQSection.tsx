import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "How does the loan application process work?",
    a: "Simply fill out our online application form, submit the required documents, and our team will match you with the best loan offers from our partner banks. The entire process can be completed in as little as 48 hours.",
  },
  {
    q: "How to check my CIBIL score for free?",
    a: "You can check your CIBIL score for free on our platform. Simply sign up and navigate to the CIBIL Score section to get your score instantly.",
  },
  {
    q: "What are the benefits of applying through us?",
    a: "We compare offers from 275+ lenders to get you the lowest interest rates, faster approvals, and dedicated support throughout the process — all at zero additional cost.",
  },
  {
    q: "What documents are required for a loan?",
    a: "Basic documents include identity proof (Aadhaar/PAN), address proof, income proof (salary slips/ITR), and bank statements. Specific requirements may vary by loan type.",
  },
  {
    q: "Is my personal data safe with you?",
    a: "Absolutely. We use bank-grade encryption and strict privacy policies. Your data is never shared without your explicit consent.",
  },
];

const FAQSection = () => {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container max-w-screen">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground mb-12">
          FAQs
        </h2>
        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((faq, i) => (
            <AccordionItem
              key={i}
              value={`faq-${i}`}
              className="border border-border rounded-lg px-6 data-[state=open]:shadow-sm"
            >
              <AccordionTrigger className="text-left font-semibold text-foreground hover:no-underline">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default FAQSection;
