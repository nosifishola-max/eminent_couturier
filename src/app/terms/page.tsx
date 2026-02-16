import { BRAND_NAME, CONTACT_EMAIL } from "@/lib/constants";
import Link from "next/link";

export default function TermsAndConditionsPage() {
  const currentDate = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <div className="container py-16 md:py-24">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold font-headline">Terms and Conditions</h1>
          <p className="text-muted-foreground mt-2">For {BRAND_NAME}</p>
        </div>
        
        <div className="space-y-8 text-muted-foreground leading-relaxed">
            <div>
                <p><strong>Effective Date:</strong> {currentDate}</p>
                <p><strong>Last Updated:</strong> {currentDate}</p>
            </div>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold font-headline text-foreground">1. Introduction</h2>
            <p>Welcome to {BRAND_NAME}. These Terms and Conditions (“Terms”) govern your access to and use of our website, including the <Link href="/custom-order" className="text-primary hover:underline">Custom Order</Link> page and any related services.</p>
            <p>By submitting a custom order or using this website, you agree to be legally bound by these Terms. If you do not agree, please do not use our services.</p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold font-headline text-foreground">2. Eligibility</h2>
            <p>By placing an order, you confirm that:</p>
            <ul className="list-disc list-inside space-y-2 pl-4">
              <li>You are at least 18 years old, or using the website under the supervision of a parent or legal guardian.</li>
              <li>All information you provide is accurate and complete.</li>
              <li>You have the legal capacity to enter into a binding agreement.</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold font-headline text-foreground">3. Custom Orders</h2>
            <h3 className="text-xl font-semibold text-foreground">3.1 Nature of Custom Orders</h3>
            <p>All garments ordered through our Custom Order page are bespoke and made specifically according to the measurements, fabric selections, and design specifications you provide.</p>
            <h3 className="text-xl font-semibold text-foreground">3.2 Accuracy of Information</h3>
            <p>You are solely responsible for:</p>
            <ul className="list-disc list-inside space-y-2 pl-4">
              <li>Providing correct body measurements</li>
              <li>Confirming design details</li>
              <li>Reviewing all submitted information before final submission</li>
            </ul>
            <p>We are not responsible for fit issues resulting from incorrect measurements provided by you.</p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold font-headline text-foreground">4. Order Acceptance</h2>
            <p>Submission of a custom order form does not automatically mean your order has been accepted. An order is considered accepted only after we confirm it via WhatsApp, email, phone call, or other official communication. We reserve the right to decline or cancel any order at our discretion.</p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold font-headline text-foreground">5. Pricing and Payment</h2>
            <ul className="list-disc list-inside space-y-2 pl-4">
                <li>Pricing will be communicated before production begins.</li>
                <li>A deposit or full payment may be required before work starts.</li>
                <li>Production will not begin until required payment is received.</li>
                <li>All prices exclude delivery fees unless otherwise stated.</li>
                <li>Failure to complete payment may result in order cancellation.</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold font-headline text-foreground">6. Production Timeline</h2>
            <ul className="list-disc list-inside space-y-2 pl-4">
                <li>Production timelines will be communicated upon order confirmation.</li>
                <li>Timelines are estimates and may vary due to fabric availability, order volume, or unforeseen circumstances.</li>
                <li>We are not liable for delays caused by third-party couriers or force majeure events.</li>
            </ul>
          </section>
          
          <section className="space-y-4">
            <h2 className="text-2xl font-bold font-headline text-foreground">7. Delivery and Pickup</h2>
             <ul className="list-disc list-inside space-y-2 pl-4">
                <li>Delivery is deemed complete once the garment is handed to the courier or collected by you.</li>
                <li>Risk of loss or damage transfers to you upon dispatch.</li>
                <li>Customers must provide accurate delivery information.</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold font-headline text-foreground">8. Refunds, Returns & Alterations</h2>
            <h3 className="text-xl font-semibold text-foreground">8.1 No Refund Policy</h3>
            <p>Due to the custom nature of our garments:</p>
            <ul className="list-disc list-inside space-y-2 pl-4">
              <li>All custom orders are non-refundable.</li>
              <li>Returns are not accepted once production has begun.</li>
            </ul>
             <h3 className="text-xl font-semibold text-foreground">8.2 Alterations</h3>
            <p>If there is a proven production error caused by us:</p>
            <ul className="list-disc list-inside space-y-2 pl-4">
              <li>We may offer alterations or corrections at our discretion.</li>
              <li>Minor variations in color, texture, or finishing are not considered defects.</li>
            </ul>
          </section>
          
          <section className="space-y-4">
            <h2 className="text-2xl font-bold font-headline text-foreground">9. Order Changes & Cancellations</h2>
            <ul className="list-disc list-inside space-y-2 pl-4">
                <li>Changes must be requested before production begins.</li>
                <li>Additional charges may apply for design changes.</li>
                <li>Once production has started, cancellations are not permitted.</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold font-headline text-foreground">10. Intellectual Property</h2>
            <p>All website content, including designs, images, logos, text, and layout, remains our intellectual property and may not be copied, reproduced, or used without written permission.</p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold font-headline text-foreground">11. Privacy</h2>
            <p>By submitting your information, you consent to:</p>
            <ul className="list-disc list-inside space-y-2 pl-4">
              <li>Collection of your personal data for order processing.</li>
              <li>Communication regarding your order.</li>
              <li>Record-keeping for business purposes.</li>
            </ul>
            <p>We do not sell customer information to third parties.</p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold font-headline text-foreground">12. Limitation of Liability</h2>
            <p>To the fullest extent permitted by law, we are not liable for indirect, incidental, or consequential damages. Our maximum liability shall not exceed the total amount paid for the specific order in dispute.</p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold font-headline text-foreground">13. Force Majeure</h2>
            <p>We are not responsible for delays or failure to perform obligations due to events beyond our control, including but not limited to natural disasters, government restrictions, supply chain disruptions, strikes, or internet failures.</p>
          </section>
          
          <section className="space-y-4">
            <h2 className="text-2xl font-bold font-headline text-foreground">14. Governing Law</h2>
            <p>These Terms shall be governed by and interpreted in accordance with the laws of Nigeria.</p>
          </section>
          
          <section className="space-y-4">
            <h2 className="text-2xl font-bold font-headline text-foreground">15. Amendments</h2>
            <p>We reserve the right to modify these Terms at any time. Updated versions will be posted on this page. Continued use of our services constitutes acceptance of the revised Terms.</p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold font-headline text-foreground">16. Contact Information</h2>
            <p>For questions regarding these Terms, please contact:</p>
            <ul className="list-none space-y-2">
              <li><strong>Email:</strong> <a href={`mailto:${CONTACT_EMAIL}`} className="text-primary hover:underline">{CONTACT_EMAIL}</a></li>
              <li><strong>Phone/WhatsApp:</strong> <a href="https://wa.me/2348102134389" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">+234 8102134389</a></li>
              <li><strong>Business Address:</strong> Ladzas Plaza, Federal Housing Estate, Olomore, Abeokuta, Ogun, Nigeria</li>
            </ul>
          </section>

        </div>
      </div>
    </div>
  );
}
