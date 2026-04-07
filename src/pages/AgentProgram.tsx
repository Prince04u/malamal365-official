import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import details1 from "@/assets/details_1.jpg";
import details2 from "@/assets/details_2.jpg";
import details3 from "@/assets/details_3.jpg";
import details4 from "@/assets/details_4.jpg";
import details5 from "@/assets/details_5.jpg";

const faqItems = [
  { q: "What is the Malamal365 agent program?", a: "It is a referral-based earning system. You get a unique invite link. Every time someone signs up through your link and recharges their wallet, you earn 5% of that recharge — not just the first time, but every single recharge, forever. Build a bigger network and you earn 1-6% from up to six referral levels. There is no earning cap." },
  { q: "How much can I realistically make as a Malamal365 agent?", a: "It depends on your network size. If you refer 20 people who each recharge ₹500 daily, you earn ₹500/day from the 5% direct salary alone — that is ₹15,000/month from one level. Add multi-level commissions and referral bonuses, and the numbers grow fast. Top agents report earnings of several lakhs per month." },
  { q: "How do I sign up as a Malamal365 agent?", a: "Every Malamal365 user is automatically an agent. When you register, you get a unique referral code and invite link. Share it and start earning the moment your referrals recharge. For advanced support like advance salary and ads fund, message the team on Telegram." },
  { q: "When do agents get paid?", a: "Daily. Your commission is calculated and credited to your Malamal365 account every day automatically. Withdraw it anytime via UPI or bank transfer — same 2-minute processing as regular player withdrawals." },
  { q: "What is the advance salary system?", a: "Once you build enough volume, the platform lets you access advance recharge capital. Hold ₹5,000 and get ₹25,000 in advance. Hold ₹25,000 and get ₹1,25,000. It is working capital to run bigger campaigns and grow your network faster." },
  { q: "Does Malamal365 help agents with advertising?", a: "Yes. Based on your profit performance, the platform provides ads fund support from ₹500 to ₹20,000. Running Facebook, Instagram, or YouTube campaigns? Malamal365 will match a portion of your ad spend to help you scale." },
  { q: "What kind of people become Malamal365 agents?", a: "College students, social media influencers, YouTubers, Telegram group admins, WhatsApp broadcasters, and full-time affiliate marketers. Malamal365 provides training materials and promotional graphics for every experience level." },
  { q: "Can I be both a player and an agent?", a: "Absolutely. Most agents also play. You can earn from your own games and from your referral network at the same time. Many agents use their commission earnings to fund their own gameplay — essentially playing for free." },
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

const AgentProgram = () => (
  <>
    <SEOHead
      title="Malamal365 Agent Program — Earn 5% Commission + ₹388 Per Referral (No Cap)"
      description="Become a Malamal365 agent and earn 5% direct commission on every referral recharge plus up to 6% multi-level salary. Get per-referral bonuses up to ₹388, advance salary up to ₹1.25 Lakh, and ads fund support. No earning limit."
      canonical="https://malamal365.com/agent-program"
      schema={[faqSchema]}
    />
    <Navbar />
    <main className="pt-16">
      <section className="bg-gradient-hero sparkle-bg py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-gradient-gold mb-4">
            Malamal365 Agent Program — Turn Your Network into Income
          </h1>
          <p className="font-body text-muted-foreground max-w-2xl mx-auto">
            Whether you have a WhatsApp group with 50 people, a YouTube channel, or a Telegram community — you can
            turn that audience into a steady monthly income with the Malamal365 agent system. Here is exactly how
            it works, what you earn, and how to get started today.
          </p>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="font-heading text-2xl font-bold text-primary mb-4">How the Malamal365 Agent Program Works — Real Numbers, No Hype</h2>
          <div className="font-body text-muted-foreground leading-relaxed space-y-4">
            <p>
              When you <Link to="/how-to-play" className="text-primary hover:underline">register on Malamal365</Link>, you automatically
              get a referral code and an invite link. Share that link on Telegram, WhatsApp, Instagram, YouTube, or
              anywhere your audience hangs out. When someone signs up through your link and deposits money, you earn
              <strong> 5% of every recharge they make</strong>. Not just the first deposit — every single time they
              add money to their wallet.
            </p>
            <p>
              <strong>Here is a practical example:</strong> Say you refer 30 people. On average, each recharges ₹300
              per day. That is ₹9,000 in total daily recharges from your direct referrals. Your 5% cut = ₹450/day,
              or about ₹13,500/month. And that is only from level 1 — your direct referrals.
            </p>
            <p>
              Now it gets better. Malamal365 tracks your network up to <strong>6 levels deep</strong>. When your
              referrals invite their own friends, and those friends invite more people, you earn 1-6% commissions
              from all of it. A network of 200-300 active users across six levels can generate ₹50,000-₹1,00,000+
              per month. Top agents report earnings of several lakhs.
            </p>
            <p>
              On top of ongoing commissions, each new referral earns you a one-time <strong>bonus of up to ₹388</strong>,
              paid in stages as they complete their first three recharges. Refer 100 people and that is ₹38,800 in
              bonuses alone — before counting any commissions.
            </p>
            <p>
              Everything is tracked in real time on your agent dashboard. You see exactly who signed up, who recharged,
              how much you earned, and you can withdraw anytime via UPI or bank transfer. Same 2-minute processing as
              regular <Link to="/how-to-play" className="text-primary hover:underline">player withdrawals</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* Visual Details */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="font-heading text-3xl font-bold text-center text-gradient-gold mb-12">
            Agent Program Details — With Screenshots
          </h2>
          <div className="space-y-12">
            <div className="text-center">
              <h3 className="font-heading text-xl font-bold text-primary mb-4">Who Can Become a Malamal365 Agent?</h3>
              <p className="font-body text-muted-foreground mb-6 max-w-2xl mx-auto">
                Anyone with a phone and some people to share a link with. The platform recruits dedicated agents,
                ads runners, head agents, social media influencers, YouTubers, SEO experts, and Telegram/WhatsApp
                group admins. Full training and promotional materials are provided free.
              </p>
              <img src={details1} alt="Malamal365 agent recruitment poster showing open roles including dedicated agents, ad runners, influencers, YouTubers, and SEO experts with free training" className="rounded-xl shadow-gold gold-border mx-auto max-w-md w-full" />
            </div>

            <div className="text-center">
              <h3 className="font-heading text-xl font-bold text-primary mb-4">The Salary Breakdown</h3>
              <p className="font-body text-muted-foreground mb-6 max-w-2xl mx-auto">
                5% direct commission paid daily, automatically. Levels 2-6 earn 1-6% each. Both positive and negative
                commissions are tracked transparently on your dashboard. What you see is what you earn — no hidden deductions.
              </p>
              <img src={details2} alt="Malamal365 agent commission structure showing 5 percent direct salary plus 1 to 6 percent across six referral network levels with daily automatic payout" className="rounded-xl shadow-gold gold-border mx-auto max-w-md w-full" />
            </div>

            <div className="text-center">
              <h3 className="font-heading text-xl font-bold text-primary mb-4">Per-Referral Bonus — Up to ₹388 Each</h3>
              <p className="font-body text-muted-foreground mb-6 max-w-2xl mx-auto">
                Beyond commissions, you earn a cash bonus each time a new referral completes their initial recharges.
                First, second, and third recharges each trigger a bonus. The system handles it automatically.
              </p>
              <img src={details3} alt="Malamal365 per-referral bonus tiers showing up to 388 rupees earned across three recharge milestones per invited user" className="rounded-xl shadow-gold gold-border mx-auto max-w-md w-full" />
            </div>

            <div className="text-center">
              <h3 className="font-heading text-xl font-bold text-primary mb-4">Advance Salary — Scale Your Business</h3>
              <p className="font-body text-muted-foreground mb-6 max-w-2xl mx-auto">
                Hold ₹5K → get ₹25K in advance recharge. Hold ₹10K → ₹50K. Hold ₹25K → ₹1,25,000. The platform
                invests in your growth so you can run bigger campaigns and incentivize your network.
              </p>
              <img src={details4} alt="Malamal365 advance salary chart showing hold amounts from 5000 to 25000 rupees and corresponding advance recharge capital up to 125000 rupees" className="rounded-xl shadow-gold gold-border mx-auto max-w-md w-full" />
            </div>

            <div className="text-center">
              <h3 className="font-heading text-xl font-bold text-primary mb-4">Ads Fund Support</h3>
              <p className="font-body text-muted-foreground mb-6 max-w-2xl mx-auto">
                Running paid ads on Facebook, Instagram, or YouTube? Malamal365 matches a portion of your spend.
                ₹500 at ₹1,000 profit, scaling up to ₹20,000 at ₹40,000 profit. A marketing budget you did not
                have to fund yourself.
              </p>
              <img src={details5} alt="Malamal365 ads fund support table showing advertising budget matched from 500 to 20000 rupees based on agent profit performance" className="rounded-xl shadow-gold gold-border mx-auto max-w-md w-full" />
            </div>
          </div>
        </div>
      </section>

      {/* Quick Start */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="font-heading text-2xl font-bold text-primary mb-4">Getting Started — 5-Minute Guide</h2>
          <div className="font-body text-muted-foreground leading-relaxed space-y-4">
            <p>
              <strong>Step 1:</strong> Go to <a href="https://www.malamal3653.vip/#/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">malamal3653.vip</a> and
              register if you have not already. Your referral code and invite link are generated automatically.
            </p>
            <p>
              <strong>Step 2:</strong> Copy your referral link from the dashboard. Share it on WhatsApp groups,
              Telegram channels, Instagram stories, YouTube descriptions — anywhere your audience is.
            </p>
            <p>
              <strong>Step 3:</strong> When people sign up and recharge through your link, you start earning immediately.
              Track everything in real time on your agent dashboard.
            </p>
            <p>
              <strong>Step 4:</strong> Withdraw your commissions anytime — same 2-minute processing. UPI or bank transfer.
            </p>
            <p>
              Want more information about how to play the games yourself? Check our <Link to="/how-to-play" className="text-primary hover:underline">complete beginner guide</Link>.
              Need help? Visit the <Link to="/contact" className="text-primary hover:underline">Contact page</Link> for 24/7 support.
              Looking for free credits to share with your network? Our <Link to="/gift-code" className="text-primary hover:underline">Gift Code page</Link> has
              the latest codes and redemption instructions.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="font-heading text-2xl font-bold text-primary mb-6">Malamal365 Agent Program — FAQ</h2>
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

      <div className="text-center py-12 bg-card">
        <a
          href="https://www.malamal3653.vip/#/"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-gradient-gold font-heading font-bold px-10 py-4 rounded-xl text-primary-foreground shadow-gold animate-pulse-gold hover:scale-105 transition-transform inline-block"
        >
          Start Earning as a Malamal365 Agent
        </a>
      </div>
    </main>
    <Footer />
  </>
);

export default AgentProgram;
