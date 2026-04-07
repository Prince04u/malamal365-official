import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";

const steps = [
  { num: "01", title: "Register Your Malamal365 Account", desc: "Open malamal3653.vip and tap Register. Enter your mobile number, create a password, and add a referral code if someone shared one with you (both of you get bonuses). Verify the OTP that lands on your phone. Done — your account is live in under 60 seconds. A welcome bonus and a free gift code are waiting in your wallet." },
  { num: "02", title: "Login to Malamal365", desc: "Tap Login, enter your registered number and password, and you are inside. Your dashboard shows your wallet balance, active game rounds, recent results, and agent referral stats. Forgot your password? Tap Forgot Password, verify the OTP, and set a new one. Works on any device — Android, iPhone, tablet, laptop, desktop. No app needed." },
  { num: "03", title: "Deposit Money Into Your Wallet", desc: "Go to the Deposit section. Pick Google Pay, PhonePe, Paytm, or bank transfer. The minimum deposit is ₹100. Complete the payment and money appears in your wallet instantly. Your first deposit gets a 25% bonus, second gets 27%, and third gets 29%. If you have a gift code, redeem it in the wallet for extra credits on top." },
  { num: "04", title: "Pick a Game and Place Your Prediction", desc: "Head to the Lottery section and choose Win Go, Racing, or K3. In Win Go, pick a colour — Red, Green, or Violet — before the countdown ends. Red and Green pay 2×, Violet pays up to 9×. Set your bet (minimum ₹10) and confirm. New rounds start every 1, 3, or 5 minutes. You can also try Aviator, slots, or other games from the Hot Games section." },
  { num: "05", title: "Check the Result", desc: "When the timer hits zero, the result shows immediately. If your prediction matches, winnings are calculated and credited to your wallet on the spot. Missed this round? Another one starts in a minute or two. All results are provably fair and verifiable — no guesswork about whether the system is rigged." },
  { num: "06", title: "Withdraw Your Winnings", desc: "Tap Withdraw, enter how much you want, choose UPI or bank transfer, and confirm. Malamal365 processes it in under 2 minutes. No minimum withdrawal. No hidden fees. No processing charges. Money lands in your account almost immediately. Withdrawals are open 24/7 — weekends and holidays included." },
];

const tips = [
  "Start small — bet ₹10 to ₹50 per round until you understand the rhythm. You can increase once you are comfortable.",
  "Set a daily budget and stick to it. If your limit is ₹500, stop at ₹500. Discipline matters more than luck over time.",
  "Look at result history. Every round is independent, but patterns can help you develop a personal strategy.",
  "Redeem every gift code you can find. They give you free credits — risk-free rounds. Check Telegram daily for drops.",
  "Use the agent program alongside playing. Even 5-10 referrals generating 5% commission can subsidise your gameplay.",
  "Withdraw regularly. Take out profits, keep a comfortable playing balance. Do not let winnings pile up unused.",
  "Join Telegram and WhatsApp communities — players share strategies, celebrate wins, and post gift codes there.",
  "Try different games. Win Go, Racing, and K3 each have different pacing and payout structures. Find what suits you.",
];

const faqItems = [
  { q: "How do I register on Malamal365?", a: "Go to malamal3653.vip, tap Register, enter your mobile number, create a password, add a referral code if you have one, and verify the OTP. Your account is live in under a minute with a welcome bonus in your wallet." },
  { q: "How do I login to Malamal365?", a: "Tap Login on the site, enter your registered number and password. Forgot your password? Use Forgot Password to reset via OTP. Works on any device — phone, tablet, computer — 24/7." },
  { q: "What is the minimum deposit?", a: "₹100. Pay via Google Pay, PhonePe, Paytm, or bank transfer. Balance appears instantly. First deposit gets 25% bonus." },
  { q: "How do I place a bet on Malamal365?", a: "After login, enter a live game round (Win Go, Racing, or K3). Pick your colour or number, set your bet amount (minimum ₹10), and confirm before the countdown ends. Results are instant." },
  { q: "How fast are Malamal365 withdrawals?", a: "Under 2 minutes. No minimum, no fees. Choose UPI or bank transfer and money lands almost immediately. Available 24/7, 365 days a year." },
  { q: "What games can I play on Malamal365?", a: "Win Go (colour prediction), Racing, K3 (dice), Aviator (crash game), Fortune Gems, Super Ace, Chicken Road, Lucky Neko, Fortune Ox, and a Kerala lottery section. New games are added regularly." },
  { q: "Are Malamal365 game results fair?", a: "Yes. Every round result is provably fair and independently verifiable. The platform uses a transparent system — no house edge manipulation." },
  { q: "Can I play Malamal365 on my phone?", a: "Yes. The site is fully mobile-optimised. No app download needed — open malamal3653.vip in any browser on Android or iOS and everything works perfectly." },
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

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  "name": "How to Play Malamal365 — Register, Login, Predict Colours & Win Real Cash",
  "description": "Step-by-step beginner guide: register on Malamal365, login, deposit via UPI, play Win Go colour prediction, and withdraw winnings in under 2 minutes.",
  "step": steps.map((s, i) => ({
    "@type": "HowToStep",
    "position": i + 1,
    "name": s.title,
    "text": s.desc,
  })),
};

const HowToPlay = () => (
  <>
    <SEOHead
      title="How to Play Malamal365 — Register, Login & Win (Step-by-Step Guide 2025)"
      description="Complete Malamal365 beginner guide: register in 60 seconds, login, deposit ₹100 via UPI, play Win Go, Racing & K3 colour prediction, and withdraw real money in under 2 min. Tips & strategies included."
      canonical="https://malamal365.com/how-to-play"
      schema={[faqSchema, howToSchema]}
    />
    <Navbar />
    <main className="pt-16">
      <section className="bg-gradient-hero sparkle-bg py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-gradient-gold mb-4">
            How to Play Malamal365 — Complete Beginner Guide
          </h1>
          <p className="font-body text-muted-foreground max-w-2xl mx-auto">
            Never played colour prediction before? This guide covers everything from Malamal365 registration to
            cashing out your first win. It takes 3 minutes to read and you will be playing within 5. If you are
            already familiar with the basics, jump straight to the <Link to="/gift-code" className="text-primary hover:underline">gift code page</Link> to
            grab some free credits before you start.
          </p>
        </div>
      </section>

      {/* The Basics */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="font-heading text-2xl font-bold text-primary mb-4">What Is Colour Prediction on Malamal365?</h2>
          <div className="font-body text-muted-foreground leading-relaxed space-y-4">
            <p>
              Colour prediction is the core game on Malamal365. A new round starts every few minutes. You pick a
              colour — Red, Green, or Violet — place a bet, and wait for the result. If your prediction matches,
              you win money based on the payout multiplier. Red and Green typically pay 2× your bet. Violet can
              go up to 9×.
            </p>
            <p>
              <strong>Quick example:</strong> You bet ₹100 on Red. The round ends, Red shows up — you win ₹200.
              That ₹200 is in your wallet immediately. You can play another round, try a different game like
              Racing or K3, or withdraw to your bank in under 2 minutes. The platform also has Aviator, slot games,
              and more — but Win Go colour prediction is where most players start.
            </p>
            <p>
              Malamal365 makes the experience smooth, secure, and fast. Results are verifiable, support is real,
              and over 50,000 people play here every day. The <Link to="/about" className="text-primary hover:underline">About page</Link> covers
              the platform's story and security details if you want to learn more before you start.
            </p>
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="font-heading text-2xl font-bold text-primary mb-8 text-center">Step-by-Step: From Signup to Cashout</h2>
          <div className="space-y-8">
            {steps.map((step) => (
              <div key={step.num} className="flex gap-6 items-start bg-gradient-card border border-border rounded-xl p-6 hover:shadow-gold transition-shadow">
                <div className="flex-shrink-0 w-14 h-14 bg-gradient-gold rounded-lg flex items-center justify-center">
                  <span className="font-heading text-xl font-black text-primary-foreground">{step.num}</span>
                </div>
                <div>
                  <h3 className="font-heading text-lg font-bold text-primary mb-1">{step.title}</h3>
                  <p className="font-body text-sm text-muted-foreground">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tips */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="font-heading text-2xl font-bold text-primary mb-4">8 Tips From Experienced Malamal365 Players</h2>
          <p className="font-body text-muted-foreground mb-6 leading-relaxed">
            These come from players who have been on the platform for months. They will not guarantee wins, but
            they will help you play smarter and avoid common mistakes.
          </p>
          <ul className="font-body text-muted-foreground space-y-3">
            {tips.map((tip) => (
              <li key={tip} className="flex items-start gap-2">
                <span className="text-primary mt-1">✦</span>
                {tip}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Common Mistakes */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="font-heading text-2xl font-bold text-primary mb-4">Common Mistakes New Players Make</h2>
          <div className="font-body text-muted-foreground leading-relaxed space-y-4">
            <p>
              <strong>Going all-in on the first round:</strong> Resist the temptation. Start with ₹10-₹50 bets
              to learn the rhythm. You can always increase once you are comfortable with how rounds work.
            </p>
            <p>
              <strong>Chasing losses:</strong> Lost three rounds in a row? Do not double your bet to "make it back."
              Take a break. Rounds run all day — there is no rush.
            </p>
            <p>
              <strong>Ignoring gift codes:</strong> Free credits are free money. Check the Telegram channel every
              morning and redeem every <Link to="/gift-code" className="text-primary hover:underline">gift code</Link> you
              find. Use those free credits instead of your own balance whenever possible.
            </p>
            <p>
              <strong>Not withdrawing profits:</strong> If you are up ₹500 from a ₹200 deposit, take out ₹300 and
              play with the original. Lock in profits. Smart bankroll management is the difference between fun and regret.
            </p>
            <p>
              <strong>Skipping the agent program:</strong> Even if you only refer 5 friends, the 5% commission on their
              recharges adds up. It can fund your gameplay entirely. Read the <Link to="/agent-program" className="text-primary hover:underline">agent program page</Link> for
              full details.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="font-heading text-2xl font-bold text-primary mb-6">Malamal365 How to Play — FAQ</h2>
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
          Start Playing Malamal365 Now
        </a>
      </div>
    </main>
    <Footer />
  </>
);

export default HowToPlay;
