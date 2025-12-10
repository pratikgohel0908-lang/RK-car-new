import Head from "next/head";
import Link from "next/link";
import Footer from "../components/Footer";
import { ShieldCheck, Car, CreditCard, Ban, FileText, Lock } from "lucide-react";

export default function TermsPage() {
  return (
    <>
      <Head>
        <title>Terms & Conditions | Premium Car Rentals</title>
        <meta
          name="description"
          content="Read the updated terms and conditions for using Premium Car Rentals website."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      {/* Hero Section */}
      <section
        className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-20"
        data-aos="fade-down"
      >
        <div
          className="max-w-7xl mx-auto px-6 text-center"
          data-aos="zoom-in"
          data-aos-delay="200"
        >
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">
            Terms & Conditions
          </h1>
          <p className="text-lg sm:text-xl max-w-3xl mx-auto text-blue-100">
            By booking with Premium Car Rentals, you agree to the following
            terms. Please read carefully before proceeding.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <main
        className="max-w-6xl mx-auto px-6 py-16 space-y-12"
        data-aos="fade-up"
      >
        {/* Introduction */}
        <div className="bg-white shadow-md rounded-2xl p-6" data-aos="fade-right">
          <h2 className="flex items-center gap-2 text-2xl font-bold text-blue-900">
            <ShieldCheck className="w-6 h-6 text-blue-700" /> 1. Introduction
          </h2>
          <p className="mt-2 text-gray-700">
            Welcome to <strong>Premium Car Rentals</strong>. By using our
            website or services, you confirm that you accept these Terms &
            Conditions and agree to comply with them.
          </p>
        </div>

        {/* Eligibility */}
        <div className="bg-white shadow-md rounded-2xl p-6" data-aos="fade-left">
          <h2 className="flex items-center gap-2 text-2xl font-bold text-blue-900">
            <FileText className="w-6 h-6 text-blue-700" /> 2. Eligibility
          </h2>
          <p className="mt-2 text-gray-700">
            To rent a vehicle, you must:
          </p>
          <ul className="list-disc list-inside mt-2 text-gray-700 space-y-1">
            <li>Be at least <strong>21 years old</strong>.</li>
            <li>Hold a valid government-issued driving license.</li>
            <li>Provide accurate and up-to-date personal details.</li>
          </ul>
        </div>

        {/* Booking & Payment */}
        <div className="bg-white shadow-md rounded-2xl p-6" data-aos="fade-right">
          <h2 className="flex items-center gap-2 text-2xl font-bold text-blue-900">
            <CreditCard className="w-6 h-6 text-blue-700" /> 3. Booking &
            Payment
          </h2>
          <ul className="list-disc list-inside mt-2 text-gray-700 space-y-1">
            <li>All reservations are subject to vehicle availability.</li>
            <li>Payments must be made in full at the time of booking.</li>
            <li>We accept major credit/debit cards and digital wallets.</li>
            <li>
              Failure to complete payment may result in cancellation without
              notice.
            </li>
          </ul>
        </div>

        {/* Cancellation & Refund */}
        <div className="bg-white shadow-md rounded-2xl p-6" data-aos="fade-left">
          <h2 className="flex items-center gap-2 text-2xl font-bold text-blue-900">
            <Ban className="w-6 h-6 text-blue-700" /> 4. Cancellation & Refund
          </h2>
          <p className="text-gray-700">
            We understand plans may change. Our cancellation policy:
          </p>
          <ul className="list-disc list-inside mt-2 text-gray-700 space-y-1">
            <li>
              Cancel at least <strong>48 hours</strong> before pickup → Full
              refund.
            </li>
            <li>
              Cancel within <strong>48 hours</strong> of pickup → No refund.
            </li>
            <li>
              Refunds (if applicable) will be processed within{" "}
              <strong>7 business days</strong>.
            </li>
          </ul>
        </div>

        {/* Vehicle Use */}
        <div className="bg-white shadow-md rounded-2xl p-6" data-aos="fade-right">
          <h2 className="flex items-center gap-2 text-2xl font-bold text-blue-900">
            <Car className="w-6 h-6 text-blue-700" /> 5. Vehicle Use &
            Responsibilities
          </h2>
          <ul className="list-disc list-inside mt-2 text-gray-700 space-y-1">
            <li>
              You must comply with all traffic rules and safety regulations.
            </li>
            <li>
              Damages, fines, or penalties during your rental are your
              responsibility.
            </li>
            <li>
              Strictly no <strong>smoking, alcohol, or illegal activities</strong> in vehicles.
            </li>
          </ul>
        </div>

        {/* Liability */}
        <div className="bg-white shadow-md rounded-2xl p-6" data-aos="fade-left">
          <h2 className="flex items-center gap-2 text-2xl font-bold text-blue-900">
            <Lock className="w-6 h-6 text-blue-700" /> 6. Liability
          </h2>
          <p className="mt-2 text-gray-700">
            Premium Car Rentals shall not be liable for indirect or
            consequential damages, including lost belongings left in vehicles.
          </p>
        </div>

        {/* Privacy */}
        <div className="bg-white shadow-md rounded-2xl p-6" data-aos="fade-right">
          <h2 className="flex items-center gap-2 text-2xl font-bold text-blue-900">
            <ShieldCheck className="w-6 h-6 text-blue-700" /> 7. Privacy
          </h2>
          <p className="mt-2 text-gray-700">
            By using our services, you consent to our{" "}
            <Link href="/privacy" className="text-blue-600 hover:underline">
              Privacy Policy
            </Link>{" "}
            and agree that we may collect and use your personal data to improve
            your rental experience.
          </p>
        </div>

        {/* Modifications */}
        <div className="bg-white shadow-md rounded-2xl p-6" data-aos="fade-left">
          <h2 className="text-2xl font-bold text-blue-900">8. Modifications</h2>
          <p className="mt-2 text-gray-700">
            We may update these Terms & Conditions anytime. Continued use of our
            services means you accept the changes.
          </p>
        </div>

        {/* Governing Law */}
        <div className="bg-white shadow-md rounded-2xl p-6" data-aos="fade-right">
          <h2 className="text-2xl font-bold text-blue-900">9. Governing Law</h2>
          <p className="mt-2 text-gray-700">
            These terms are governed by the laws of{" "}
            <em>[Your Country/State]</em>. Any disputes will be resolved in the
            courts of <em>[Your Jurisdiction]</em>.
          </p>
        </div>

        {/* Contact */}
        <div className="bg-white shadow-md rounded-2xl p-6" data-aos="fade-left">
          <h2 className="text-2xl font-bold text-blue-900">10. Contact Us</h2>
          <p className="mt-2 text-gray-700">
            For questions, feel free to{" "}
            <Link href="/contact" className="text-blue-600 hover:underline">
              contact us
            </Link>
            .
          </p>
        </div>
      </main>

      {/* Footer */}
      <div data-aos="fade-up">
        <Footer />
      </div>
    </>
  );
}
