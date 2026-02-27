import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Terms = () => {
  return (
    <div className="min-h-screen max-w-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="bg-primary text-primary-foreground py-16 md:py-24">
        <div className="container text-center">
          <h1 className="text-3xl md:text-5xl font-extrabold mb-4">
            Terms & Conditions
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/80 leading-relaxed">
            Please read the following terms carefully before using our services.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-14 md:py-20">
        <div className="container max-w-screen space-y-8 text-sm text-muted-foreground">
          <div>
            <h2 className="text-xl font-bold mb-2">1. Introduction</h2>
            <p>
              These Terms &amp; Conditions govern the loan assistance services
              provided by Ashi Finance (“Company”), acting as a Direct Selling
              Agent (DSA). The Company is not a bank or financial institution
              and does not directly provide loans. The Company assists customers
              in applying for loans through partnered Banks/NBFCs.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold mb-2">2. Scope of Services</h2>
            <p>Ashi Finance provides the following services:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>Verification and review of customer documents</li>
              <li>Preparation and structuring of the loan application file</li>
              <li>Submission of the application to the relevant Bank/NBFC</li>
              <li>Coordination and follow-up during loan processing</li>
              <li>
                General consultation and guidance related to loan applications
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-bold mb-2">
              3. Agent Fee / Service Charges (Strictly Non-Refundable)
            </h2>
            <p>
              The Company charges an Agent Fee / Service Charge for professional
              services including consultation, document verification, file
              preparation, and processing assistance. The Agent Fee is payable
              after file preparation and prior to loan approval. The Agent Fee
              is strictly non-refundable under any and all circumstances. No
              refund shall be made whether the loan is approved, rejected,
              partially approved, delayed, cancelled, or withdrawn for any
              reason whatsoever. By making payment, the customer expressly
              acknowledges and agrees that no refund claim shall be raised now
              or in the future.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold mb-2">
              4. No Guarantee of Loan Approval
            </h2>
            <p>
              Ashi Finance does not guarantee loan approval. Loan approval,
              sanctioned amount, interest rate, tenure, and other terms are
              solely determined by the respective Bank/NBFC. The Company shall
              not be responsible for rejection, delay, reduced sanction amount,
              or any additional conditions imposed by the lender.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold mb-2">5. Customer Declaration</h2>
            <p>
              The customer confirms that all information and documents provided
              are true, accurate, and complete. Submission of false or
              misleading information may result in cancellation of services
              without refund and may lead to legal action.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold mb-2">6. Data Privacy</h2>
            <p>
              Customer information will be kept confidential. Necessary details
              may be shared with Banks/NBFCs or verification agencies strictly
              for loan processing purposes.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold mb-2">
              7. Limitation of Liability
            </h2>
            <p>
              Ashi Finance shall not be liable for any financial loss, loan
              rejection, delay, credit score impact, or any decision taken by
              the lending institution.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold mb-2">
              8. Governing Law &amp; Jurisdiction
            </h2>
            <p>
              These Terms &amp; Conditions shall be governed by the laws of
              India. Any disputes shall be subject to the jurisdiction of courts
              located in [Your City].
            </p>
          </div>

          <div>
            <p className="mt-6">
              <strong>Mandatory Consent Statement (Add in Your Form)</strong>
              <br />
              ☑️ “I have read, understood, and agreed to the Terms &amp;
              Conditions, including the strictly Non-Refundable Agent Fee
              Policy.”
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Terms;
