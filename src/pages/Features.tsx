import { Smartphone, BarChart3, QrCode, CalendarCheck, CreditCard, ChefHat, Users, Zap } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnimatedSection from "@/components/AnimatedSection";
import featureOrdering from "@/assets/feature-ordering.jpg";
import featureInventory from "@/assets/feature-inventory.jpg";
import featureQr from "@/assets/feature-qr.jpg";

const allFeatures = [
  { icon: Smartphone, title: "Mobile POS", desc: "Take orders from any device — tablet, phone, or terminal. Intuitive touch interface designed for speed." },
  { icon: BarChart3, title: "Real-time Analytics", desc: "Track revenue, popular items, peak hours, and staff performance with beautiful dashboards." },
  { icon: QrCode, title: "QR Ordering", desc: "Guests scan, browse your menu with photos, and order from their phone. Zero wait time." },
  { icon: CalendarCheck, title: "Reservations", desc: "Online booking, table management, waitlist, and automated confirmations via SMS or email." },
  { icon: CreditCard, title: "Stripe Payments", desc: "Accept cards, Apple Pay, Google Pay, and contactless. Tips, splits, and refunds built in." },
  { icon: ChefHat, title: "Kitchen Display", desc: "Orders flow directly to kitchen screens with priority, timers, and course management." },
  { icon: Users, title: "Staff Management", desc: "Scheduling, role-based access, time tracking, and performance analytics for your team." },
  { icon: Zap, title: "Instant Sync", desc: "All devices sync in real-time via Firebase. Offline mode ensures you never miss an order." },
];

const Features = () => (
  <div className="min-h-screen bg-background">
    <Navbar />

    <section className="pt-32 pb-20 md:pt-44">
      <div className="container mx-auto px-6">
        <AnimatedSection className="mx-auto max-w-3xl text-center">
          <span className="mb-4 inline-block text-sm font-medium text-primary">Features</span>
          <h1 className="mb-6 font-serif text-5xl font-bold text-foreground md:text-6xl">
            Powerful Tools, <span className="text-gradient-gold">Simple Design</span>
          </h1>
          <p className="text-lg text-muted-foreground">
            Everything your restaurant needs to thrive in one beautifully integrated platform.
          </p>
        </AnimatedSection>
      </div>
    </section>

    <section className="pb-24">
      <div className="container mx-auto px-6">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {allFeatures.map((f, i) => (
            <AnimatedSection key={f.title} delay={i * 0.08}>
              <div className="group h-full rounded-xl border border-border/50 bg-card p-6 transition-all duration-300 hover:border-primary/30 hover:shadow-gold">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 transition-colors group-hover:bg-primary/20">
                  <f.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 font-serif text-xl font-semibold text-foreground">{f.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    {/* Detailed sections */}
    <section className="py-24 bg-card/30">
      <div className="container mx-auto px-6 space-y-24">
        {[
          { img: featureOrdering, title: "Mobile POS That Moves With You", desc: "Whether you're at the counter, tableside, or on the patio — take orders, process payments, and manage your floor from any device. The interface adapts to your workflow, not the other way around." },
          { img: featureInventory, title: "Inventory Intelligence", desc: "Track every ingredient in real-time. Get automatic low-stock alerts, generate purchase orders, and use AI predictions to reduce waste by up to 30%. Connect with your suppliers for seamless reordering." },
          { img: featureQr, title: "Contactless Dining Experience", desc: "Generate unique QR codes for each table. Guests browse your beautifully designed digital menu, place orders, and pay — all from their phone. Perfect for dine-in, takeout, and catering." },
        ].map((item, i) => (
          <AnimatedSection key={item.title}>
            <div className={`grid items-center gap-12 lg:grid-cols-2 ${i % 2 === 1 ? "" : ""}`}>
              <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                <h3 className="mb-4 font-serif text-3xl font-bold text-foreground md:text-4xl">{item.title}</h3>
                <p className="text-lg leading-relaxed text-muted-foreground">{item.desc}</p>
              </div>
              <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                <img src={item.img} alt={item.title} className="w-full rounded-xl border border-border/50 shadow-2xl" />
              </div>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </section>

    <Footer />
  </div>
);

export default Features;
