import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="border-t border-border/50 bg-background py-16">
    <div className="container mx-auto px-6">
      <div className="grid gap-12 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="h-7 w-7 rounded-lg bg-gradient-gold" />
            <span className="font-serif text-lg font-bold text-foreground">
              Resto<span className="text-gradient-gold">POS</span>
            </span>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            The modern point-of-sale system built for restaurants that demand excellence.
          </p>
        </div>
        <div>
          <h4 className="mb-4 text-sm font-semibold text-foreground">Product</h4>
          <div className="flex flex-col gap-3">
            <Link to="/features" className="text-sm text-muted-foreground hover:text-primary transition-colors">Features</Link>
            <Link to="/pricing" className="text-sm text-muted-foreground hover:text-primary transition-colors">Pricing</Link>
            <span className="text-sm text-muted-foreground">Integrations</span>
            <span className="text-sm text-muted-foreground">API</span>
          </div>
        </div>
        <div>
          <h4 className="mb-4 text-sm font-semibold text-foreground">Company</h4>
          <div className="flex flex-col gap-3">
            <span className="text-sm text-muted-foreground">About</span>
            <span className="text-sm text-muted-foreground">Careers</span>
            <span className="text-sm text-muted-foreground">Blog</span>
            <Link to="/contact" className="text-sm text-muted-foreground hover:text-primary transition-colors">Contact</Link>
          </div>
        </div>
        <div>
          <h4 className="mb-4 text-sm font-semibold text-foreground">Legal</h4>
          <div className="flex flex-col gap-3">
            <span className="text-sm text-muted-foreground">Privacy</span>
            <span className="text-sm text-muted-foreground">Terms</span>
            <span className="text-sm text-muted-foreground">Security</span>
          </div>
        </div>
      </div>
      <div className="mt-12 border-t border-border/50 pt-8 text-center">
        <p className="text-xs text-muted-foreground">
          © 2026 RestoPOS. All rights reserved. Built with passion for hospitality.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
