import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import logo from "@/assets/logo_malamal.jpg";
import details1 from "@/assets/details_1.jpg";
import details2 from "@/assets/details_2.jpg";
import { Shield, Zap, Users, Gift, Star, TrendingUp, CheckCircle, Clock, Smartphone, Award } from "lucide-react";

const features = [
  { icon: Zap, title: "Withdrawals in Under 2 Minutes", desc: "You tap withdraw, pick UPI or bank transfer, and the money hits your account before you finish your chai. No processing queues, no 24-hour wait. Thousands of players cash out daily without a single hitch." },
  { icon: Shield, title: "Bank-Grade Security", desc: "256-bit SSL encryption, PCI-DSS compliant payment gateways, automated fraud monitoring, and segregated player funds. Your money and data are protected the same way your bank protects them." },
  { icon: Users, title: "Agent Program That Pays Real Money", desc: "Share your referral link and earn 5% of every recharge your referrals make — forever. Your network grows six levels deep with up to 6% salary. Some agents pull in lakhs monthly. No earning cap." },
  { icon: Gift, title: "Free Gift Codes Every Day", desc: "Fresh codes drop on Telegram every morning. Redeem them for free wallet credits, cashback, or VIP bonuses. New players get a welcome code right after signup. Free money, no strings attached." },
  { icon: Star, title: "Real Humans on Support", desc: "Stuck at the login screen? Withdrawal not showing? Message us on Telegram or WhatsApp — a real person responds in 5-10 minutes. No bots, no ticket queues. We speak Hindi and English." },
  { icon: TrendingUp, title: "Transparent Game Results", desc: "Every Win Go, Racing, and K3 result is provably fair. You can verify outcomes yourself. No black box, no house manipulation. Over 50,000 players trust this system daily." },
];

const stats = [
  { num: "50,000+", label: "Daily Players" },
  { num: "₹2 Cr+", label: "Paid Out Every Day" },
  { num: "99.9%", label: "Platform Uptime" },
  { num: "< 2 Min", label: "Average Withdrawal" },
];

const howItWorks = [
  { icon: Smartphone, title: "Step 1 — Register", desc: "Open malamal3653.vip, tap Register. Enter your phone number, create a password, add a referral code if you have one, and verify the OTP. Takes about 60 seconds. You get a welcome bonus and a free gift code immediately." },
  { icon: CheckCircle, title: "Step 2 — Login & Deposit", desc: "Use your number and password to login. Open the wallet, tap Deposit, and send ₹100 or more through Google Pay, PhonePe, Paytm, or bank transfer. Balance shows up instantly. First deposit gets you a 25% bonus." },
  { icon: Clock, title: "Step 3 — Pick a Game & Predict", desc: "Choose Win Go, Racing, or K3 from the lottery section. Pick your colour or number before the countdown ends. Red and Green pay 2×, Violet goes up to 9×. New rounds start every 1-3 minutes." },
  { icon: Award, title: "Step 4 — Withdraw Your Winnings", desc: "Won? Go to Withdraw, enter the amount, choose UPI or bank, and confirm. Malamal365 processes it in under 2 minutes. No minimum withdrawal, no hidden fees." },
];

const faqItems = [
  { q: "What is Malamal365 and how does it work?", a: "Malamal365 is a colour prediction platform where you join timed rounds and predict whether the result will be Red, Green, or Violet. Get it right, you win real money — up to 9× your bet. The platform also offers games like Win Go, Racing, K3, Aviator, and slots. Over 50,000 people play daily, and more than ₹2 Crore is paid out every single day." },
  { q: "How do I register on Malamal365?", a: "Visit malamal3653.vip and tap Register. Enter your mobile number, set a password, paste a referral code if you have one, and verify via OTP. Your account activates immediately and a welcome bonus lands in your wallet. The whole thing takes under one minute." },
  { q: "How do I login to Malamal365?", a: "Go to malamal3653.vip, tap Login, type your phone number and password — done. If you forgot your password, tap Forgot Password, verify the OTP, and set a new one. Works on any phone, tablet, or computer." },
  { q: "Where can I find a Malamal365 free gift code?", a: "Gift codes drop daily on the official Telegram channel and WhatsApp groups. They are also posted on Instagram, Facebook, and YouTube. Your agent may have exclusive codes too. New players get a welcome gift code automatically after registration. Visit our Gift Code page for the latest codes and redemption steps." },
  { q: "Is Malamal365 safe to use?", a: "Yes. The site uses 256-bit SSL encryption, PCI-DSS compliant payment gateways, and automated fraud detection. Every game result is verifiable. Thousands of withdrawals process daily without issues." },
  { q: "What is the minimum deposit on Malamal365?", a: "₹100. Pay via Google Pay, PhonePe, Paytm, or bank transfer. Money appears in your wallet instantly. Your first deposit gets a 25% bonus, second gets 27%, and third gets 29%." },
  { q: "How fast are Malamal365 withdrawals?", a: "Under 2 minutes. No minimum amount, no processing fee. Pick UPI or bank transfer and confirm — the money lands in your account almost immediately. Withdrawals are open 24/7, 365 days." },
  { q: "What is the Malamal365 agent program?", a: "You share your referral link. People sign up through it. You earn 5% of every recharge they make — forever. Your network extends six levels deep with 1-6% commissions. Plus per-referral bonuses up to ₹388, advance salary, and ads fund support. No cap on earnings." },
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

const orgSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Malamal365",
  "url": "https://malamal3653.vip",
  "logo": "https://malamal3653.vip/static/manifest/logo-home-header.png",
  "description": "India's leading colour prediction platform — predict, play, and withdraw real cash in under 2 minutes.",
  "contactPoint": { "@type": "ContactPoint", "contactType": "customer support", "availableLanguage": ["English", "Hindi"] },
};

const Index = () => (
  <>
    <SEOHead
      title="Malamal365 Login & Register | Colour Prediction Game — Win ₹Real Cash"
      description="Malamal365 login or register in 60 seconds. Play Win Go, Racing & K3 colour prediction games. Grab free gift codes daily, predict Red/Green/Violet, and withdraw winnings in under 2 min. Trusted by 50K+ players."
      canonical="https://malamal365.com"
      schema={[faqSchema, orgSchema]}
    />
    <Navbar />
    <main className="pt-16">
      {/* Hero */}
      <section className="relative bg-gradient-hero min-h-[90vh] flex items-center overflow-hidden sparkle-bg">
        <div className="container mx-auto px-4 py-20 text-center relative z-10">
          <img
            src={logo}
            alt="Malamal365 official logo — India's number one colour prediction platform for Win Go, Racing and K3 games"
            className="w-32 h-32 md:w-40 md:h-40 rounded-full mx-auto shadow-gold animate-float mb-8"
          />
          <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl font-black text-gradient-gold mb-4 leading-tight">
            MALAMAL 365
          </h1>
          <p className="font-heading text-xl md:text-2xl text-primary mb-2">
            India's #1 Colour Prediction Platform
          </p>
          <p className="font-body text-muted-foreground max-w-2xl mx-auto mb-10 text-base md:text-lg leading-relaxed">
            Malamal365 is where thousands of Indians play colour prediction games like Win Go, Racing, and K3 every single day.
            The rules are dead simple — pick Red, Green, or Violet before the timer runs out, and if your guess is right,
            you win up to 9× your bet. Withdrawals land in your bank in under 2 minutes. New players get a free gift code
            the moment they finish signing up. Over 50,000 people trust this platform daily, with more than ₹2 Crore paid
            out every 24 hours. Whether you want to <Link to="/how-to-play" className="text-primary hover:underline">learn how to play</Link>,
            grab a <Link to="/gift-code" className="text-primary hover:underline">free gift code</Link>, or
            explore the <Link to="/agent-program" className="text-primary hover:underline">agent program</Link> — you are in the right place.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://www.malamal3653.vip/#/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-gold font-heading text-lg font-bold px-10 py-4 rounded-xl text-primary-foreground shadow-gold animate-pulse-gold hover:scale-105 transition-transform inline-block"
            >
              Register on Malamal365
            </a>
            <a
              href="https://www.malamal3653.vip/#/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-crimson font-heading text-lg font-bold px-10 py-4 rounded-xl text-secondary-foreground shadow-crimson hover:scale-105 transition-transform inline-block"
            >
              Malamal365 Login
            </a>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((s) => (
              <div key={s.label} className="text-center bg-gradient-card border border-border rounded-xl p-6">
                <p className="font-heading text-3xl md:text-4xl font-black text-gradient-gold">{s.num}</p>
                <p className="font-body text-sm text-muted-foreground mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What is Malamal365 */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-center text-gradient-gold mb-6">
            What Is Malamal365? A Straight Answer
          </h2>
          <div className="space-y-4 font-body text-muted-foreground leading-relaxed">
            <p>
              If you have been hearing about Malamal365 in Telegram groups and YouTube videos but never quite understood
              what it actually is — here is the short version. It is a prediction gaming platform where you bet on
              colours and numbers. The main games are <strong>Win Go</strong> (pick a colour every 1-3 minutes),
              <strong> Racing</strong> (predict race outcomes), and <strong>K3</strong> (dice-based predictions).
              Beyond those, the platform also has popular titles like Aviator, Chicken Road, Fortune Gems, Super Ace,
              and a full slots section.
            </p>
            <p>
              <strong>Let me walk you through a real session:</strong> You open the site on your phone, login with
              your number and password, and head to Win Go. A countdown is running — you have 30 seconds to pick.
              You tap Green and bet ₹100. Timer hits zero, result comes up Green. ₹200 in your wallet. You play
              three more rounds, win two, and decide to cash out. You tap Withdraw, enter your UPI, and before you
              can switch apps, ₹350 has landed in your bank. That is not an exaggeration — it is how thousands of
              people experience the platform every day.
            </p>
            <p>
              What separates Malamal365 from random colour prediction sites? A few things that actually matter.
              First, <strong>the speed</strong> — withdrawals genuinely process in under 2 minutes. Second,
              <strong> the deposit bonuses</strong> — your first deposit gets a 25% bonus, second gets 27%, and
              third gets 29%. Third, <strong>the variety</strong> — it is not just one game. Win Go, Racing, K3,
              Aviator, slots, Kerala lottery — there is something for every kind of player. Fourth,
              <strong> the VIP system</strong> — regular players earn weekly and monthly salary bonuses, rebates,
              and exclusive rewards based on their activity level.
            </p>
            <p>
              The platform works on any device with a browser. Android, iPhone, tablet, laptop — no app download
              needed. Just open the site, <Link to="/how-to-play" className="text-primary hover:underline">register and start playing</Link>.
              Minimum deposit is ₹100 via Google Pay, PhonePe, Paytm, or bank transfer. And if you want to
              earn without playing, the <Link to="/agent-program" className="text-primary hover:underline">agent program</Link> lets
              you make money just by sharing your referral link.
            </p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-center text-gradient-gold mb-4">
            Why Players Choose Malamal365
          </h2>
          <p className="text-center text-muted-foreground font-body mb-12 max-w-2xl mx-auto">
            We asked our community what keeps them coming back. These six things came up every time.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => (
              <div key={f.title} className="bg-gradient-card border border-border rounded-xl p-6 hover:shadow-gold transition-shadow group">
                <div className="w-12 h-12 bg-gradient-gold rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <f.icon className="text-primary-foreground" size={24} />
                </div>
                <h3 className="font-heading text-lg font-bold text-primary mb-2">{f.title}</h3>
                <p className="font-body text-sm text-muted-foreground">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-center text-gradient-gold mb-4">
            How to Get Started — 4 Easy Steps
          </h2>
          <p className="text-center text-muted-foreground font-body mb-12 max-w-2xl mx-auto">
            Brand new to colour prediction? Read our <Link to="/how-to-play" className="text-primary hover:underline">complete beginner guide</Link> for
            detailed tips, or follow these four steps to start playing right now.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {howItWorks.map((step, i) => (
              <div key={step.title} className="flex gap-4 items-start bg-gradient-card border border-border rounded-xl p-6 hover:shadow-gold transition-shadow">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-gold rounded-lg flex items-center justify-center">
                  <span className="font-heading text-lg font-black text-primary-foreground">{String(i + 1).padStart(2, "0")}</span>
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

      {/* Games Available */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-center text-gradient-gold mb-6">
            Games You Can Play on Malamal365
          </h2>
          <div className="space-y-4 font-body text-muted-foreground leading-relaxed">
            <p>
              Malamal365 is not a one-game platform. Once you login, you will find multiple categories of games to choose from.
              Here is a quick rundown of what is available:
            </p>
            <p>
              <strong>Win Go</strong> — the flagship colour prediction game. A new round starts every 1, 3, or 5 minutes.
              Pick Red, Green, or Violet, set your bet, and wait for the result. Red and Green pay 2×, Violet pays up to 9×.
              This is what most players start with, and many stick with it because the pace is perfect — fast enough to be
              exciting, slow enough to think.
            </p>
            <p>
              <strong>Racing</strong> — predict the outcome of virtual races. Faster rounds, different betting options,
              and a different kind of excitement. Good if you want variety from standard colour prediction.
            </p>
            <p>
              <strong>K3</strong> — dice-based predictions. Three dice roll, you predict the total or specific combinations.
              More options mean more strategies. Popular with players who enjoy number-based games.
            </p>
            <p>
              <strong>Aviator, Slots & More</strong> — the platform also has popular crash games like Aviator, slot games
              like Fortune Gems, Chicken Road, Super Ace, Lucky Neko, and Fortune Ox. Plus a Kerala lottery section.
              Whatever your gaming preference, Malamal365 probably has something for you.
            </p>
          </div>
        </div>
      </section>

      {/* Agent Program Preview */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-center text-gradient-gold mb-4">
            Earn Without Playing — The Agent Program
          </h2>
          <p className="text-center text-muted-foreground font-body mb-12 max-w-2xl mx-auto leading-relaxed">
            Not interested in playing games? You can still make money on Malamal365. Share your referral link, and
            every time someone signs up and recharges through it, you earn 5% commission — forever. Build a network
            and earn up to 6% across six levels. Read the <Link to="/agent-program" className="text-primary hover:underline">full agent program breakdown</Link> for
            exact numbers, advance salary details, and ads fund support.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <img src={details1} alt="Malamal365 agent hiring poster showing roles for dedicated agents, ad runners, influencers, YouTubers, and SEO experts" className="rounded-xl shadow-gold gold-border w-full" />
            <img src={details2} alt="Malamal365 agent salary structure showing 5 percent direct commission and multi-level recharge salary across 6 levels" className="rounded-xl shadow-gold gold-border w-full" />
          </div>
        </div>
      </section>

      {/* Gift Code Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-center text-gradient-gold mb-4">
            Malamal365 Gift Codes — Free Money Every Day
          </h2>
          <div className="space-y-4 font-body text-muted-foreground leading-relaxed">
            <p>
              Every morning the Malamal365 team drops fresh gift codes on the official Telegram channel. Each code gives
              you real wallet credits — anywhere from ₹10 to ₹500+ during festivals. Redeeming one takes about 10 seconds:
              login, go to your wallet, tap "Redeem Gift Code," paste the code, done. The credits appear instantly.
            </p>
            <p>
              New users automatically get a welcome gift code after completing registration. After that, your best bet is
              to join the Telegram channel and turn on notifications so you never miss a drop. Your agent might also have
              exclusive codes that are not shared publicly. Check our <Link to="/gift-code" className="text-primary hover:underline">dedicated gift code page</Link> for
              a complete redemption guide and tips on maximising your free credits.
            </p>
          </div>
        </div>
      </section>

      {/* Login & Register Guide */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-center text-gradient-gold mb-6">
            Malamal365 Login & Register — Quick Guide
          </h2>
          <div className="space-y-4 font-body text-muted-foreground leading-relaxed">
            <p>
              <strong>First time here?</strong> Open <a href="https://www.malamal3653.vip/#/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">malamal3653.vip</a> on
              your phone or computer. Tap Register. Enter your mobile number, pick a password, add a referral code
              if someone gave you one (both of you get bonuses), and verify the OTP that arrives on your phone.
              Your account is live in under 60 seconds, and a welcome bonus + free gift code are waiting in your wallet.
            </p>
            <p>
              <strong>Returning player?</strong> Tap Login, enter your number and password, and you are in. Forgot
              your password? Hit "Forgot Password," verify the OTP, set a new one, and you are back. No lockouts,
              no waiting periods. Works on any device — the site is fully mobile-responsive.
            </p>
            <p>
              Want the full walkthrough with screenshots and tips? Head to our <Link to="/how-to-play" className="text-primary hover:underline">How to Play guide</Link>.
              Have questions about your account? Check the <Link to="/contact" className="text-primary hover:underline">Contact page</Link> for
              24/7 support options. Malamal365 is built so that anyone — whether you are tech-savvy or not — can
              register, deposit, play, and withdraw without any confusion.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-hero sparkle-bg">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-gradient-gold mb-4">
            50,000 Players Already Trust Malamal365
          </h2>
          <p className="font-body text-muted-foreground mb-8 max-w-lg mx-auto">
            Every day, thousands predict, win, and withdraw real cash. Registration takes a minute, you get a free
            gift code, your first deposit earns a 25% bonus, and your first withdrawal could hit your bank in under
            2 minutes. Malamal365 is the platform people switch to and stay on.
          </p>
          <a
            href="https://www.malamal3653.vip/#/"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gradient-gold font-heading text-lg font-bold px-12 py-4 rounded-xl text-primary-foreground shadow-gold animate-pulse-gold hover:scale-105 transition-transform inline-block"
          >
            Join Malamal365 Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="font-heading text-3xl font-bold text-center text-gradient-gold mb-4">
            Malamal365 — Frequently Asked Questions
          </h2>
          <p className="text-center text-muted-foreground font-body mb-10 max-w-2xl mx-auto">
            Honest answers to the questions players ask most. No fluff, no filler.
          </p>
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
    </main>
    <Footer />
  </>
);

export default Index;
