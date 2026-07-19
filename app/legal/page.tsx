import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function LegalPage() {
  return (
    <main className="w-full md:items-center md:justify-center bg-black/[0.96] antialiased bg-grid-white/[0.02] relative overflow-hidden p-10">
      <Navbar />

      <section className="container-edge pt-16 pb-16 md:pt-24 md:pb-20">
        <div className="max-w-2xl pl-10">
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-10 bg-gold/60" />
            <span className="eyebrow">Legal</span>
          </div>
          <h1 className="font-display text-4xl font-semibold leading-[1.08] tracking-tight text-bone md:text-6xl">
            Terms &amp; policies.
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-bone/60">
            The terms that govern this website and how we handle the
            information you share with us — written in plain language, not
            boilerplate padding.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-bone/40">
            Last updated: July 2026. This page covers use of{" "}
            <span className="font-mono">custosstator.com</span> and enquiries
            made through it. Client engagements are governed separately by a
            signed Service Agreement.
          </p>
        </div>
      </section>

      <section className="border-t border-white/10">
        <div className="container-edge py-16 md:py-20">
          <Accordion type="single" collapsible className="mx-auto max-w-3xl">
            {/* ---------------------------------------------------------- */}
            {/* TERMS OF SERVICE                                          */}
            {/* ---------------------------------------------------------- */}
            <AccordionItem value="terms">
              <AccordionTrigger className="text-left text-lg text-bone hover:text-gold">
                Terms of Service
              </AccordionTrigger>
              <AccordionContent className="space-y-5 text-bone/60">
                <div>
                  <h3 className="font-display text-base font-semibold text-bone">
                    1. Acceptance of terms
                  </h3>
                  <p className="mt-2 leading-relaxed">
                    By using this website or submitting an enquiry through it,
                    you agree to these terms. If you don&apos;t agree with them,
                    please don&apos;t use the site — you&apos;re welcome to reach
                    Custos Stator Technologies (&quot;Custos Stator,&quot;
                    &quot;we,&quot; &quot;us&quot;) directly instead.
                  </p>
                </div>

                <div>
                  <h3 className="font-display text-base font-semibold text-bone">
                    2. What this site is for
                  </h3>
                  <p className="mt-2 leading-relaxed">
                    This website describes our services, shows past work, and
                    lets you get in touch. Nothing on it constitutes a binding
                    quote, offer, or contract. Actual project work — scope,
                    pricing, timelines, IP ownership, payment terms — is
                    governed exclusively by a separate, signed Service
                    Agreement between you and Custos Stator.
                  </p>
                </div>

                <div>
                  <h3 className="font-display text-base font-semibold text-bone">
                    3. Intellectual property on this site
                  </h3>
                  <p className="mt-2 leading-relaxed">
                    The design, copy, and code of this website belong to
                    Custos Stator, except where a project shown here is
                    displayed with a client&apos;s permission — in which case
                    that project remains the client&apos;s property. Nothing here
                    grants you a license to copy, resell, or reuse our site
                    content.
                  </p>
                </div>

                <div>
                  <h3 className="font-display text-base font-semibold text-bone">
                    4. No warranties
                  </h3>
                  <p className="mt-2 leading-relaxed">
                    This site and its content are provided &quot;as is,&quot;
                    without warranties of any kind, express or implied,
                    including accuracy, availability, or fitness for a
                    particular purpose. We update it periodically but don&apos;t
                    guarantee it&apos;s error-free at any given moment.
                  </p>
                </div>

                <div>
                  <h3 className="font-display text-base font-semibold text-bone">
                    5. Limitation of liability
                  </h3>
                  <p className="mt-2 leading-relaxed">
                    To the fullest extent permitted under the laws of Kenya,
                    Custos Stator will not be liable for any indirect,
                    incidental, or consequential loss arising from your use of
                    this website. Where liability can&apos;t be excluded by law,
                    it&apos;s limited to the minimum extent the law allows.
                    Liability arising from actual client engagements is
                    addressed separately in each Service Agreement.
                  </p>
                </div>

                <div>
                  <h3 className="font-display text-base font-semibold text-bone">
                    6. Third-party links
                  </h3>
                  <p className="mt-2 leading-relaxed">
                    Where this site links out (client sites, socials,
                    scheduling tools), we don&apos;t control and aren&apos;t
                    responsible for the content or practices of those third
                    parties.
                  </p>
                </div>

                <div>
                  <h3 className="font-display text-base font-semibold text-bone">
                    7. Governing law
                  </h3>
                  <p className="mt-2 leading-relaxed">
                    These terms are governed by the laws of Kenya. Any dispute
                    arising from use of this website falls under the
                    jurisdiction of the courts of Nairobi, without prejudice
                    to any dispute-resolution clause in a signed Service
                    Agreement, which takes precedence for engagement-related
                    matters.
                  </p>
                </div>

                <div>
                  <h3 className="font-display text-base font-semibold text-bone">
                    8. Changes to these terms
                  </h3>
                  <p className="mt-2 leading-relaxed">
                    We may update these terms as the business or applicable
                    law changes. The &quot;last updated&quot; date above reflects
                    the most recent revision.
                  </p>
                </div>
              </AccordionContent>
            </AccordionItem>

            {/* ---------------------------------------------------------- */}
            {/* PRIVACY POLICY                                            */}
            {/* ---------------------------------------------------------- */}
            <AccordionItem value="privacy">
              <AccordionTrigger className="text-left text-lg text-bone hover:text-gold">
                Privacy Policy
              </AccordionTrigger>
              <AccordionContent className="space-y-5 text-bone/60">
                <div>
                  <h3 className="font-display text-base font-semibold text-bone">
                    1. Information we collect
                  </h3>
                  <p className="mt-2 leading-relaxed">
                    When you use our contact form or book a call, we collect
                    what you provide directly — name, email, company, job
                    title, and the details of your enquiry. We also collect
                    basic website analytics (pages visited, general location
                    at a country/city level, device type) to understand how
                    the site is used.
                  </p>
                </div>

                <div>
                  <h3 className="font-display text-base font-semibold text-bone">
                    2. How we use it
                  </h3>
                  <p className="mt-2 leading-relaxed">
                    Solely to respond to your enquiry, scope potential work,
                    and — only with your explicit agreement via the contact
                    form&apos;s checkbox — follow up about it. We don&apos;t sell
                    your data, and we don&apos;t use it for purposes unrelated to
                    why you gave it to us.
                  </p>
                </div>

                <div>
                  <h3 className="font-display text-base font-semibold text-bone">
                    3. Legal basis
                  </h3>
                  <p className="mt-2 leading-relaxed">
                    We process personal data in line with Kenya&apos;s{" "}
                    <span className="text-bone/80">
                      Data Protection Act, 2019
                    </span>{" "}
                    and its regulations, on the basis of your consent when you
                    submit an enquiry, or our legitimate interest in
                    responding to it. For clients or contacts outside Kenya,
                    our practices are additionally informed by internationally
                    recognized principles such as those underpinning the EU
                    General Data Protection Regulation (GDPR) — purpose
                    limitation, data minimization, and a right to erasure —
                    though we don&apos;t claim formal certification under any
                    foreign framework.
                  </p>
                </div>

                <div>
                  <h3 className="font-display text-base font-semibold text-bone">
                    4. Who we share it with
                  </h3>
                  <p className="mt-2 leading-relaxed">
                    We don&apos;t sell or rent your data. It may pass through
                    infrastructure providers that keep this site and our
                    inbox running — hosting, email delivery, scheduling, and
                    analytics tools — solely as needed to operate the
                    service, under their own data-handling terms.
                  </p>
                </div>

                <div>
                  <h3 className="font-display text-base font-semibold text-bone">
                    5. Where it&apos;s stored
                  </h3>
                  <p className="mt-2 leading-relaxed">
                    Some infrastructure we use is hosted outside Kenya. Where
                    that&apos;s the case, we rely on providers with recognized
                    security practices, and we don&apos;t transfer your data
                    anywhere beyond what&apos;s needed to run the site and
                    respond to you.
                  </p>
                </div>

                <div>
                  <h3 className="font-display text-base font-semibold text-bone">
                    6. Retention
                  </h3>
                  <p className="mt-2 leading-relaxed">
                    We keep enquiry data only as long as it&apos;s relevant to a
                    potential or ongoing engagement, or as required to meet
                    our own legal and accounting obligations, whichever is
                    longer. You can ask us to delete it sooner at any time.
                  </p>
                </div>

                <div>
                  <h3 className="font-display text-base font-semibold text-bone">
                    7. Your rights
                  </h3>
                  <p className="mt-2 leading-relaxed">
                    You can ask us what data we hold about you, request a
                    correction, ask us to delete it, or withdraw consent to
                    being contacted — at any time, with no cost. Reach out
                    using the contact details below and we&apos;ll act on it
                    within a reasonable time.
                  </p>
                </div>

                <div>
                  <h3 className="font-display text-base font-semibold text-bone">
                    8. Cookies &amp; analytics
                  </h3>
                  <p className="mt-2 leading-relaxed">
                    This site uses minimal, privacy-respecting analytics to
                    understand traffic patterns. We don&apos;t use tracking
                    cookies for advertising, and we don&apos;t sell browsing data
                    to third parties.
                  </p>
                </div>

                <div>
                  <h3 className="font-display text-base font-semibold text-bone">
                    9. Children&apos;s privacy
                  </h3>
                  <p className="mt-2 leading-relaxed">
                    This site is intended for businesses and professionals.
                    It&apos;s not directed at children, and we don&apos;t knowingly
                    collect data from anyone under 18.
                  </p>
                </div>

                <div>
                  <h3 className="font-display text-base font-semibold text-bone">
                    10. Changes to this policy
                  </h3>
                  <p className="mt-2 leading-relaxed">
                    We&apos;ll update the date at the top of this page whenever
                    this policy changes materially.
                  </p>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      <Footer />
    </main>
  );
}