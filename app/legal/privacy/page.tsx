export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10">
      <section className="mx-auto max-w-4xl rounded-2xl bg-white p-6 shadow-sm md:p-10">
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-gray-900">
            Privacy Policy
          </h1>
          <p className="mt-3 text-sm text-gray-500">
            Last updated: January 2026
          </p>
        </div>

        <div className="space-y-8 text-gray-700 leading-7">
          <section>
            <h2 className="mb-3 text-xl font-semibold text-gray-900">
              1. Information We Collect
            </h2>
            <p>
              We may collect information such as your name, email address,
              account details, submitted tickets, uploaded attachments, and
              technical information related to your device and browser.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-gray-900">
              2. How We Use Your Information
            </h2>
            <p>
              We use your information to provide support services, manage user
              accounts, process submitted tickets, improve our platform, and
              maintain security.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-gray-900">
              3. File Uploads and Attachments
            </h2>
            <p>
              If you upload images or attachments through the ticket system,
              those files may be stored and used only for reviewing and
              resolving your support request.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-gray-900">
              4. Data Protection
            </h2>
            <p>
              We apply reasonable technical and organizational measures to
              protect your data from unauthorized access, loss, misuse, or
              disclosure.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-gray-900">
              5. Data Sharing
            </h2>
            <p>
              We do not sell your personal information. We may share data only
              when required by law, necessary for service operation, or needed
              to protect our legal rights.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-gray-900">
              6. Data Retention
            </h2>
            <p>
              We retain your information only as long as necessary to provide
              services, comply with legal obligations, resolve disputes, and
              enforce our agreements.
            </p>
          </section>
        </div>
      </section>
    </main>
  );
}
