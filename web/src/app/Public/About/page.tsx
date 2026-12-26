import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl">
                  More Than Software - We're Your Success Partners
                </h1>
                <p className="max-w-[700px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  We're on a mission to transform the fitness industry by
                  empowering fitness professionals with the tools they need to
                  succeed.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 py-12 lg:grid-cols-2">
              <div className="flex flex-col justify-center space-y-4">
                <h2 className="text-2xl font-bold">Our Story</h2>
                <p className="text-gray-500">
                  FitConnect Pro was founded in 2020 by a team of fitness
                  professionals and software engineers who saw a gap in the
                  market. Fitness trainers were using multiple tools to manage
                  their clients, track progress, and create workout plans,
                  leading to inefficiency and frustration.
                </p>
                <p className="text-gray-500">
                  We set out to create a comprehensive platform that would
                  streamline the workflow of fitness professionals, allowing
                  them to focus on what they do best: helping clients achieve
                  their fitness goals.
                </p>
                <p className="text-gray-500">
                  Today, FitConnect Pro is used by thousands of fitness
                  professionals worldwide, from independent personal trainers to
                  large gym chains.
                </p>
              </div>
              <div className="flex items-center justify-center">
                <div className="relative h-[350px] w-full overflow-hidden rounded-xl">
                  <img
                    src="/placeholder.svg?height=700&width=600"
                    alt="Our team"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="w-full bg-gray-50 py-12 md:py-24 lg:py-32">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
                  Our Values
                </h2>
                <p className="max-w-[700px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  These core principles guide everything we do.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 py-12 md:grid-cols-3">
              <div className="flex flex-col items-center space-y-2 rounded-lg border bg-white p-6 shadow-sm">
                <h3 className="text-xl font-bold">Client Success First</h3>
                <p className="text-center text-sm text-gray-500">
                  We measure our success by the success of our clients. If
                  they're growing, we're doing our job right.
                </p>
              </div>
              <div className="flex flex-col items-center space-y-2 rounded-lg border bg-white p-6 shadow-sm">
                <h3 className="text-xl font-bold">Continuous Innovation</h3>
                <p className="text-center text-sm text-gray-500">
                  We're constantly improving our platform based on user feedback
                  and industry trends.
                </p>
              </div>
              <div className="flex flex-col items-center space-y-2 rounded-lg border bg-white p-6 shadow-sm">
                <h3 className="text-xl font-bold">Integrity & Transparency</h3>
                <p className="text-center text-sm text-gray-500">
                  We're honest about what our platform can and can't do, and
                  we're transparent about our pricing.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
                  Meet Our Team
                </h2>
                <p className="max-w-[700px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  The passionate people behind FitConnect Pro.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 py-12 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                <div key={i} className="flex flex-col items-center space-y-2">
                  <div className="relative h-40 w-40 overflow-hidden rounded-full">
                    <img
                      src={`/placeholder.svg?height=160&width=160&text=Team Member ${i}`}
                      alt={`Team member ${i}`}
                      className="object-cover"
                    />
                  </div>
                  <h3 className="text-lg font-bold">Team Member {i}</h3>
                  <p className="text-sm text-gray-500">Position</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="w-full bg-primary py-12 md:py-24 lg:py-32 text-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                  Join Our Team
                </h2>
                <p className="max-w-[700px] text-primary-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  We're always looking for talented individuals to join our
                  mission.
                </p>
              </div>
              <Button size="lg" variant="secondary">
                View Open Positions
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
