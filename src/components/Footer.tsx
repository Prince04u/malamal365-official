import { Link } from "react-router-dom";
import logo from "@/assets/logo_malamal.jpg";

const Footer = () => (
  <footer className="bg-card border-t border-border">
    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <img src={logo} alt="Malamal365 logo — colour prediction platform trusted by over 50,000 daily players" className="w-10 h-10 rounded-full" />
            <span className="font-heading text-lg font-bold text-gradient-gold">MALAMAL 365</span>
          </div>
          <p className="text-muted-foreground text-sm font-body leading-relaxed">
            Malamal365 is where 50,000+ Indians play colour prediction daily. Win Go, Racing, K3, Aviator,
            and slots — all with withdrawals in under 2 minutes. Register, grab a free gift code, and start playing.
          </p>
        </div>

        <div>
          <h4 className="font-heading text-primary font-bold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm font-body">
            <li><Link to="/" className="text-muted-foreground hover:text-primary transition-colors">Home</Link></li>
            <li><Link to="/about" className="text-muted-foreground hover:text-primary transition-colors">About Malamal365</Link></li>
            <li><Link to="/agent-program" className="text-muted-foreground hover:text-primary transition-colors">Agent Program</Link></li>
            <li><Link to="/how-to-play" className="text-muted-foreground hover:text-primary transition-colors">How to Play</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-heading text-primary font-bold mb-4">Important</h4>
          <ul className="space-y-2 text-sm font-body">
            <li><Link to="/gift-code" className="text-muted-foreground hover:text-primary transition-colors">Gift Codes</Link></li>
            <li><Link to="/contact" className="text-muted-foreground hover:text-primary transition-colors">Contact & Support</Link></li>
            <li><a href="https://www.malamal3653.vip/#/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">Malamal365 Login</a></li>
            <li><a href="https://www.malamal3653.vip/#/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">Malamal365 Register</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-heading text-primary font-bold mb-4">About the Platform</h4>
          <p className="text-sm font-body text-muted-foreground leading-relaxed">
            Play colour prediction games like Win Go, Racing, and K3 on Malamal365. Login or register in 60 seconds,
            claim your free daily gift code from Telegram, and enjoy instant withdrawals via UPI or bank transfer.
            First deposit bonus of 25%, VIP salary, and a referral agent program with no earning cap.
          </p>
        </div>
      </div>

      <div className="border-t border-border mt-8 pt-6 text-center">
        <p className="text-muted-foreground text-xs font-body">
          © 2024-2025 Malamal365. All rights reserved. Play responsibly. 18+ only.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
