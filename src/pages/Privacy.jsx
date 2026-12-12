import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { COMPANY_CONTACT_EMAIL } from "@/lib/contact-form";

const LAST_UPDATED = "December 11, 2026";

const EmailLink = () => (
  <a href={`mailto:${COMPANY_CONTACT_EMAIL}`} className="underline hover:text-black">
    {COMPANY_CONTACT_EMAIL}
  </a>
);

const sections = [
  {
    title: "1. Who we are",
    body: (
      <p>
        EasyWritingShop provides academic research and writing support. We are responsible for the
        personal data described in this policy. You can reach us at <EmailLink />.
      </p>
    ),
  },
  {
    title: "2. What we collect",
    body: (
      <>
        <p>
          This website has no user accounts, no database, no cookies and no analytics or
          advertising trackers. We only receive personal data when you send us the{" "}
          <Link to={createPageUrl("Contact")} className="underline hover:text-black">contact form</Link>:
        </p>
        <ul className="list-disc pl-6 space-y-1">
          <li>your full name, email address and phone number;</li>
          <li>your academic level and the service you are interested in;</li>
          <li>the message you write, including anything you choose to tell us about your project.</li>
        </ul>
        <p>Please do not include sensitive information (for example health data) in your message.</p>
      </>
    ),
  },
  {
    title: "3. Why we use it",
    body: (
      <p>
        We use your details only to reply to your request, prepare a quote and, if you decide to
        work with us, deliver the service. The legal basis is taking steps at your request before
        entering into a contract (Article 6(1)(b) GDPR). We never sell your data and never use it
        for marketing without your separate consent.
      </p>
    ),
  },
  {
    title: "4. Who receives it",
    body: (
      <ul className="list-disc pl-6 space-y-1">
        <li>
          <strong>FormSubmit</strong> (formsubmit.co) relays the contact form to our inbox by email.
        </li>
        <li>
          <strong>Our email provider</strong> (Yahoo) stores the messages we receive.
        </li>
        <li>
          <strong>Vercel</strong> hosts this website and, like any web host, processes your IP
          address in short-lived server logs to deliver and protect the site.
        </li>
        <li>
          <strong>Unsplash</strong> serves some images on this site, so your browser connects to
          images.unsplash.com and shares your IP address with it.
        </li>
      </ul>
    ),
  },
  {
    title: "5. International transfers",
    body: (
      <p>
        Some of these providers may process data outside your country, including in the United
        States. Where required, they rely on safeguards such as the European Commission's Standard
        Contractual Clauses.
      </p>
    ),
  },
  {
    title: "6. How long we keep it",
    body: (
      <p>
        We keep your messages only as long as we need them to handle your request and any work that
        follows, and delete them at the latest two years after our last contact, unless the law
        requires us to keep them longer.
      </p>
    ),
  },
  {
    title: "7. Your rights",
    body: (
      <p>
        You can ask us to access, correct or delete your data, to restrict or object to its use, or
        to receive a copy of it. Email <EmailLink /> and we will reply within one month. You also
        have the right to complain to your local data protection authority.
      </p>
    ),
  },
  {
    title: "8. Data stored in your browser",
    body: (
      <p>
        If you switch to the &quot;Desktop Version&quot; display mode, your browser remembers that
        choice in its local storage. It is not personal data, it is never sent to us and you can
        clear it at any time in your browser settings.
      </p>
    ),
  },
  {
    title: "9. Changes",
    body: (
      <p>
        We may update this policy. The date below shows when it last changed.
      </p>
    ),
  },
];

export default function Privacy() {
  return (
    <main className="bg-white">
      <section className="bg-black py-24 lg:py-32">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-3xl">
            <span className="text-sm font-semibold text-gray-400 tracking-widest uppercase">
              Legal
            </span>
            <h1 className="text-4xl md:text-6xl font-bold text-white mt-4 mb-6">Privacy Policy</h1>
            <p className="text-xl text-gray-400 leading-relaxed">
              How we handle the information you send us.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-6 lg:px-12">
          <article className="max-w-3xl space-y-10 text-gray-700 leading-relaxed">
            {sections.map((section) => (
              <section key={section.title} className="space-y-3">
                <h2 className="text-2xl font-bold text-black">{section.title}</h2>
                {section.body}
              </section>
            ))}
            <p className="text-sm text-gray-500">Last updated: {LAST_UPDATED}</p>
          </article>
        </div>
      </section>
    </main>
  );
}
