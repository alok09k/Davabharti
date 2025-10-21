export default function AboutUsPage() {
  const lastUpdated = 'October 18, 2025';

  return (
    <div className="min-h-[70vh] bg-neutral-50">
      <header className="relative isolate overflow-hidden bg-gradient-to-br from-primary/10 via-sky-200/30 to-indigo-100">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <h1 className="mt-2 text-3xl md:text-5xl font-extrabold text-neutral-900">
            About Dava Bharti
          </h1>
          <p className="mt-4 max-w-3xl text-neutral-700 text-lg">
            Discover Dava Bharti – India's trusted online pharmacy delivering authentic medicines at
            affordable prices.
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-12 space-y-10">
        <section className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-semibold text-neutral-900">Who We Are</h2>
          <p className="mt-3 text-neutral-700 leading-relaxed">
            Welcome to <strong>Dava Bharti</strong>, your reliable online medical store for genuine
            healthcare products. We bring you easy access to prescription and over-the-counter
            medicines, wellness essentials, and healthcare products conveniently delivered to your
            doorstep. Our mission is to make healthcare affordable, accessible, and trustworthy for
            every household in India.
          </p>
        </section>

        <section className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-semibold text-neutral-900">Why Choose Us?</h2>
          <ul className="mt-4 space-y-3 text-neutral-700 list-disc pl-6">
            <li>Affordable pricing with genuine products</li>
            <li>Fast doorstep delivery</li>
            <li>Safe and secure ordering experience</li>
            <li>Customer-first approach</li>
            <li>Trusted by thousands of families</li>
          </ul>
        </section>

        <section className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-semibold text-neutral-900">Registered Office</h2>
          <p className="mt-3 text-neutral-700 whitespace-pre-line">
            Shop No. 3767, 33 Feet Road, Near Rajender Chowk, Block G, Sanjay Colony, Sector 23,
            Faridabad, Haryana 121005
          </p>
        </section>

        <section className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-semibold text-neutral-900">Contact Us</h2>
          <ul className="mt-3 space-y-2 text-neutral-700">
            <li>
              Email:{' '}
              <a href="mailto:care@davabharti.com" className="text-primary underline">
                care@davabharti.com
              </a>
            </li>
            <li>
              Phone:{' '}
              <a href="tel:+918955801801" className="text-primary underline">
                +91 8955801801
              </a>
            </li>
          </ul>
        </section>
      </main>
    </div>
  );
}
