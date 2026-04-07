import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import logo from "@/assets/logo_malamal.jpg";

const faqItems = [
  { q: "Who runs Malamal365?", a: "Malamal365 is operated by a team of gaming and fintech professionals who have spent years in India's online gaming industry. They handle everything from platform development and payment infrastructure to round-the-clock customer support. Every feature — from the 2-minute withdrawal system to daily gift code drops — is built with one priority: keeping players happy." },
  { q: "When did Malamal365 launch and how fast has it grown?", a: "Malamal365 was created to fill a gap — the lack of a colour prediction platform in India that was transparent, fast with payouts, and fair. Since launch, it has grown to over 50,000 daily active players and processes more than ₹2 Crore in payouts every day. Games now include Win Go, Racing, K3, Aviator, slots, and Kerala lottery." },
  { q: "Can I play Malamal365 from any state in India?", a: "Yes. Malamal365 works across every state and union territory. All you need is a phone or computer with internet. The platform runs in your browser — nothing to download. Whether you are in Mumbai, Delhi, Chennai, or a small town in Rajasthan, you can login and start playing immediately." },
  { q: "What makes Malamal365 different from other prediction platforms?", a: "Three big things. First, withdrawals process in under 2 minutes — most competitors take hours or days. Second, the agent program pays 5% direct commission plus up to 6% across six network levels, which is among the best in the industry. Third, deposit bonuses of 25-29% on your first three deposits are unmatched. Add daily gift codes, VIP salary, and real 24/7 support, and the difference is clear." },
  { q: "How do I know my money is safe on Malamal365?", a: "The platform uses 256-bit SSL encryption for all data, PCI-DSS compliant payment gateways for transactions, automated fraud detection, and segregated player funds. Your money is always available for withdrawal. Thousands of payouts go out daily without issues. If anything feels off, the support team is one Telegram message away." },
  { q: "Does Malamal365 have games other than colour prediction?", a: "Yes. Beyond Win Go (the main colour prediction game), the platform offers Racing, K3 dice games, Aviator crash game, slot games like Fortune Gems and Super Ace, and a Kerala lottery section. New games are added regularly." },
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

const About = () => (
  <>
    <SEOHead
      title="About Malamal365 — Why 50K+ Players Trust India's Fastest Prediction Platform"
      description="Discover the story behind Malamal365 — India's fastest-paying colour prediction platform. Learn about our mission, security, Win Go & Racing games, instant withdrawals, and why 50,000+ players choose us daily."
      canonical="https://malamal365.com/about"
      schema={[faqSchema]}
    />
    <Navbar />
    <main className="pt-16">
      <section className="bg-gradient-hero sparkle-bg py-20">
        <div className="container mx-auto px-4 text-center">
          <img src={logo} alt="Malamal365 platform logo — trusted by over 50,000 daily players across India for colour prediction gaming" className="w-24 h-24 rounded-full mx-auto shadow-gold mb-6" />
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-gradient-gold mb-4">About Malamal365</h1>
          <p className="font-body text-muted-foreground max-w-2xl mx-auto">
            You have probably seen Malamal365 mentioned in Telegram groups, YouTube reviews, and WhatsApp forwards.
            But what exactly is it, who built it, and why do tens of thousands of people trust it with their money?
            This page gives you the full picture — no corporate speak, just the real story.
          </p>
        </div>
      </section>

      <section className="py-16 bg-card">
        <div className="container mx-auto px-4 max-w-3xl space-y-10">
          {/* Origin */}
          <div>
            <h2 className="font-heading text-2xl font-bold text-primary mb-4">How Malamal365 Started — And Why It Needed to Exist</h2>
            <div className="font-body text-muted-foreground leading-relaxed space-y-4">
              <p>
                Before Malamal365 came along, the colour prediction space in India was a mess. Players would deposit
                money on random platforms, win a round, and then wait days for a withdrawal that sometimes never came.
                Customer support was nonexistent. Game results felt rigged. Referral commissions were promised but
                rarely paid. A lot of people got burned, and the whole space had a trust problem.
              </p>
              <p>
                Malamal365 was built specifically to fix those problems. The founding idea was simple: create a colour
                prediction platform that actually does what it says. Pay people fast. Make every game result transparent
                and verifiable. Run real customer support with real humans. And give agents commissions they can count
                on — not just promises.
              </p>
              <p>
                The result speaks for itself. Today, Malamal365 serves over <strong>50,000 active players daily</strong>,
                processes more than <strong>₹2 Crore in payouts every single day</strong>, and has a verified track
                record of <strong>sub-2-minute withdrawals</strong>. The game library has expanded beyond basic colour
                prediction to include Win Go, Racing, K3, Aviator, Fortune Gems, Super Ace, and a full slots section.
                Players get deposit bonuses of 25-29% on their first three deposits, daily gift codes, VIP weekly and
                monthly salary, and a mystery bonus program for new members.
              </p>
              <p>
                The tech behind the platform handles thousands of concurrent players without lag, maintains 99.9%
                uptime, and works seamlessly on every device — from a ₹8,000 Android phone to a MacBook. You can
                <Link to="/how-to-play" className="text-primary hover:underline"> register</Link>, deposit, play,
                and withdraw all within a few taps.
              </p>
            </div>
          </div>

          {/* Mission */}
          <div>
            <h2 className="font-heading text-2xl font-bold text-primary mb-4">What Drives Us — Mission & Values</h2>
            <div className="font-body text-muted-foreground leading-relaxed space-y-4">
              <p>
                The mission is straightforward: give Indian players the prediction gaming experience they deserve.
                That means three non-negotiable commitments — <strong>fair games, fast payouts, and real support</strong>.
                Every feature, every update, every decision gets filtered through those three priorities.
              </p>
              <p>
                <strong>Fair games</strong> means every Win Go, Racing, and K3 result is random and verifiable. There
                is no backend switch that tilts odds. When you win on Malamal365, you win clean. <strong>Fast payouts</strong> means
                under 2 minutes, every time. Not "up to 24 hours" — literally within a couple of minutes, whether it
                is ₹50 or ₹50,000. <strong>Real support</strong> means human beings on Telegram and WhatsApp who
                actually solve your problem. No chatbots, no template replies.
              </p>
              <p>
                The long-term vision is to become the platform people think of first when they hear "colour prediction
                in India." Not through aggressive advertising, but through word of mouth from players who have been
                paid fairly and treated well. You earn that reputation one withdrawal at a time.
              </p>
            </div>
          </div>

          {/* Security */}
          <div>
            <h2 className="font-heading text-2xl font-bold text-primary mb-4">Security — How Your Money and Data Stay Protected</h2>
            <div className="font-body text-muted-foreground leading-relaxed space-y-4">
              <p>
                Vague claims like "we are safe" are meaningless. Here is exactly what Malamal365 does to protect you:
              </p>
              <p>
                <strong>256-bit SSL encryption</strong> covers every data transfer between your device and our servers.
                This is the same standard used by banks. When you login, deposit, or withdraw, your data is encrypted
                end-to-end. Nobody can intercept it.
              </p>
              <p>
                <strong>PCI-DSS compliant payment gateways</strong> handle all transactions. Your UPI ID, bank details,
                and payment data are processed through certified systems — never stored in plain text on our servers.
                Google Pay, PhonePe, and Paytm transactions route through their own secure infrastructure.
              </p>
              <p>
                <strong>Automated fraud detection</strong> runs 24/7. Unusual login attempts get flagged instantly.
                <strong> Segregated player funds</strong> ensure your money is always available for withdrawal — we do
                not pool player balances with operating costs. That is why withdrawals process in under 2 minutes:
                the money is always ready and waiting.
              </p>
            </div>
          </div>

          {/* Why Players Stay */}
          <div>
            <h2 className="font-heading text-2xl font-bold text-primary mb-4">Why 50,000+ Players Stick with Malamal365</h2>
            <ul className="font-body text-muted-foreground space-y-3">
              {[
                "Withdrawals in under 2 minutes — the fastest in India, verified by thousands of players",
                "First deposit bonus 25%, second 27%, third 29% — stacking rewards from day one",
                "Win Go, Racing, K3, Aviator, slots, and Kerala lottery — something for every player",
                "Daily free gift codes on Telegram plus a welcome bonus for every new signup",
                "VIP weekly and monthly salary bonuses based on your activity level",
                "Agent program paying 5% direct + up to 6% across six referral levels — no earning cap",
                "24/7 human support on Telegram and WhatsApp in Hindi and English",
                "Mystery bonus event — 30 days of surprise rewards for new members",
                "Works on any device without downloading an app",
                "Zero minimum withdrawal and zero hidden fees",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="text-primary mt-1">✦</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Community */}
          <div>
            <h2 className="font-heading text-2xl font-bold text-primary mb-4">The Malamal365 Community</h2>
            <div className="font-body text-muted-foreground leading-relaxed space-y-4">
              <p>
                Malamal365 is more than a gaming platform — it is a community. Thousands of players hang out in
                the official Telegram channel and WhatsApp groups every day, sharing strategies, celebrating wins,
                swapping tips, and grabbing <Link to="/gift-code" className="text-primary hover:underline">gift codes</Link> the
                moment they drop. There is also a dedicated Wingo Prediction Channel on Telegram for players who
                want to discuss strategies and results in real time.
              </p>
              <p>
                Regular contests, prediction challenges, and festival events keep things lively. Players compete
                for leaderboard positions, share winning screenshots, and help newcomers learn the ropes. Whether
                you just completed your first registration today or you have been playing since launch, the
                community welcomes you. Need help? The <Link to="/contact" className="text-primary hover:underline">support team</Link> responds
                on Telegram and WhatsApp within minutes — in Hindi and English.
              </p>
            </div>
          </div>

          {/* FAQ */}
          <div>
            <h2 className="font-heading text-2xl font-bold text-primary mb-6">Frequently Asked Questions About Malamal365</h2>
            {faqItems.map((faq) => (
              <details key={faq.q} className="border border-border rounded-lg mb-4 group">
                <summary className="font-heading text-base font-semibold text-primary cursor-pointer p-4 hover:bg-muted/50 rounded-lg transition-colors">
                  {faq.q}
                </summary>
                <p className="font-body text-sm text-muted-foreground px-4 pb-4">{faq.a}</p>
              </details>
            ))}
          </div>

          <div className="text-center pt-8">
            <a
              href="https://www.malamal3653.vip/#/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-gold font-heading font-bold px-10 py-3 rounded-xl text-primary-foreground shadow-gold hover:scale-105 transition-transform inline-block"
            >
              Join Malamal365 Today
            </a>
          </div>
        </div>
      </section>
    </main>
    <Footer />
  </>
);

export default About;
