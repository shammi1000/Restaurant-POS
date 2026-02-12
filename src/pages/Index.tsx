import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Smartphone, BarChart3, QrCode, CalendarCheck } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnimatedSection from "@/components/AnimatedSection";
import heroImage from "@/assets/hero-pos.jpg";
import featureOrdering from "@/assets/feature-ordering.jpg";
import featureInventory from "@/assets/feature-inventory.jpg";
import featureQr from "@/assets/feature-qr.jpg";

const stats = [
  { value: "10K+", label: "Restaurants" },
  { value: "50M+", label: "Orders Processed" },
  { value: "99.9%", label: "Uptime" },
  { value: "4.9★", label: "Rating" },
];

const features = [
  {
    icon: Smartphone,
    title: "Mobile POS",
    desc: "Take orders tableside with our intuitive mobile interface. Works on any device.",
  },
  {
    icon: BarChart3,
    title: "Smart Inventory",
    desc: "Real-time tracking with automated alerts. Never run out of key ingredients.",
  },
  {
    icon: CalendarCheck,
    title: "Reservations",
    desc: "Seamless booking system with table management and waitlist automation.",
  },
  {
    icon: QrCode,
    title: "QR Ordering",
    desc: "Let guests scan, browse, and order from their phones. Contactless & fast.",
  },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden pt-32 pb-20 md:pt-44 md:pb-32">
        <div className="absolute inset-0 bg-gradient-dark" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[120px]" />

        <div className="container relative mx-auto px-6">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="mb-6 inline-block rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-medium text-primary">
                #1 Restaurant POS System
              </span>
              <h1 className="mb-6 font-serif text-5xl font-bold leading-tight text-foreground md:text-7xl">
                Your Restaurant,{" "}
                <span className="text-gradient-gold">Reimagined</span>
              </h1>
              <p className="mb-8 max-w-lg text-lg leading-relaxed text-muted-foreground">
                A powerful mobile POS with inventory management, table reservations,
                and QR ordering — all in one elegant system.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/contact"
                  className="group flex items-center gap-2 rounded-lg bg-gradient-gold px-7 py-3.5 font-semibold text-primary-foreground transition-all duration-300 hover:shadow-gold"
                >
                  Start Free Trial
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/features"
                  className="rounded-lg border border-border px-7 py-3.5 font-semibold text-foreground transition-all duration-200 hover:border-primary/50 hover:bg-secondary"
                >
                  See Features
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="glow-gold rounded-2xl overflow-hidden">
                <img
                  src={heroImage}
                  alt="RestoPOS tablet on restaurant counter"
                  className="w-full rounded-2xl"
                />
              </div>
              <div className="absolute -bottom-4 -left-4 rounded-xl border border-border bg-card p-4 shadow-2xl">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/20">
                    <BarChart3 className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Today's Revenue</p>
                    <p className="font-serif text-lg font-bold text-foreground">$12,847</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-border/50 bg-card/50 py-12">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat, i) => (
              <AnimatedSection key={stat.label} delay={i * 0.1} className="text-center">
                <p className="font-serif text-3xl font-bold text-gradient-gold md:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 md:py-32">
        <div className="container mx-auto px-6">
          <AnimatedSection className="mx-auto mb-16 max-w-2xl text-center">
            <span className="mb-4 inline-block text-sm font-medium text-primary">
              Everything You Need
            </span>
            <h2 className="mb-4 font-serif text-4xl font-bold text-foreground md:text-5xl">
              Built for Modern Restaurants
            </h2>
            <p className="text-muted-foreground">
              From quick-service to fine dining, RestoPOS adapts to your workflow.
            </p>
          </AnimatedSection>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {features.map((f, i) => (
              <AnimatedSection key={f.title} delay={i * 0.1}>
                <div className="group h-full rounded-xl border border-border/50 bg-card p-6 transition-all duration-300 hover:border-primary/30 hover:shadow-gold">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 transition-colors group-hover:bg-primary/20">
                    <f.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="mb-2 font-serif text-xl font-semibold text-foreground">
                    {f.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {f.desc}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Showcase */}
      <section className="py-24 md:py-32 bg-card/30">
        <div className="container mx-auto px-6 space-y-24">
          {[
            {
              img: featureOrdering,
              title: "Tableside Ordering Made Effortless",
              desc: "Waitstaff can take orders directly at the table, send to kitchen instantly, and split checks with a tap. No more running back and forth.",
              reverse: false,
            },
            {
              img: featureInventory,
              title: "Inventory That Thinks Ahead",
              desc: "AI-powered stock predictions, automatic supplier orders, and waste tracking. Know exactly what you have and what you'll need.",
              reverse: true,
            },
            {
              img: featureQr,
              title: "QR Menus Your Guests Will Love",
              desc: "Beautiful digital menus with photos, allergen info, and instant ordering. Boost average order value by 23% with smart suggestions.",
              reverse: false,
            },
          ].map((item, i) => (
            <AnimatedSection key={item.title}>
              <div
                className={`grid items-center gap-12 lg:grid-cols-2 ${
                  item.reverse ? "lg:direction-rtl" : ""
                }`}
              >
                <div className={item.reverse ? "lg:order-2" : ""}>
                  <h3 className="mb-4 font-serif text-3xl font-bold text-foreground md:text-4xl">
                    {item.title}
                  </h3>
                  <p className="mb-6 text-lg leading-relaxed text-muted-foreground">
                    {item.desc}
                  </p>
                  <Link
                    to="/features"
                    className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
                  >
                    Learn more <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
                <div className={item.reverse ? "lg:order-1" : ""}>
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full rounded-xl border border-border/50 shadow-2xl"
                  />
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 md:py-32">
        <div className="container mx-auto px-6">
          <AnimatedSection>
            <div className="relative overflow-hidden rounded-2xl border border-primary/20 bg-card p-12 text-center md:p-20">
              <div className="absolute inset-0 bg-primary/5" />
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[400px] rounded-full bg-primary/10 blur-[100px]" />
              <div className="relative">
                <h2 className="mb-4 font-serif text-4xl font-bold text-foreground md:text-5xl">
                  Ready to Transform Your Restaurant?
                </h2>
                <p className="mx-auto mb-8 max-w-md text-muted-foreground">
                  Join thousands of restaurants already using RestoPOS. Start your free 30-day trial today.
                </p>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-gold px-8 py-4 font-semibold text-primary-foreground transition-all duration-300 hover:shadow-gold"
                >
                  Get Started Free <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
