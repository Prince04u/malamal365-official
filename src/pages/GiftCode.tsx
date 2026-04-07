import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import { Gift, Star, Clock, CheckCircle } from "lucide-react";

const faqItems = [
  { q: "What is a Malamal365 gift code?", a: "It is a promotional code that gives you free wallet credits, cashback, or bonus rewards when redeemed in your Malamal365 account. Codes are distributed daily on Telegram, weekly on WhatsApp, and during festivals on Instagram and YouTube. Think of it as free money you can play with and withdraw if you win." },
  { q: "How do I redeem a Malamal365 gift code?", a: "Login to your account → open Wallet → tap Redeem Gift Code → paste the code exactly as shown (case-sensitive) → hit Redeem. Credits appear instantly. If it does not work, check spelling, expiry, and whether you have used it before." },
  { q: "Where do I find the latest Malamal365 free gift codes?", a: "The official Telegram channel is the main source — codes drop almost every morning. WhatsApp groups share weekly specials. Instagram and Facebook post festival codes. YouTube descriptions sometimes include exclusive ones. Your referral agent may have codes not shared publicly. New users get a welcome code automatically after registration." },
  { q: "How often are new Malamal365 gift codes released?", a: "Daily codes on Telegram every morning. Weekly codes on weekends with higher values. Festival codes during Diwali, Holi, Eid, Christmas, and New Year with premium rewards. Random surprise drops during milestone celebrations." },
  { q: "Can I use multiple gift codes on Malamal365?", a: "Yes, you can redeem multiple unique codes on the same account. Each specific code works once per account. Some codes may have conditions like minimum deposit or validity window." },
  { q: "Do Malamal365 gift codes expire?", a: "Most do. Daily codes last about 24 hours. Weekly codes last 7 days. Festival codes may have longer windows. Best practice: redeem the moment you see it." },
  { q: "How much are gift codes worth?", a: "Daily codes are typically ₹10-₹50. Weekly and festival codes can go up to ₹200-₹500+. Some give cashback on deposits instead of flat credits." },
  { q: "My Malamal365 gift code is not working — what should I do?", a: "Check: (1) Is it typed correctly? Codes are case-sensitive. (2) Has it expired? (3) Have you already used it? (4) Are there eligibility conditions? If none of that helps, screenshot the error and send it to support on Telegram — they usually fix it in minutes." },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": faqItems.map((f) => ({
    "@type": "Question",
    "name": f.q,
    "acceptedAnswer": { "@type": "Answer", "text": f.a },
  })),
};

const codeTypes = [
  { icon: Star, title: "Welcome Bonus Code", desc: "Every new user gets one right after completing registration. Free credits to start playing without spending your own money. It is automatic — check your wallet or notifications." },
  { icon: Clock, title: "Daily & Weekly Drops", desc: "Telegram posts fresh codes almost every morning (₹10-₹50). Weekend codes carry higher values. Turn on notifications so you grab them before they expire." },
  { icon: Gift, title: "Festival & Event Specials", desc: "During Diwali, Holi, Eid, Christmas, and New Year, Malamal365 drops premium codes worth ₹200-₹500+. Milestone celebrations also trigger special releases." },
  { icon: CheckCircle, title: "Agent-Exclusive Codes", desc: "Malamal365 agents get special codes for their network — often higher value than public ones. If you signed up through an agent, ask them for exclusive codes." },
];

const GiftCode = () => (
  <>
    <SEOHead
      title="Malamal365 Gift Code — Free Codes Daily | Updated April 2025"
      description="Get the latest Malamal365 gift code and free gift code for instant wallet credits. Daily codes on Telegram, festival bonuses up to ₹500, and agent-exclusive rewards. Step-by-step redemption guide included."
      canonical="https://malamal365.com/gift-code"
      schema={[faqSchema]}
    />
    <Navbar />
    <main className="pt-16">
      <section className="bg-gradient-hero sparkle-bg py-20">
        <div className="container mx-auto px-4 text-center">
          <Gift className="mx-auto text-primary mb-4" size={56} />
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-gradient-gold mb-4">
            Malamal365 Gift Code — Free Credits Every Single Day
          </h1>
          <p className="font-body text-muted-foreground max-w-2xl mx-auto">
            If you are not collecting Malamal365 gift codes, you are leaving free money on the table. New codes
            drop daily on Telegram, and redeeming them takes about 10 seconds. This page covers every type of code,
            where to find them, and exactly how to redeem them. Already have a code? <a href="https://www.malamal3653.vip/#/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Login and redeem it now</a>.
          </p>
        </div>
      </section>

      {/* What Are Gift Codes */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="font-heading text-2xl font-bold text-primary mb-4">What Are Malamal365 Gift Codes and Why Should You Care?</h2>
          <div className="font-body text-muted-foreground leading-relaxed space-y-4">
            <p>
              A Malamal365 gift code is basically a coupon for free credits. Enter it in your account, and you get
              free wallet balance, cashback on deposits, or bonus rewards. Some codes give ₹10 in credits, others
              go up to ₹500+ during big festivals like Diwali. It is real money you can play with — and if you win,
              you can withdraw it to your bank.
            </p>
            <p>
              <strong>Here is how a typical day looks:</strong> You check the official Telegram channel in the morning
              and see a fresh daily code posted around 10 AM. You open the site, login to your Malamal365 account,
              go to your wallet, tap "Redeem Gift Code," paste the code, and ₹25 appears in your balance instantly.
              You play two rounds of <Link to="/how-to-play" className="text-primary hover:underline">Win Go</Link> with
              those free credits, win ₹60, and withdraw it. Took 5 minutes, cost you nothing.
            </p>
            <p>
              The main source for codes is the <strong>official Telegram channel</strong> — that is where daily codes
              drop first, usually in the morning. WhatsApp groups get weekly specials. Instagram and Facebook share
              festival codes. And if you signed up through an agent, they likely have access to exclusive codes with
              higher values. New users get a welcome code automatically after <Link to="/how-to-play" className="text-primary hover:underline">completing registration</Link>.
            </p>
            <p>
              Pro tip: codes are time-limited. Daily codes expire in about 24 hours. If you see one, redeem it
              immediately. Join the Telegram channel and turn on notifications — that way you never miss a drop.
              Over the course of a month, consistently grabbing codes can easily add ₹500-₹1,000 in free credits
              to your account.
            </p>
          </div>
        </div>
      </section>

      {/* Types */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="font-heading text-2xl font-bold text-primary mb-8 text-center">Types of Malamal365 Gift Codes</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {codeTypes.map((ct) => (
              <div key={ct.title} className="bg-gradient-card border border-border rounded-xl p-6 hover:shadow-gold transition-shadow">
                <ct.icon className="text-primary mb-3" size={32} />
                <h3 className="font-heading text-lg font-bold text-primary mb-2">{ct.title}</h3>
                <p className="font-body text-sm text-muted-foreground">{ct.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How to Redeem */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="bg-gradient-card border border-border rounded-xl p-8 text-center mb-8">
            <h2 className="font-heading text-2xl font-bold text-primary mb-4">How to Redeem a Malamal365 Gift Code — Step by Step</h2>
            <ol className="font-body text-muted-foreground text-left space-y-4 max-w-lg mx-auto">
              <li className="flex gap-3"><span className="text-primary font-bold">1.</span> <span>Login to your Malamal365 account at <a href="https://www.malamal3653.vip/#/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">malamal3653.vip</a>. No account yet? <Link to="/how-to-play" className="text-primary hover:underline">Register here</Link> — takes under a minute.</span></li>
              <li className="flex gap-3"><span className="text-primary font-bold">2.</span> <span>Open the Wallet section from your dashboard.</span></li>
              <li className="flex gap-3"><span className="text-primary font-bold">3.</span> <span>Tap "Redeem Gift Code" or "Enter Promo Code."</span></li>
              <li className="flex gap-3"><span className="text-primary font-bold">4.</span> <span>Type or paste the code exactly as shown. Codes are case-sensitive — copy-paste is safest.</span></li>
              <li className="flex gap-3"><span className="text-primary font-bold">5.</span> <span>Tap Redeem. Your bonus credits appear in your wallet immediately. Play with them or save for later.</span></li>
            </ol>
          </div>

          <div className="bg-gradient-card border border-border rounded-xl p-8 text-center">
            <h2 className="font-heading text-2xl font-bold text-primary mb-4">Where to Find Codes (Ranked by Frequency)</h2>
            <ul className="font-body text-muted-foreground space-y-3 text-left">
              <li className="flex items-start gap-2"><span className="text-primary">✦</span> <strong>Telegram Channel (daily)</strong> — Primary source. Fresh codes almost every morning. Notifications ON.</li>
              <li className="flex items-start gap-2"><span className="text-primary">✦</span> <strong>WhatsApp Groups (weekly)</strong> — Higher-value codes on weekends. Ask your agent for the invite.</li>
              <li className="flex items-start gap-2"><span className="text-primary">✦</span> <strong>Instagram & Facebook (events)</strong> — Festival codes during Diwali, Holi, and more.</li>
              <li className="flex items-start gap-2"><span className="text-primary">✦</span> <strong>YouTube (occasional)</strong> — Exclusive codes in video descriptions.</li>
              <li className="flex items-start gap-2"><span className="text-primary">✦</span> <strong>Your Malamal365 Agent (anytime)</strong> — Agents get exclusive, higher-value codes.</li>
              <li className="flex items-start gap-2"><span className="text-primary">✦</span> <strong>Welcome Code (one-time)</strong> — Auto-given after <Link to="/how-to-play" className="text-primary hover:underline">Malamal365 registration</Link>.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Pro Tips */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="font-heading text-2xl font-bold text-primary mb-4">Gift Code Tips to Maximise Free Credits</h2>
          <div className="font-body text-muted-foreground leading-relaxed space-y-4">
            <p>
              <strong>Speed matters:</strong> Daily codes have limited uses or expire in 24 hours. Redeem the moment
              you see a new code on Telegram. Waiting means missing out.
            </p>
            <p>
              <strong>Stack your credits:</strong> Do not play with gift code credits immediately if you can wait.
              Collect a few days' worth, then play with a bigger balance — more flexibility in bet sizes.
            </p>
            <p>
              <strong>Festival seasons are gold:</strong> Diwali, Holi, Eid, Christmas, and New Year are when
              the biggest codes drop — sometimes ₹500+. Check all channels during these periods.
            </p>
            <p>
              <strong>Ask your agent:</strong> If you signed up through a Malamal365 agent, they probably have
              exclusive codes. A quick WhatsApp message could get you premium credits. Learn more about
              the <Link to="/agent-program" className="text-primary hover:underline">agent program</Link> and how referral
              networks work. Have questions? <Link to="/contact" className="text-primary hover:underline">Contact our support team</Link> 24/7.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="font-heading text-2xl font-bold text-primary mb-6">Malamal365 Gift Code — FAQ</h2>
          {faqItems.map((faq) => (
            <details key={faq.q} className="border border-border rounded-lg mb-4 group">
              <summary className="font-heading text-base font-semibold text-primary cursor-pointer p-4 hover:bg-muted/50 rounded-lg transition-colors">
                {faq.q}
              </summary>
              <p className="font-body text-sm text-muted-foreground px-4 pb-4">{faq.a}</p>
            </details>
          ))}
        </div>
      </section>

      <div className="text-center py-12 bg-background">
        <a
          href="https://www.malamal3653.vip/#/"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-gradient-gold font-heading font-bold px-10 py-4 rounded-xl text-primary-foreground shadow-gold animate-pulse-gold hover:scale-105 transition-transform inline-block"
        >
          Login & Redeem Your Gift Code Now
        </a>
      </div>
    </main>
    <Footer />
  </>
);

export default GiftCode;
