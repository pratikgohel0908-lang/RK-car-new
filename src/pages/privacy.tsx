import Head from "next/head";
import Link from "next/link";
import Footer from "../components/Footer";

export default function PrivacyPage() {
  return (
    <>
      <Head>
        <title>Privacy Policy | Premium Car Rentals</title>
        <meta
          name="description"
          content="Understand how Premium Car Rentals collects, uses, and protects your personal data."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      {/* Hero Section - same style as Terms page */}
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
            Privacy Policy
          </h1>
          <p className="text-lg sm:text-xl max-w-3xl mx-auto text-blue-100">
            Your privacy is our priority. Learn how we protect and manage your
            personal information at Premium Car Rentals.
          </p>
        </div>
      </section>

      {/* Main Content - card layout like Terms page */}
      <main
        className="max-w-6xl mx-auto px-6 py-16 space-y-12"
        data-aos="fade-up"
      >
        {/* 1. Introduction */}
        <div className="bg-white shadow-md rounded-2xl p-6" data-aos="fade-right">
          <h2 className="text-2xl font-bold text-blue-900">1. Introduction</h2>
          <p className="mt-2 text-gray-700">
            At <strong>Premium Car Rentals</strong>, we are committed to
            protecting your privacy. This policy outlines how we collect, use,
            and safeguard your personal information.
          </p>
        </div>

        {/* 2. Information We Collect */}
        <div className="bg-white shadow-md rounded-2xl p-6" data-aos="fade-left">
          <h2 className="text-2xl font-bold text-blue-900">
            2. Information We Collect
          </h2>
          <ul className="list-disc list-inside mt-2 text-gray-700 space-y-1">
            <li>
              Details you provide when booking (name, contact, payment info).
            </li>
            <li>
              Technical data such as browser type, IP address, and website
              usage.
            </li>
            <li>
              Cookies and tracking technologies to enhance your browsing
              experience.
            </li>
          </ul>
        </div>

        {/* 3. How We Use Your Information */}
        <div className="bg-white shadow-md rounded-2xl p-6" data-aos="fade-right">
          <h2 className="text-2xl font-bold text-blue-900">
            3. How We Use Your Information
          </h2>
          <ul className="list-disc list-inside mt-2 text-gray-700 space-y-1">
            <li>To process and manage bookings securely.</li>
            <li>To provide updates, promotions, and important notifications.</li>
            <li>To improve our website, services, and customer support.</li>
          </ul>
        </div>

        {/* 4. Sharing Your Information */}
        <div className="bg-white shadow-md rounded-2xl p-6" data-aos="fade-left">
          <h2 className="text-2xl font-bold text-blue-900">
            4. Sharing Your Information
          </h2>
          <p className="mt-2 text-gray-700">
            We never sell your personal information. However, we may share data
            with trusted service providers (e.g., payment processors, insurance
            partners) to deliver our services efficiently.
          </p>
        </div>

        {/* 5. Data Security */}
        <div className="bg-white shadow-md rounded-2xl p-6" data-aos="fade-right">
          <h2 className="text-2xl font-bold text-blue-900">5. Data Security</h2>
          <p className="mt-2 text-gray-700">
            We use industry-standard measures to protect your data. While we
            strive to safeguard your information, no system is completely
            secure.
          </p>
        </div>

        {/* 6. Your Rights */}
        <div className="bg-white shadow-md rounded-2xl p-6" data-aos="fade-left">
          <h2 className="text-2xl font-bold text-blue-900">6. Your Rights</h2>
          <ul className="list-disc list-inside mt-2 text-gray-700 space-y-1">
            <li>Access, update, or request deletion of your personal data.</li>
            <li>Opt-out of marketing communications anytime.</li>
            <li>Request details on how your data is used.</li>
          </ul>
        </div>

        {/* 7. Third-Party Links */}
        <div className="bg-white shadow-md rounded-2xl p-6" data-aos="fade-right">
          <h2 className="text-2xl font-bold text-blue-900">7. Third-Party Links</h2>
          <p className="mt-2 text-gray-700">
            Our site may include links to third-party websites. We are not
            responsible for their content or privacy practices.
          </p>
        </div>

        {/* 8. Updates to This Policy */}
        <div className="bg-white shadow-md rounded-2xl p-6" data-aos="fade-left">
          <h2 className="text-2xl font-bold text-blue-900">
            8. Updates to This Policy
          </h2>
          <p className="mt-2 text-gray-700">
            We may update this Privacy Policy to reflect legal or operational
            changes. Please review this page periodically to stay informed.
          </p>
        </div>

        {/* 9. Contact Us */}
        <div className="bg-white shadow-md rounded-2xl p-6" data-aos="fade-right">
          <h2 className="text-2xl font-bold text-blue-900">9. Contact Us</h2>
          <p className="mt-2 text-gray-700">
            If you have any questions about our Privacy Policy, please{" "}
            <Link href="/contact" className="text-blue-600 hover:underline">
              contact us
            </Link>
            . We’re here to help.
          </p>
        </div>
      </main>

      {/* Footer with animation */}
      <div data-aos="fade-up">
        <Footer />
      </div>
    </>
  );
}
