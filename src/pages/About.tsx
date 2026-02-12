import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnimatedSection from "@/components/AnimatedSection";
import { Users, Target, Heart, Award, Rocket, Globe } from "lucide-react";

const values = [
  { icon: Heart, title: "Passion for Hospitality", desc: "We live and breathe the restaurant industry, building tools that truly understand your needs." },
  { icon: Target, title: "Relentless Focus", desc: "Every feature is crafted with precision to solve real problems restaurant owners face daily." },
  { icon: Rocket, title: "Innovation First", desc: "We push boundaries with cutting-edge technology to keep you ahead of the competition." },
  { icon: Globe, title: "Global Vision", desc: "Empowering restaurants worldwide with solutions that scale from local cafés to chains." },
];

const team = [
  { name: "Marcus Chen", role: "CEO & Co-Founder", bio: "15 years in hospitality tech. Former CTO at a Michelin-starred restaurant group." },
  { name: "Sofia Ramirez", role: "Head of Product", bio: "Product visionary with a background in UX design and restaurant management." },
  { name: "James Okonkwo", role: "CTO", bio: "Full-stack architect passionate about building scalable, real-time systems." },
  { name: "Aisha Patel", role: "VP of Customer Success", bio: "Dedicated to ensuring every restaurant thrives with our platform." },
];

const stats = [
  { value: "2,500+", label: "Restaurants Served" },
  { value: "12M+", label: "Orders Processed" },
  { value: "99.9%", label: "Uptime Guarantee" },
  { value: "30+", label: "Countries" },
];

const About = () => (
  <div className="min-h-screen bg-background text-foreground">
    <Navbar />

    {/* Hero */}
    <section className="relative overflow-hidden pt-32 pb-20">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,hsl(var(--gold-glow)/0.12),transparent_60%)]" />
      <div className="container relative mx-auto px-6 text-center">
        <AnimatedSection>
          <span className="mb-4 inline-block rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-medium tracking-wider text-primary uppercase">
            Our Story
          </span>
        </AnimatedSection>
        <AnimatedSection delay={0.1}>
          <h1 className="mx-auto max-w-3xl font-serif text-4xl font-bold leading-tight md:text-6xl">
            Built by People Who{" "}
            <span className="text-gradient-gold">Love Restaurants</span>
          </h1>
        </AnimatedSection>
        <AnimatedSection delay={0.2}>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground leading-relaxed">
            RestoPOS was born from a simple frustration: why is restaurant technology so far behind?
            We set out to build the system we always wished existed — elegant, powerful, and effortless.
          </p>
        </AnimatedSection>
      </div>
    </section>

    {/* Stats */}
    <section className="border-y border-border/50 bg-card/30 py-16">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((stat, i) => (
            <AnimatedSection key={stat.label} delay={i * 0.1}>
              <div className="text-center">
                <p className="font-serif text-3xl font-bold text-gradient-gold md:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    {/* Mission */}
    <section className="py-24">
      <div className="container mx-auto px-6">
        <AnimatedSection>
          <div className="mx-auto max-w-3xl rounded-2xl border border-border/50 bg-card/50 p-10 text-center backdrop-blur-sm md:p-14">
            <Award className="mx-auto mb-6 h-10 w-10 text-primary" />
            <h2 className="font-serif text-2xl font-bold md:text-3xl">Our Mission</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              To empower every restaurant — from neighborhood bistros to global chains — with
              technology that's as refined as the dining experiences they create. We believe great
              food deserves great tech.
            </p>
          </div>
        </AnimatedSection>
      </div>
    </section>

    {/* Values */}
    <section className="border-t border-border/50 bg-card/20 py-24">
      <div className="container mx-auto px-6">
        <AnimatedSection>
          <h2 className="text-center font-serif text-3xl font-bold md:text-4xl">
            What Drives <span className="text-gradient-gold">Us</span>
          </h2>
        </AnimatedSection>
        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (
            <AnimatedSection key={v.title} delay={i * 0.1}>
              <div className="group rounded-xl border border-border/50 bg-card/50 p-8 backdrop-blur-sm transition-all duration-300 hover:border-primary/40 hover:shadow-gold">
                <v.icon className="mb-4 h-8 w-8 text-primary transition-transform duration-300 group-hover:scale-110" />
                <h3 className="font-serif text-lg font-semibold">{v.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    {/* Team */}
    <section className="py-24">
      <div className="container mx-auto px-6">
        <AnimatedSection>
          <h2 className="text-center font-serif text-3xl font-bold md:text-4xl">
            Meet the <span className="text-gradient-gold">Team</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-center text-muted-foreground">
            A passionate crew of engineers, designers, and hospitality experts.
          </p>
        </AnimatedSection>
        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member, i) => (
            <AnimatedSection key={member.name} delay={i * 0.1}>
              <div className="group rounded-xl border border-border/50 bg-card/50 p-8 text-center backdrop-blur-sm transition-all duration-300 hover:border-primary/40 hover:shadow-gold">
                <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-gold">
                  <Users className="h-8 w-8 text-primary-foreground" />
                </div>
                <h3 className="font-serif text-lg font-semibold">{member.name}</h3>
                <p className="mt-1 text-xs font-medium text-primary">{member.role}</p>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{member.bio}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="border-t border-border/50 bg-card/20 py-24">
      <div className="container mx-auto px-6 text-center">
        <AnimatedSection>
          <h2 className="font-serif text-3xl font-bold md:text-4xl">
            Ready to Join the <span className="text-gradient-gold">Revolution</span>?
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-muted-foreground">
            See why thousands of restaurants trust RestoPOS to power their operations.
          </p>
          <a
            href="/contact"
            className="mt-8 inline-block rounded-lg bg-gradient-gold px-8 py-3.5 text-sm font-semibold text-primary-foreground transition-all duration-200 hover:shadow-gold"
          >
            Get Started Today
          </a>
        </AnimatedSection>
      </div>
    </section>

    <Footer />
  </div>
);

export default About;
