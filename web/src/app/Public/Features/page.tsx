import {
  ArrowRight,
  Dumbbell,
  Users,
  Apple,
  BarChart3,
  Smartphone,
  Calendar,
  MessageSquare,
  Clock,
  CheckCircle,
} from "lucide-react";

import { Button } from "@/components/ui/button";

export default function FeaturesPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <main className="flex-1">
        {/* Hero Section */}
        <section className="w-full bg-gradient-to-r from-slate-900 to-slate-800 py-20 text-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl">
                  Everything You Need to Succeed as a Fitness Professional
                </h1>
                <p className="mx-auto max-w-[700px] text-gray-200 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Discover how our comprehensive suite of tools can transform
                  your fitness business and help your clients achieve their
                  goals.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Program Builder Feature */}
        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
              <div className="flex flex-col justify-center space-y-4">
                <div className="inline-flex items-center space-x-2 rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                  <Dumbbell className="h-4 w-4" />
                  <span>Program Builder</span>
                </div>
                <h2 className="text-3xl font-bold tracking-tighter md:text-4xl">
                  Create custom workout plans in minutes
                </h2>
                <p className="text-gray-500 md:text-lg">
                  Our intuitive drag-and-drop program builder makes it easy to
                  create personalized workout plans for your clients. Choose
                  from our extensive exercise library or add your own custom
                  exercises.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <CheckCircle className="mr-2 h-5 w-5 text-primary mt-0.5" />
                    <span>
                      Access to 1,000+ pre-built exercises with video
                      demonstrations
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="mr-2 h-5 w-5 text-primary mt-0.5" />
                    <span>
                      Create custom exercise templates with your own videos and
                      instructions
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="mr-2 h-5 w-5 text-primary mt-0.5" />
                    <span>
                      Schedule workouts with flexible periodization options
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="mr-2 h-5 w-5 text-primary mt-0.5" />
                    <span>Save and reuse workout templates to save time</span>
                  </li>
                </ul>
              </div>
              <div className="flex items-center justify-center">
                <div className="relative h-[400px] w-full overflow-hidden rounded-xl shadow-lg">
                  <img
                    src="/placeholder.svg?height=800&width=600&text=Program Builder"
                    alt="Program Builder Interface"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Client Management Feature */}
        <section className="w-full py-12 md:py-24 lg:py-32 bg-gray-50">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
              <div className="flex items-center justify-center order-last lg:order-first">
                <div className="relative h-[400px] w-full overflow-hidden rounded-xl shadow-lg">
                  <img
                    src="/placeholder.svg?height=800&width=600&text=Client Management"
                    alt="Client Management Dashboard"
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="flex flex-col justify-center space-y-4">
                <div className="inline-flex items-center space-x-2 rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                  <Users className="h-4 w-4" />
                  <span>Client Management</span>
                </div>
                <h2 className="text-3xl font-bold tracking-tighter md:text-4xl">
                  Track progress and communicate effortlessly
                </h2>
                <p className="text-gray-500 md:text-lg">
                  Keep all your client information in one place and maintain
                  seamless communication. Monitor adherence, track progress, and
                  adjust programs as needed.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <CheckCircle className="mr-2 h-5 w-5 text-primary mt-0.5" />
                    <span>
                      Comprehensive client profiles with health history and
                      assessment data
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="mr-2 h-5 w-5 text-primary mt-0.5" />
                    <span>
                      Built-in messaging system for direct communication
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="mr-2 h-5 w-5 text-primary mt-0.5" />
                    <span>Automated check-ins and progress updates</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="mr-2 h-5 w-5 text-primary mt-0.5" />
                    <span>
                      Client grouping and tagging for efficient management
                    </span>
                  </li>
                </ul>
                <div className="flex flex-col gap-2 min-[400px]:flex-row pt-2">
                  <Button
                    variant="outline"
                    className="inline-flex items-center"
                  >
                    <Calendar className="mr-2 h-4 w-4" />
                    <span>Scheduling</span>
                  </Button>
                  <Button
                    variant="outline"
                    className="inline-flex items-center"
                  >
                    <MessageSquare className="mr-2 h-4 w-4" />
                    <span>Messaging</span>
                  </Button>
                  <Button
                    variant="outline"
                    className="inline-flex items-center"
                  >
                    <Clock className="mr-2 h-4 w-4" />
                    <span>Check-ins</span>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Nutrition Tracking Feature */}
        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
              <div className="flex flex-col justify-center space-y-4">
                <div className="inline-flex items-center space-x-2 rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                  <Apple className="h-4 w-4" />
                  <span>Nutrition Tracking</span>
                </div>
                <h2 className="text-3xl font-bold tracking-tighter md:text-4xl">
                  Integrated meal planning and logging
                </h2>
                <p className="text-gray-500 md:text-lg">
                  Help your clients achieve their nutrition goals with our
                  comprehensive meal planning and food tracking tools. Create
                  custom meal plans or let clients log their own meals.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <CheckCircle className="mr-2 h-5 w-5 text-primary mt-0.5" />
                    <span>
                      Access to a database of 500,000+ foods with complete
                      nutritional information
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="mr-2 h-5 w-5 text-primary mt-0.5" />
                    <span>
                      Create and assign custom meal plans with macronutrient
                      targets
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="mr-2 h-5 w-5 text-primary mt-0.5" />
                    <span>
                      Recipe builder with automatic nutritional calculation
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="mr-2 h-5 w-5 text-primary mt-0.5" />
                    <span>
                      Barcode scanner for quick food logging in the mobile app
                    </span>
                  </li>
                </ul>
              </div>
              <div className="flex items-center justify-center">
                <div className="relative h-[400px] w-full overflow-hidden rounded-xl shadow-lg">
                  <img
                    src="/placeholder.svg?height=800&width=600&text=Nutrition Tracking"
                    alt="Nutrition Tracking Interface"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Progress Analytics Feature */}
        <section className="w-full py-12 md:py-24 lg:py-32 bg-gray-50">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
              <div className="flex items-center justify-center order-last lg:order-first">
                <div className="relative h-[400px] w-full overflow-hidden rounded-xl shadow-lg">
                  <img
                    src="/placeholder.svg?height=800&width=600&text=Progress Analytics"
                    alt="Progress Analytics Dashboard"
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="flex flex-col justify-center space-y-4">
                <div className="inline-flex items-center space-x-2 rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                  <BarChart3 className="h-4 w-4" />
                  <span>Progress Analytics</span>
                </div>
                <h2 className="text-3xl font-bold tracking-tighter md:text-4xl">
                  Visualize client results with powerful charts
                </h2>
                <p className="text-gray-500 md:text-lg">
                  Track and visualize client progress with our comprehensive
                  analytics tools. Monitor key metrics, identify trends, and
                  make data-driven decisions to optimize client results.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <CheckCircle className="mr-2 h-5 w-5 text-primary mt-0.5" />
                    <span>
                      Customizable dashboards to track the metrics that matter
                      most
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="mr-2 h-5 w-5 text-primary mt-0.5" />
                    <span>
                      Visual progress tracking with before/after photos and
                      measurements
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="mr-2 h-5 w-5 text-primary mt-0.5" />
                    <span>
                      Performance tracking for strength, endurance, and other
                      fitness metrics
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="mr-2 h-5 w-5 text-primary mt-0.5" />
                    <span>
                      Exportable reports to share with clients or for your
                      records
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Mobile App Feature */}
        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
              <div className="flex flex-col justify-center space-y-4">
                <div className="inline-flex items-center space-x-2 rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                  <Smartphone className="h-4 w-4" />
                  <span>Mobile App</span>
                </div>
                <h2 className="text-3xl font-bold tracking-tighter md:text-4xl">
                  Clients can access everything on the go
                </h2>
                <p className="text-gray-500 md:text-lg">
                  Our mobile app makes it easy for clients to access their
                  workout plans, track their nutrition, and communicate with you
                  from anywhere. Available for iOS and Android.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <CheckCircle className="mr-2 h-5 w-5 text-primary mt-0.5" />
                    <span>
                      Workout tracking with exercise videos and instructions
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="mr-2 h-5 w-5 text-primary mt-0.5" />
                    <span>
                      Food logging with barcode scanner and photo recognition
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="mr-2 h-5 w-5 text-primary mt-0.5" />
                    <span>Progress tracking and photo uploads</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="mr-2 h-5 w-5 text-primary mt-0.5" />
                    <span>
                      Push notifications for workout reminders and messages
                    </span>
                  </li>
                </ul>
              </div>
              <div className="flex items-center justify-center">
                <div className="relative h-[500px] w-[250px] overflow-hidden rounded-3xl shadow-lg">
                  <img
                    src="/placeholder.svg?height=1000&width=500&text=Mobile App"
                    alt="Mobile App Interface"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Additional Features Section */}
        <section className="w-full py-12 md:py-24 lg:py-32 bg-gray-50">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
                  Additional Features
                </h2>
                <p className="mx-auto max-w-[700px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  FitConnect Pro comes packed with even more features to help
                  you run your fitness business efficiently.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 py-12 md:grid-cols-2 lg:grid-cols-3">
              <div className="flex flex-col items-center space-y-2 rounded-lg border bg-white p-6 shadow-sm">
                <div className="rounded-full bg-primary/10 p-3">
                  <Calendar className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold">Appointment Scheduling</h3>
                <p className="text-center text-sm text-gray-500">
                  Integrated calendar for booking sessions with clients
                </p>
              </div>
              <div className="flex flex-col items-center space-y-2 rounded-lg border bg-white p-6 shadow-sm">
                <div className="rounded-full bg-primary/10 p-3">
                  <MessageSquare className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold">In-App Messaging</h3>
                <p className="text-center text-sm text-gray-500">
                  Direct communication with clients through secure messaging
                </p>
              </div>
              <div className="flex flex-col items-center space-y-2 rounded-lg border bg-white p-6 shadow-sm">
                <div className="rounded-full bg-primary/10 p-3">
                  <Clock className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold">Automated Check-ins</h3>
                <p className="text-center text-sm text-gray-500">
                  Schedule regular check-ins to monitor client progress
                </p>
              </div>
              <div className="flex flex-col items-center space-y-2 rounded-lg border bg-white p-6 shadow-sm">
                <div className="rounded-full bg-primary/10 p-3">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold">Team Management</h3>
                <p className="text-center text-sm text-gray-500">
                  Manage multiple trainers with different permission levels
                </p>
              </div>
              <div className="flex flex-col items-center space-y-2 rounded-lg border bg-white p-6 shadow-sm">
                <div className="rounded-full bg-primary/10 p-3">
                  <Dumbbell className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold">Exercise Library</h3>
                <p className="text-center text-sm text-gray-500">
                  1,000+ exercises with video demonstrations
                </p>
              </div>
              <div className="flex flex-col items-center space-y-2 rounded-lg border bg-white p-6 shadow-sm">
                <div className="rounded-full bg-primary/10 p-3">
                  <BarChart3 className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold">Business Analytics</h3>
                <p className="text-center text-sm text-gray-500">
                  Track revenue, client retention, and business growth
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="w-full bg-primary py-12 md:py-24 lg:py-32 text-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                  Ready to transform your fitness business?
                </h2>
                <p className="mx-auto max-w-[700px] text-primary-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Join thousands of fitness professionals who are growing their
                  business with FitConnect Pro.
                </p>
              </div>
              <div className="flex flex-col gap-2 min-[400px]:flex-row">
                <Button size="lg" variant="secondary">
                  Get Started Now
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white/10"
                >
                  Schedule a Demo
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
