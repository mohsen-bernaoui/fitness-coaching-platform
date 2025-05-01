import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function FAQPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl">
                  Your Questions, Answered
                </h1>
                <p className="max-w-[700px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Find answers to commonly asked questions about FitConnect Pro.
                </p>
              </div>
            </div>
            <div className="mx-auto max-w-3xl py-12">
              <div className="space-y-8">
                <div>
                  <h2 className="mb-4 text-xl font-bold">Account Setup</h2>
                  <div className="space-y-4">
                    <div className="rounded-lg border p-4">
                      <h3 className="font-medium">
                        How do I create an account?
                      </h3>
                      <p className="mt-1 text-sm text-gray-500">
                        You can create an account by clicking the "Get Started"
                        button on our homepage and following the registration
                        process. You'll need to provide your email address and
                        create a password.
                      </p>
                    </div>
                    <div className="rounded-lg border p-4">
                      <h3 className="font-medium">
                        Can I have multiple user accounts for my team?
                      </h3>
                      <p className="mt-1 text-sm text-gray-500">
                        Yes, our Professional and Enterprise plans include team
                        management features that allow you to create accounts
                        for team members with different permission levels.
                      </p>
                    </div>
                    <div className="rounded-lg border p-4">
                      <h3 className="font-medium">
                        How do I reset my password?
                      </h3>
                      <p className="mt-1 text-sm text-gray-500">
                        You can reset your password by clicking the "Forgot
                        password" link on the login page. We'll send you an
                        email with instructions to reset your password.
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <h2 className="mb-4 text-xl font-bold">Billing Questions</h2>
                  <div className="space-y-4">
                    <div className="rounded-lg border p-4">
                      <h3 className="font-medium">
                        What payment methods do you accept?
                      </h3>
                      <p className="mt-1 text-sm text-gray-500">
                        We accept all major credit cards (Visa, Mastercard,
                        American Express) and PayPal. For annual Enterprise
                        plans, we also accept bank transfers.
                      </p>
                    </div>
                    <div className="rounded-lg border p-4">
                      <h3 className="font-medium">
                        Can I change my plan later?
                      </h3>
                      <p className="mt-1 text-sm text-gray-500">
                        Yes, you can upgrade or downgrade your plan at any time
                        from your account settings. Changes will be reflected in
                        your next billing cycle.
                      </p>
                    </div>
                    <div className="rounded-lg border p-4">
                      <h3 className="font-medium">Do you offer refunds?</h3>
                      <p className="mt-1 text-sm text-gray-500">
                        We offer a 14-day money-back guarantee for all new
                        subscriptions. If you're not satisfied with our service,
                        contact our support team within 14 days of your purchase
                        for a full refund.
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <h2 className="mb-4 text-xl font-bold">Client Onboarding</h2>
                  <div className="space-y-4">
                    <div className="rounded-lg border p-4">
                      <h3 className="font-medium">
                        How do I add clients to my account?
                      </h3>
                      <p className="mt-1 text-sm text-gray-500">
                        You can add clients by going to the "Clients" section in
                        your dashboard and clicking "Add New Client." You'll
                        need to enter their name and email address. They'll
                        receive an invitation to join your platform.
                      </p>
                    </div>
                    <div className="rounded-lg border p-4">
                      <h3 className="font-medium">
                        Can clients access the platform without creating an
                        account?
                      </h3>
                      <p className="mt-1 text-sm text-gray-500">
                        No, clients need to create an account to access their
                        workout plans, track progress, and communicate with you.
                        The account creation process is simple and only takes a
                        few minutes.
                      </p>
                    </div>
                    <div className="rounded-lg border p-4">
                      <h3 className="font-medium">
                        Is there a limit to how many clients I can add?
                      </h3>
                      <p className="mt-1 text-sm text-gray-500">
                        The number of clients you can add depends on your plan.
                        The Basic plan allows up to 20 clients, the Professional
                        plan allows up to 100 clients, and the Enterprise plan
                        has unlimited clients.
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <h2 className="mb-4 text-xl font-bold">
                    Technical Requirements
                  </h2>
                  <div className="space-y-4">
                    <div className="rounded-lg border p-4">
                      <h3 className="font-medium">
                        What devices can I use FitConnect Pro on?
                      </h3>
                      <p className="mt-1 text-sm text-gray-500">
                        FitConnect Pro works on any device with a web browser,
                        including desktops, laptops, tablets, and smartphones.
                        We also have dedicated mobile apps for iOS and Android.
                      </p>
                    </div>
                    <div className="rounded-lg border p-4">
                      <h3 className="font-medium">
                        Do I need to install any software?
                      </h3>
                      <p className="mt-1 text-sm text-gray-500">
                        No, FitConnect Pro is a web-based platform that doesn't
                        require any software installation. For the best mobile
                        experience, we recommend downloading our mobile app.
                      </p>
                    </div>
                    <div className="rounded-lg border p-4">
                      <h3 className="font-medium">
                        Can I use FitConnect Pro offline?
                      </h3>
                      <p className="mt-1 text-sm text-gray-500">
                        Our mobile app has limited offline functionality,
                        allowing clients to view their workout plans without an
                        internet connection. However, most features require an
                        internet connection to sync data.
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <h2 className="mb-4 text-xl font-bold">Data Security</h2>
                  <div className="space-y-4">
                    <div className="rounded-lg border p-4">
                      <h3 className="font-medium">How is my data protected?</h3>
                      <p className="mt-1 text-sm text-gray-500">
                        We use industry-standard encryption to protect your
                        data. All information is transmitted over secure HTTPS
                        connections and stored in encrypted databases. We also
                        perform regular security audits.
                      </p>
                    </div>
                    <div className="rounded-lg border p-4">
                      <h3 className="font-medium">
                        Who owns the data I input into FitConnect Pro?
                      </h3>
                      <p className="mt-1 text-sm text-gray-500">
                        You retain ownership of all data you input into
                        FitConnect Pro. We do not sell or share your data with
                        third parties without your consent.
                      </p>
                    </div>
                    <div className="rounded-lg border p-4">
                      <h3 className="font-medium">
                        Can I export my data if I decide to leave?
                      </h3>
                      <p className="mt-1 text-sm text-gray-500">
                        Yes, you can export all your data in standard formats
                        (CSV, PDF) at any time from your account settings. This
                        includes client information, workout plans, and progress
                        data.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mx-auto max-w-3xl py-12 text-center">
              <h2 className="mb-4 text-xl font-bold">Still have questions?</h2>
              <p className="mb-6 text-gray-500">
                Our support team is here to help. Contact us and we'll get back
                to you as soon as possible.
              </p>
              <Button size="lg">
                Contact Support
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
