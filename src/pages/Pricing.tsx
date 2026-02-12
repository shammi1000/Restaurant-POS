import { Check } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnimatedSection from "@/components/AnimatedSection";

const plans = [
  {
    name: "Starter",
    price: "$49",
    period: "/mo",
    desc: "Perfect for small cafés and food trucks.",
    features: ["1 Terminal", "Basic POS", "QR Menu", "Email Support", "Monthly Reports"],
    highlighted: false,
  },
  {
    name: "Professional",
    price: "$129",
    period: "/mo",
    desc: "For growing restaurants with multiple tables.",
    features: ["5 Terminals", "Full POS + Inventory", "QR Ordering", "Reservations", "Real-time Analytics", "Priority Support", "Kitchen Display"],
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    desc: "For chains and high-volume operations.",
    features: ["Unlimited Terminals", "Multi-location", "API Access", "Custom Integrations", "Dedicated Manager", "SLA Guarantee", "White-label Option"],
    highlighted: false,
  },
];

const Pricing = () => (
  <div className="min-h-screen bg-background">
    <Navbar />

    <section className="pt-32 pb-20 md:pt-44">
      <div className="container mx-auto px-6">
        <AnimatedSection className="mx-auto max-w-3xl text-center">
          <span className="mb-4 inline-block text-sm font-medium text-primary">Pricing</span>
          <h1 className="mb-6 font-serif text-5xl font-bold text-foreground md:text-6xl">
            Simple, <span className="text-gradient-gold">Transparent</span> Pricing
          </h1>
          <p className="text-lg text-muted-foreground">
            No hidden fees. No long-term contracts. Cancel anytime.
          </p>
        </AnimatedSection>
      </div>
    </section>

    <section className="pb-32">
      <div className="container mx-auto px-6">
        <div className="grid gap-8 md:grid-cols-3">
          {plans.map((plan, i) => (
            <AnimatedSection key={plan.name} delay={i * 0.15}>
              <div
                className={`relative h-full rounded-2xl border p-8 transition-all duration-300 ${
                  plan.highlighted
                    ? "border-primary/50 bg-card shadow-gold"
                    : "border-border/50 bg-card hover:border-primary/20"
                }`}
              >
                {plan.highlighted && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-gold px-4 py-1 text-xs font-bold text-primary-foreground">
                    Most Popular
                  </span>
                )}
                <h3 className="font-serif text-2xl font-bold text-foreground">{plan.name}</h3>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="font-serif text-5xl font-bold text-gradient-gold">{plan.price}</span>
                  <span className="text-muted-foreground">{plan.period}</span>
                </div>
                <p className="mt-3 text-sm text-muted-foreground">{plan.desc}</p>
                <ul className="mt-8 space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-sm text-foreground">
                      <Check className="h-4 w-4 shrink-0 text-primary" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  className={`mt-8 block w-full rounded-lg py-3 text-center text-sm font-semibold transition-all duration-200 ${
                    plan.highlighted
                      ? "bg-gradient-gold text-primary-foreground hover:shadow-gold"
                      : "border border-border bg-secondary text-foreground hover:border-primary/30"
                  }`}
                >
                  {plan.price === "Custom" ? "Contact Sales" : "Start Free Trial"}
                </Link>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    <Footer />
  </div>
);

export default Pricing;
