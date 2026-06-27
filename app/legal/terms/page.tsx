export default function TermsPage() {
  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10">
      <section className="mx-auto max-w-4xl rounded-2xl bg-white p-6 shadow-sm md:p-10">
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-gray-900">
            Terms of Service
          </h1>
          <p className="mt-3 text-sm text-gray-500">
            Last updated: January 2026
          </p>
        </div>

        <div className="space-y-8 text-gray-700 leading-7">
          <section>
            <h2 className="mb-3 text-xl font-semibold text-gray-900">
              1. Use of Service
            </h2>
            <p>
              By accessing or using our services, you agree to comply with
              these Terms of Service. If you do not agree with these terms, you
              should not use the service.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-gray-900">
              2. User Responsibilities
            </h2>
            <p>
              You are responsible for the accuracy of the information you
              provide, including ticket details, contact information, and
              uploaded files.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-gray-900">
              3. Prohibited Activities
            </h2>
            <p>
              You must not upload malicious files, submit false information,
              attempt unauthorized access, disrupt the service, or misuse the
              support system.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-gray-900">
              4. Account Security
            </h2>
            <p>
              You are responsible for maintaining the confidentiality of your
              account credentials and for all activities performed under your
              account.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-gray-900">
              5. Service Availability
            </h2>
            <p>
              We aim to keep the service available and reliable, but we do not
              guarantee uninterrupted or error-free operation at all times.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-gray-900">
              6. Changes to Terms
            </h2>
            <p>
              We may update these terms from time to time. Continued use of the
              service after changes means you accept the updated terms.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-gray-900">
              7. Contact
            </h2>
            <p>
              If you have any questions about these Terms of Service, please
              contact our support team.
            </p>
          </section>
        </div>
      </section>
    </main>
  );
}
