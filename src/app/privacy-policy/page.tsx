export default function PrivacyPolicyPage() {
  const lastUpdated = 'October 18, 2025';

  return (
    <div className="min-h-screen bg-neutral-50 scroll-smooth">
      {/* Hero / Header */}
      <header className="relative isolate overflow-hidden bg-gradient-to-br from-primary/10 via-sky-200/30 to-indigo-100">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <p className="text-sm font-medium tracking-wide text-primary uppercase">Legal</p>
          <h1 className="mt-2 text-3xl md:text-5xl font-extrabold text-neutral-900">
            Privacy Policy
          </h1>
          <p className="mt-4 max-w-3xl text-neutral-700">
            Your privacy matters to us. This page explains what data we collect, why we collect it,
            and how we keep it safe.
          </p>
        </div>
      </header>

      {/* Main */}
      <main className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 py-12 md:grid-cols-[280px_1fr]">
        {/* TOC */}
        <aside className="md:sticky md:top-40 h-max md:block">
          <nav className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-neutral-500">
              On this page
            </p>
            <ul className="space-y-2 text-sm">
              <li>
                <a className="hover:text-primary" href="#overview">
                  Overview
                </a>
              </li>
              <li>
                <a className="hover:text-primary" href="#info-collection">
                  Information Gathering & Usage
                </a>
              </li>
              <li>
                <a className="hover:text-primary" href="#sharing">
                  When We Share Information
                </a>
              </li>
              <li>
                <a className="hover:text-primary" href="#cookies">
                  Cookies
                </a>
              </li>
              <li>
                <a className="hover:text-primary" href="#data-storage">
                  Data Storage
                </a>
              </li>
              <li>
                <a className="hover:text-primary" href="#changes">
                  Changes to this Policy
                </a>
              </li>
              <li>
                <a className="hover:text-primary" href="#note">
                  Important Note on Medicines
                </a>
              </li>
              <li>
                <a className="hover:text-primary" href="#contact">
                  Contact
                </a>
              </li>
            </ul>
          </nav>
        </aside>

        {/* Content */}
        <section className="space-y-10">
          {/* Overview */}
          <section
            id="overview"
            className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm"
          >
            <h2 className="text-xl font-semibold text-neutral-900">Overview</h2>
            <p className="mt-3 text-neutral-700">
              We collect the e-mail addresses of those who communicate with us via e-mail, aggregate
              information on what pages consumers access or visit, and information volunteered by
              the consumer (such as survey information and/or site registrations). The information
              we collect is used to improve the content of our web pages and the quality of our
              service, and is not shared with or sold to other organizations for commercial
              purposes, except as described below.
            </p>
          </section>

          {/* Sharing */}
          <section
            id="sharing"
            className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm"
          >
            <h2 className="text-xl font-semibold text-neutral-900">When We Share Information</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-neutral-700">
              <li>
                It is necessary to share information in order to investigate, prevent, or take
                action regarding illegal activities, suspected fraud, situations involving potential
                threats to the physical safety of any person, violations of Terms of Service, or as
                otherwise required by law.
              </li>
              <li>
                We transfer information about you if{' '}
                <span className="font-semibold">Dava Bharti</span> is acquired by or merged with
                another company. In this event, Dava Bharti will notify you before information about
                you is transferred and becomes subject to a different privacy policy.
              </li>
            </ul>
          </section>

          {/* Information Gathering & Usage */}
          <section
            id="info-collection"
            className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm"
          >
            <h2 className="text-xl font-semibold text-neutral-900">
              Information Gathering &amp; Usage
            </h2>
            <p className="mt-3 text-neutral-700">
              When you register for <span className="font-semibold">Dava Bharti</span>, we ask for
              information such as your name, email address, cellphone number, and billing address.
              We use collected information for the following general purposes: product and service
              provision, billing, identification and authentication, service improvement, contact,
              and research.
            </p>
            <div className="mt-4 rounded-xl border border-neutral-200 bg-neutral-50 p-4">
              <p className="text-sm font-medium text-neutral-800">Examples of specific purposes:</p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-neutral-700">
                <li>
                  Mobile numbers for login purposes and to show them on the profile or to contact
                  you.
                </li>
                <li>
                  Email ID to send you transaction and order-related notifications, and to help with
                  resetting passwords and/or login.
                </li>
                <li>Prescription images in some cases as mandated by the law.</li>
              </ul>
            </div>
          </section>

          {/* Cookies */}
          <section
            id="cookies"
            className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm"
          >
            <h2 className="text-xl font-semibold text-neutral-900">Cookies</h2>
            <p className="mt-3 text-neutral-700">
              A cookie is a small amount of data, which often includes an anonymous unique
              identifier, that is sent to your browser from a website’s computers and stored on your
              device.{' '}
              <span className="font-semibold uppercase tracking-wide">Cookies are required</span> to
              use the Dava Bharti service.
            </p>
            <p className="mt-3 text-neutral-700">
              We use cookies to record current session information, but do not use permanent
              cookies. You may be required to log in to your Dava Bharti account after a certain
              period of inactivity to protect your account.
            </p>
          </section>

          {/* Data Storage */}
          <section
            id="data-storage"
            className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm"
          >
            <h2 className="text-xl font-semibold text-neutral-900">Data Storage</h2>
            <p className="mt-3 text-neutral-700">
              Dava Bharti uses third‑party vendors and hosting partners to provide the necessary
              hardware, software, networking, storage, and related technology required to run Dava
              Bharti. Although Dava Bharti owns the code, databases, and all rights to the Dava
              Bharti application,{' '}
              <span className="font-medium">you retain all rights to your data</span>.
            </p>
            <p className="mt-3 text-neutral-700">
              Dava Bharti may disclose personally identifiable information under special
              circumstances, such as to comply with subpoenas or when your actions violate the Terms
              of Service.
            </p>
          </section>

          {/* Changes */}
          <section
            id="changes"
            className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm"
          >
            <h2 className="text-xl font-semibold text-neutral-900">Changes to this Policy</h2>
            <p className="mt-3 text-neutral-700">
              Dava Bharti may periodically update this policy. We will notify you about significant
              changes in the way we treat personal information by sending a notice to the primary
              email address specified in your Dava Bharti primary account holder account or by
              placing a prominent notice on our site.
            </p>
          </section>

          {/* Note on medicines */}
          <section
            id="note"
            className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm"
          >
            <h2 className="text-xl font-semibold text-neutral-900">Important Note on Medicines</h2>
            <p className="mt-3 text-neutral-800">
              We sell only prescribed medicines as per the guidelines given by the Ministry of
              Health, Government of India, against a valid prescription. We do not sell any banned
              or restricted medicines on our website.
            </p>
          </section>

          {/* Contact */}
          <section
            id="contact"
            className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm"
          >
            <h2 className="text-xl font-semibold text-neutral-900">Contact Us</h2>
            <p className="mt-3 text-neutral-700">
              If you have any questions about this Privacy Policy, you can reach us at:
            </p>
            <ul className="mt-2 list-none space-y-1 text-neutral-700">
              <li>
                Email:{' '}
                <a
                  href="mailto:privacy@davabharti.com"
                  className="text-primary underline decoration-dotted underline-offset-4"
                >
                  privacy@davabharti.com
                </a>
              </li>
              <li>
                Support:{' '}
                <a
                  href="mailto:support@davabharti.com"
                  className="text-primary underline decoration-dotted underline-offset-4"
                >
                  support@davabharti.com
                </a>
              </li>
            </ul>
            <div className="mt-6">
              <a
                href="#top"
                className="rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-2 text-sm hover:bg-white"
              >
                Back to top
              </a>
            </div>
          </section>
        </section>
      </main>
    </div>
  );
}
