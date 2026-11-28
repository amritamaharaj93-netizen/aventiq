import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Privacy Policy | Aventiq - Software Development & Technology Solutions",
  description: "Learn how Aventiq collects, uses, stores, and protects your personal information.",
}

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-white pt-32 pb-24">
      <div className="container mx-auto px-4 max-w-4xl">
        
        {/* Header */}
        <div className="border-b border-slate-200 pb-8 mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0067D9]/10 text-[#0067D9] text-xs font-bold uppercase tracking-wider mb-4">
            Legal & Compliance
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold text-[#020B1C] tracking-tight mb-4">
            Privacy Policy
          </h1>
          <p className="text-sm font-medium text-slate-500">
            Last Updated: November 28, 2026
          </p>
        </div>

        {/* Content Body */}
        <div className="space-y-10 text-slate-700 leading-relaxed text-base">
          
          {/* Introduction */}
          <div className="bg-slate-50 border border-slate-100 rounded-2xl p-6 md:p-8 space-y-4">
            <p className="text-base md:text-lg font-medium text-[#020B1C]">
              At Aventiq, we respect your privacy and are committed to protecting your personal information. This Privacy Policy explains how we collect, use, store, and protect your information when you visit our website, contact us, or use our software development and technology services.
            </p>
            <p className="text-slate-600">
              By accessing our website, you agree to the practices described in this Privacy Policy.
            </p>
          </div>

          {/* 1. Information We Collect */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-[#020B1C] flex items-center gap-3">
              <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-[#0067D9]/10 text-[#0067D9] text-sm font-extrabold">1</span>
              Information We Collect
            </h2>
            <p>
              We may collect different types of information to provide better services and improve your experience with Aventiq.
            </p>
            
            <div className="pl-4 md:pl-8 space-y-6 mt-4">
              <div>
                <h3 className="text-lg font-bold text-[#020B1C] mb-2">Personal Information</h3>
                <p className="mb-3">When you contact us, submit a project inquiry, or request our services, we may collect:</p>
                <ul className="list-disc pl-5 space-y-1.5 text-slate-600">
                  <li>Full name</li>
                  <li>Email address</li>
                  <li>Phone number</li>
                  <li>Company or organization name</li>
                  <li>Project requirements and business details</li>
                  <li>Any additional information you voluntarily provide.</li>
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-bold text-[#020B1C] mb-2">Technical and Usage Information</h3>
                <p className="mb-3">When you visit our website, certain technical information may be collected automatically, including:</p>
                <ul className="list-disc pl-5 space-y-1.5 text-slate-600">
                  <li>IP address</li>
                  <li>Browser type and version</li>
                  <li>Device information</li>
                  <li>Operating system</li>
                  <li>Pages visited and time spent on our website</li>
                  <li>Website traffic and interaction data.</li>
                </ul>
              </div>
            </div>
          </section>

          {/* 2. How We Use Your Information */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-[#020B1C] flex items-center gap-3">
              <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-[#0067D9]/10 text-[#0067D9] text-sm font-extrabold">2</span>
              How We Use Your Information
            </h2>
            <p>
              Aventiq uses collected information for legitimate business and operational purposes, including:
            </p>
            <ul className="list-disc pl-9 space-y-2 text-slate-600">
              <li>Responding to project inquiries and customer requests.</li>
              <li>Understanding your business and project requirements.</li>
              <li>Providing software development and IT consulting services.</li>
              <li>Communicating project updates, proposals, and service information.</li>
              <li>Improving website functionality, performance, and user experience.</li>
              <li>Maintaining website security and preventing unauthorized activities.</li>
              <li>Meeting applicable legal and regulatory obligations.</li>
            </ul>
            <p className="text-slate-600 italic mt-2 pl-4 border-l-2 border-[#0067D9]">
              We do not use your personal information for purposes unrelated to the services or interactions described in this policy without an appropriate basis.
            </p>
          </section>

          {/* 3. Cookies and Tracking Technologies */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-[#020B1C] flex items-center gap-3">
              <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-[#0067D9]/10 text-[#0067D9] text-sm font-extrabold">3</span>
              Cookies and Tracking Technologies
            </h2>
            <p>
              Our website may use cookies and similar technologies to improve website functionality and understand visitor behavior.
            </p>
            <p className="font-semibold text-[#020B1C]">Cookies may help us:</p>
            <ul className="list-disc pl-9 space-y-1.5 text-slate-600">
              <li>Remember user preferences.</li>
              <li>Understand website traffic and visitor activity.</li>
              <li>Improve website performance.</li>
              <li>Analyze how visitors interact with our content.</li>
            </ul>
            <p className="text-slate-600">
              You can manage or disable cookies through your browser settings. Please note that disabling certain cookies may affect some website features.
            </p>
          </section>

          {/* 4. Sharing and Disclosure of Information */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-[#020B1C] flex items-center gap-3">
              <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-[#0067D9]/10 text-[#0067D9] text-sm font-extrabold">4</span>
              Sharing and Disclosure of Information
            </h2>
            <p className="font-medium text-[#020B1C]">
              Aventiq does not sell or rent your personal information to third parties.
            </p>
            <p>However, we may share information in limited circumstances, such as:</p>
            <ul className="list-disc pl-9 space-y-2 text-slate-600">
              <li><strong className="text-[#020B1C]">Service Providers:</strong> With trusted third-party providers who assist with website hosting, analytics, communication, and business operations.</li>
              <li><strong className="text-[#020B1C]">Legal Requirements:</strong> When disclosure is required by applicable law, regulation, or legal process.</li>
              <li><strong className="text-[#020B1C]">Business Protection:</strong> When necessary to protect our rights, property, website, or users.</li>
              <li><strong className="text-[#020B1C]">Business Transfers:</strong> In connection with a merger, acquisition, restructuring, or transfer of business assets.</li>
            </ul>
            <p className="text-slate-600">
              Any sharing of information will be limited to what is reasonably necessary for the relevant purpose.
            </p>
          </section>

          {/* 5. Data Security */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-[#020B1C] flex items-center gap-3">
              <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-[#0067D9]/10 text-[#0067D9] text-sm font-extrabold">5</span>
              Data Security
            </h2>
            <p>
              We take reasonable technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, loss, or misuse.
            </p>
            <p className="font-semibold text-[#020B1C]">Our security practices may include:</p>
            <ul className="list-disc pl-9 space-y-1.5 text-slate-600">
              <li>Secure website connections using HTTPS.</li>
              <li>Access restrictions for sensitive information.</li>
              <li>Appropriate data protection procedures.</li>
              <li>Regular monitoring and maintenance of website systems.</li>
            </ul>
            <p className="text-slate-600">
              Although we work to protect your information, no method of internet transmission or electronic storage is completely secure. Therefore, we cannot guarantee absolute security.
            </p>
          </section>

          {/* 6. Data Retention */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-[#020B1C] flex items-center gap-3">
              <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-[#0067D9]/10 text-[#0067D9] text-sm font-extrabold">6</span>
              Data Retention
            </h2>
            <p>
              We retain personal information only for as long as necessary to fulfill the purposes described in this Privacy Policy, including responding to inquiries, providing services, maintaining business records, and meeting legal obligations.
            </p>
            <p className="text-slate-600">
              When information is no longer required, we take reasonable steps to delete or securely dispose of it, subject to applicable legal requirements.
            </p>
          </section>

          {/* 7. Third-Party Websites and Services */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-[#020B1C] flex items-center gap-3">
              <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-[#0067D9]/10 text-[#0067D9] text-sm font-extrabold">7</span>
              Third-Party Websites and Services
            </h2>
            <p>
              Our website may contain links to third-party websites, platforms, or services.
            </p>
            <p className="text-slate-600">
              Aventiq is not responsible for the privacy practices, content, or security of external websites. We encourage visitors to review the privacy policies of third-party websites before sharing personal information with them.
            </p>
          </section>

          {/* 8. Your Privacy Rights */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-[#020B1C] flex items-center gap-3">
              <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-[#0067D9]/10 text-[#0067D9] text-sm font-extrabold">8</span>
              Your Privacy Rights
            </h2>
            <p>
              Depending on applicable privacy laws, you may have certain rights regarding your personal information, including:
            </p>
            <ul className="list-disc pl-9 space-y-1.5 text-slate-600">
              <li>Requesting access to your personal information.</li>
              <li>Requesting correction of inaccurate information.</li>
              <li>Requesting deletion of personal information, where applicable.</li>
              <li>Withdrawing consent where processing is based on consent.</li>
              <li>Requesting information about how your personal data is used.</li>
              <li>Raising concerns about the handling of your information.</li>
            </ul>
            <p className="text-slate-600">
              To exercise these rights, please contact us using the contact details provided below.
            </p>
          </section>

          {/* 9. Children's Privacy */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-[#020B1C] flex items-center gap-3">
              <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-[#0067D9]/10 text-[#0067D9] text-sm font-extrabold">9</span>
              Children&apos;s Privacy
            </h2>
            <p>
              Our website and services are primarily intended for businesses, organizations, and individuals seeking technology solutions.
            </p>
            <p className="text-slate-600">
              We do not knowingly collect personal information from children without appropriate consent where required by applicable law. If you believe that a child has provided personal information to us inappropriately, please contact us so that we can review and take appropriate action.
            </p>
          </section>

          {/* 10. Changes to This Privacy Policy */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-[#020B1C] flex items-center gap-3">
              <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-[#0067D9]/10 text-[#0067D9] text-sm font-extrabold">10</span>
              Changes to This Privacy Policy
            </h2>
            <p>
              Aventiq may update this Privacy Policy from time to time to reflect changes in our business practices, technology, or applicable legal requirements.
            </p>
            <p className="text-slate-600">
              Any updates will be published on this page along with the revised &ldquo;Last Updated&rdquo; date. We encourage visitors to review this page periodically.
            </p>
          </section>

          {/* 11. Contact Us */}
          <section className="space-y-4 pt-6 border-t border-slate-200">
            <h2 className="text-2xl font-bold text-[#020B1C] flex items-center gap-3">
              <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-[#0067D9]/10 text-[#0067D9] text-sm font-extrabold">11</span>
              Contact Us
            </h2>
            <p>
              If you have any questions, concerns, or requests regarding this Privacy Policy or the way we handle your personal information, please contact our team.
            </p>
            
            <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-6 md:p-8 space-y-3 mt-4">
              <h3 className="text-lg font-bold text-[#020B1C]">
                Aventiq – Software Development &amp; Technology Solutions
              </h3>
              <div className="space-y-2 text-slate-600 text-sm md:text-base">
                <p>
                  <strong className="text-[#020B1C]">Email:</strong>{" "}
                  <a href="mailto:aventiq34@gmail.com" className="text-[#0067D9] hover:underline font-medium">
                    aventiq34@gmail.com
                  </a>
                </p>
                <p>
                  <strong className="text-[#020B1C]">Website:</strong>{" "}
                  <Link href="/" className="text-[#0067D9] hover:underline font-medium">
                    https://aventiq.com
                  </Link>
                </p>
                <p>
                  <strong className="text-[#020B1C]">Phone:</strong>{" "}
                  <a href="tel:8239988743" className="text-[#0067D9] hover:underline font-medium">
                    +91 8239988743
                  </a>
                </p>
                <p>
                  <strong className="text-[#020B1C]">Address:</strong>{" "}
                  Kokar, Ranchi, Jharkhand, India
                </p>
              </div>
            </div>

            <p className="text-slate-600 mt-4">
              We will make reasonable efforts to review and respond to your privacy-related requests.
            </p>
          </section>

        </div>
      </div>
    </div>
  )
}
