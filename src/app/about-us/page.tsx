import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="relative min-h-screen bg-white text-gray-800 flex flex-col items-center px-6 py-16 overflow-hidden">
      {/* Subtle background orbs */}
      <div className="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-blue-500 opacity-10 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-pink-400 opacity-10 blur-3xl" />

      {/* Hero Section */}
      <section className="max-w-4xl w-full text-center mb-12 z-10">
        <h1 className="text-4xl sm:text-5xl font-extrabold mb-6 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent animate-text">
          About Us
        </h1>
        <p className="text-lg sm:text-xl text-gray-600 leading-relaxed">
          <strong>Dava Bharti</strong> is your trusted online pharmacy dedicated to making healthcare
          accessible and affordable. We deliver high-quality prescription and over-the-counter
          medicines right to your doorstep with <em>convenience</em>, <em>reliability</em>, and <em>unbeatable prices</em>.
        </p>
      </section>

      {/* Mission & Why Choose Us */}
      <section className="max-w-5xl w-full grid sm:grid-cols-2 gap-10 items-start mb-16 z-10">
        <article>
          <h2 className="text-2xl font-semibold text-indigo-700 mb-3">Our Mission</h2>
          <p className="text-gray-700 leading-relaxed">
            At Dava Bharti, our mission is to empower people to take control of their health by
            providing affordable, genuine medicines and healthcare essentials online. We believe in
            bridging the gap between quality healthcare and accessibility.
          </p>
        </article>

        <article>
          <h2 className="text-2xl font-semibold text-indigo-700 mb-3">Why Choose Us</h2>
          <ul className="text-gray-700 leading-relaxed list-disc pl-6 space-y-2">
            <li>Trusted and authentic products</li>
            <li>Affordable pricing for everyone</li>
            <li>Fast and reliable doorstep delivery</li>
            <li>Customer-first support system</li>
          </ul>
        </article>
      </section>

      {/* Contact & Address */}
      <section className="max-w-4xl w-full text-center mb-16 z-10">
        <h2 className="text-2xl font-semibold text-indigo-700 mb-3">Registered Office Address</h2>
        <address className="not-italic text-gray-700 leading-relaxed">
          Shop No. 3767, 33 Feet Road, Near Rajender Chowk,<br />
          Block G, Sanjay Colony, Sector 23,<br />
          Faridabad, Haryana 121005
        </address>
        <p className="mt-4">
          📧{" "}
          <a
            href="mailto:care@davabharti.com"
            className="text-blue-600 hover:underline"
          >
            care@davabharti.com
          </a>
          <br />
          📞{" "}
          <a
            href="tel:+918955801801"
            className="text-blue-600 hover:underline"
          >
            +91 8955801801
          </a>
        </p>
      </section>

      {/* Back Button */}
      <nav className="mt-auto z-10">
        <Link
          href="/"
          className="inline-block rounded-full bg-indigo-600 text-white px-6 py-3 font-semibold shadow-md transition-all duration-300 hover:scale-105 hover:bg-indigo-700"
        >
          Back to Home
        </Link>
      </nav>
    </main>
  );
}
