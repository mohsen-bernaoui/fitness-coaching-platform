import { Check, X, ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function PricingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl">
                  Simple Pricing That Grows With You
                </h1>
                <p className="max-w-[700px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Choose the plan that fits your needs. All plans include core
                  features to help you succeed.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 py-12 lg:grid-cols-3">
              {/* Basic Plan */}
              <div className="flex flex-col rounded-lg border bg-white p-6 shadow-sm">
                <div className="mb-5">
                  <h3 className="text-lg font-bold">Basic</h3>
                  <p className="text-sm text-gray-500">
                    For individual trainers
                  </p>
                </div>
                <div className="mb-5 flex items-baseline">
                  <span className="text-3xl font-bold">$29</span>
                  <span className="text-sm text-gray-500">/month</span>
                </div>
                <ul className="mb-6 space-y-2 text-sm">
                  <li className="flex items-center">
                    <Check className="mr-2 h-4 w-4 text-green-500" />
                    <span>Up to 20 clients</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="mr-2 h-4 w-4 text-green-500" />
                    <span>Program builder</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="mr-2 h-4 w-4 text-green-500" />
                    <span>Basic analytics</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="mr-2 h-4 w-4 text-green-500" />
                    <span>Mobile app access</span>
                  </li>
                  <li className="flex items-center">
                    <X className="mr-2 h-4 w-4 text-gray-300" />
                    <span className="text-gray-500">Team management</span>
                  </li>
                  <li className="flex items-center">
                    <X className="mr-2 h-4 w-4 text-gray-300" />
                    <span className="text-gray-500">Advanced reporting</span>
                  </li>
                  <li className="flex items-center">
                    <X className="mr-2 h-4 w-4 text-gray-300" />
                    <span className="text-gray-500">White labeling</span>
                  </li>
                </ul>
                <Button className="mt-auto">
                  Get Started
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>

              {/* Professional Plan */}
              <div className="flex flex-col rounded-lg border bg-primary p-6 shadow-sm text-white">
                <div className="absolute -mt-10 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-white">
                  Most Popular
                </div>
                <div className="mb-5">
                  <h3 className="text-lg font-bold">Professional</h3>
                  <p className="text-primary-foreground/80">
                    For growing businesses
                  </p>
                </div>
                <div className="mb-5 flex items-baseline">
                  <span className="text-3xl font-bold">$79</span>
                  <span className="text-primary-foreground/80">/month</span>
                </div>
                <ul className="mb-6 space-y-2 text-sm">
                  <li className="flex items-center">
                    <Check className="mr-2 h-4 w-4 text-white" />
                    <span>Up to 100 clients</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="mr-2 h-4 w-4 text-white" />
                    <span>Advanced program builder</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="mr-2 h-4 w-4 text-white" />
                    <span>Comprehensive analytics</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="mr-2 h-4 w-4 text-white" />
                    <span>Mobile app access</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="mr-2 h-4 w-4 text-white" />
                    <span>Team management (up to 5)</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="mr-2 h-4 w-4 text-white" />
                    <span>Advanced reporting</span>
                  </li>
                  <li className="flex items-center">
                    <X className="mr-2 h-4 w-4 text-primary-foreground/50" />
                    <span className="text-primary-foreground/80">
                      White labeling
                    </span>
                  </li>
                </ul>
                <Button variant="secondary" className="mt-auto">
                  Get Started
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>

              {/* Enterprise Plan */}
              <div className="flex flex-col rounded-lg border bg-white p-6 shadow-sm">
                <div className="mb-5">
                  <h3 className="text-lg font-bold">Enterprise</h3>
                  <p className="text-sm text-gray-500">
                    For large organizations
                  </p>
                </div>
                <div className="mb-5 flex items-baseline">
                  <span className="text-3xl font-bold">Custom</span>
                  <span className="text-sm text-gray-500">/month</span>
                </div>
                <ul className="mb-6 space-y-2 text-sm">
                  <li className="flex items-center">
                    <Check className="mr-2 h-4 w-4 text-green-500" />
                    <span>Unlimited clients</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="mr-2 h-4 w-4 text-green-500" />
                    <span>Advanced program builder</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="mr-2 h-4 w-4 text-green-500" />
                    <span>Comprehensive analytics</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="mr-2 h-4 w-4 text-green-500" />
                    <span>Mobile app access</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="mr-2 h-4 w-4 text-green-500" />
                    <span>Unlimited team management</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="mr-2 h-4 w-4 text-green-500" />
                    <span>Advanced reporting</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="mr-2 h-4 w-4 text-green-500" />
                    <span>White labeling</span>
                  </li>
                </ul>
                <Button variant="outline" className="mt-auto">
                  Contact Sales
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* All Plans Include */}
            <div className="mx-auto max-w-3xl py-12">
              <h3 className="mb-6 text-center text-xl font-bold">
                All plans include
              </h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
                <div className="flex items-center space-x-2">
                  <Check className="h-5 w-5 text-green-500" />
                  <span>Client management dashboard</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="h-5 w-5 text-green-500" />
                  <span>Program builder</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="h-5 w-5 text-green-500" />
                  <span>Basic analytics</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="h-5 w-5 text-green-500" />
                  <span>Mobile app access</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="h-5 w-5 text-green-500" />
                  <span>Email support</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="h-5 w-5 text-green-500" />
                  <span>Regular updates</span>
                </div>
              </div>
            </div>

            {/* FAQ */}
            <div className="mx-auto max-w-3xl py-12">
              <h3 className="mb-6 text-center text-xl font-bold">
                Frequently Asked Questions
              </h3>
              <div className="space-y-4">
                <div className="rounded-lg border p-4">
                  <h4 className="font-medium">Can I switch plans later?</h4>
                  <p className="mt-1 text-sm text-gray-500">
                    Yes, you can upgrade or downgrade your plan at any time.
                    Changes will be reflected in your next billing cycle.
                  </p>
                </div>
                <div className="rounded-lg border p-4">
                  <h4 className="font-medium">Is there a free trial?</h4>
                  <p className="mt-1 text-sm text-gray-500">
                    Yes, we offer a 14-day free trial on all plans. No credit
                    card required.
                  </p>
                </div>
                <div className="rounded-lg border p-4">
                  <h4 className="font-medium">
                    What payment methods do you accept?
                  </h4>
                  <p className="mt-1 text-sm text-gray-500">
                    We accept all major credit cards, PayPal, and bank transfers
                    for annual plans.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
