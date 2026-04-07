import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import { Mail, Phone, MessageCircle, Clock, Shield, HelpCircle } from "lucide-react";

const faqItems = [
  { q: "How do I contact Malamal365 support?", a: "Three ways: Telegram (fastest — 5-10 minute responses), WhatsApp (private one-on-one help), or email (for detailed or documented issues). Support runs 24/7 including weekends and holidays. Real humans, not chatbots." },
  { q: "I cannot login to my Malamal365 account — what should I do?", a: "First, double-check your phone number and password. If correct, tap Forgot Password, verify the OTP, and set a new one. Try clearing your browser cache or using a different browser. Still stuck? Message support on Telegram with your registered number and they will resolve it within minutes." },
  { q: "How fast does Malamal365 support respond?", a: "Telegram and WhatsApp: 5-10 minutes on average. Email: 2-4 hours for complex issues. Urgent problems like account security or stuck withdrawals get immediate priority." },
  { q: "Can I contact support about the agent program?", a: "Absolutely. The team handles agent queries daily — commission tracking, referral issues, advance salary applications, ads fund requests, and growing your network. They can also connect you with the agent management team." },
  { q: "What kinds of problems does Malamal365 support handle?", a: "Everything: login issues, registration help, deposits not reflecting, withdrawal delays, gift code errors, agent program questions, account security, game rules, payment setup, and anything else platform-related." },
  { q: "Is Malamal365 support available in Hindi?", a: "Yes. The team speaks fluent English and Hindi. Write in whichever language you prefer — they respond in the same language." },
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

const contactChannels = [
  { icon: MessageCircle, title: "Telegram (Fastest)", desc: "Drop your question in the official Telegram channel and a support agent responds within 5-10 minutes. You also get daily gift code drops and platform announcements in the same place." },
  { icon: Phone, title: "WhatsApp", desc: "Prefer private conversations? Message us on WhatsApp for one-on-one help with login problems, withdrawal issues, gift code errors, or anything else. Your agent is usually reachable on WhatsApp too." },
  { icon: Mail, title: "Email", desc: "Best for detailed issues, partnership proposals, or anything that needs documentation. Response time is 2-4 hours. Great for issues that need a proper paper trail." },
  { icon: Clock, title: "24/7, 365 Days", desc: "Support never closes. Not on weekends, not on holidays, not at 3 AM. Gaming does not follow office hours, so neither does our support team." },
  { icon: Shield, title: "Secure & Private", desc: "All support conversations are encrypted. We never ask for your password, OTP, or bank PIN. If someone claiming to be Malamal365 asks for these, it is a scam — report it immediately." },
  { icon: HelpCircle, title: "Self-Help Resources", desc: "Check the FAQ sections on every page of this site first. Our How to Play guide, Gift Code page, and Agent Program page answer most common questions in detail." },
];

const Contact = () => (
  <>
    <SEOHead
      title="Contact Malamal365 — 24/7 Support via Telegram, WhatsApp & Email"
      description="Need help with Malamal365 login, registration, gift codes, or withdrawals? Contact 24/7 support on Telegram (5-min response), WhatsApp, or email. Real humans, real solutions, Hindi & English."
      canonical="https://malamal365.com/contact"
      schema={[faqSchema]}
    />
    <Navbar />
    <main className="pt-16">
      <section className="bg-gradient-hero sparkle-bg py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-gradient-gold mb-4">
            Contact Malamal365 — Real Support, Real Fast
          </h1>
          <p className="font-body text-muted-foreground max-w-2xl mx-auto">
            Whether you have a question about Malamal365 login, a gift code that is not working, or a withdrawal
            that seems delayed — we are here 24 hours a day, 7 days a week. No automated replies, no ticket
            queues. Message us on Telegram or WhatsApp and a real person responds in minutes. We handle
            everything from <Link to="/how-to-play" className="text-primary hover:underline">registration help</Link> to
            <Link to="/agent-program" className="text-primary hover:underline"> agent program</Link> queries.
          </p>
        </div>
      </section>

      {/* Why Support Is Different */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="font-heading text-2xl font-bold text-primary mb-4">What Makes Malamal365 Support Different</h2>
          <div className="font-body text-muted-foreground leading-relaxed space-y-4">
            <p>
              Most prediction platforms have terrible support. You send a message, get an auto-reply, wait hours,
              and eventually receive a generic answer that does not help. At Malamal365, support works differently.
              Here is what that actually means:
            </p>
            <p>
              <strong>Real humans, not bots:</strong> When you message on Telegram or WhatsApp, a trained support
              agent responds. They can access your account, check transactions, and fix problems on the spot.
              Having trouble with Malamal365 login? They walk you through it step by step. Withdrawal delayed?
              They trace it and resolve it right there in the chat.
            </p>
            <p>
              <strong>Fast responses:</strong> Average response time on Telegram is 5-10 minutes. WhatsApp is
              similar. Email takes 2-4 hours for more complex issues. Urgent problems — account security, stuck
              withdrawals — get jumped on immediately.
            </p>
            <p>
              <strong>Hindi and English:</strong> The team speaks both fluently. Write in whichever language is
              more comfortable. No translation apps needed, no miscommunication.
            </p>
            <p>
              <strong>Never closed:</strong> 24 hours, 7 days, 365 days. Sunday midnight? Republic Day at 4 AM?
              It does not matter. If you have a problem, someone is available to help. That is not a marketing
              claim — it is how the team actually operates, because players are active around the clock.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Channels */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="font-heading text-2xl font-bold text-primary mb-8 text-center">Ways to Reach Malamal365 Support</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {contactChannels.map((c) => (
              <div key={c.title} className="bg-gradient-card border border-border rounded-xl p-6 hover:shadow-gold transition-shadow">
                <c.icon className="text-primary mb-3" size={32} />
                <h3 className="font-heading text-lg font-bold text-primary mb-2">{c.title}</h3>
                <p className="font-body text-sm text-muted-foreground">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Common Issues */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="font-heading text-2xl font-bold text-primary mb-4">Common Issues Our Support Team Handles</h2>
          <div className="font-body text-muted-foreground leading-relaxed space-y-4">
            <p>
              Here are the things players ask about most. If your problem is on this list, chances are it will be
              resolved within minutes of contacting support.
            </p>
            <ul className="space-y-3">
              {[
                "Login Issues — password reset, OTP not arriving, account lockout, browser problems",
                "Registration Help — signup errors, OTP failures, invite code not working",
                "Deposits — payment not reflecting, UPI errors, bank transfer delays, wrong amount",
                "Withdrawals — processing delay, bank verification, UPI linking issues",
                "Gift Codes — code expired, already used, not working, wrong value credited",
                "Agent Program — commission not showing, referral tracking, advance salary, ads fund",
                "Account Security — suspicious login, password change, two-factor authentication",
                "Game Questions — Win Go rules, K3 strategies, Racing betting, Aviator mechanics",
                "Technical — site not loading, lag, notification issues, display problems on devices",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="text-primary mt-1">✦</span>
                  {item}
                </li>
              ))}
            </ul>
            <p>
              For detailed guides on any of these topics, check our <Link to="/how-to-play" className="text-primary hover:underline">How to Play page</Link>,
              <Link to="/gift-code" className="text-primary hover:underline"> Gift Code page</Link>, or
              <Link to="/agent-program" className="text-primary hover:underline"> Agent Program page</Link>. Each includes
              step-by-step instructions and an FAQ section.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="bg-gradient-card border border-border rounded-xl p-8">
            <h2 className="font-heading text-2xl font-bold text-primary mb-2 text-center">Send Us a Message</h2>
            <p className="font-body text-sm text-muted-foreground text-center mb-6">
              For faster help, use Telegram or WhatsApp above. For everything else, drop us a message here.
            </p>
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <input type="text" placeholder="Your Name" className="w-full bg-input border border-border rounded-lg px-4 py-3 font-body text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-ring focus:outline-none" />
              <input type="email" placeholder="Email Address" className="w-full bg-input border border-border rounded-lg px-4 py-3 font-body text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-ring focus:outline-none" />
              <input type="tel" placeholder="Mobile Number (registered on Malamal365)" className="w-full bg-input border border-border rounded-lg px-4 py-3 font-body text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-ring focus:outline-none" />
              <select className="w-full bg-input border border-border rounded-lg px-4 py-3 font-body text-muted-foreground focus:ring-2 focus:ring-ring focus:outline-none">
                <option>Login or Password Issue</option>
                <option>Registration Help</option>
                <option>Gift Code Problem</option>
                <option>Deposit Not Reflecting</option>
                <option>Withdrawal Delay</option>
                <option>Agent Program Question</option>
                <option>Account Security</option>
                <option>Something Else</option>
              </select>
              <textarea placeholder="Describe your issue — the more detail you give, the faster we can help..." rows={5} className="w-full bg-input border border-border rounded-lg px-4 py-3 font-body text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-ring focus:outline-none resize-none" />
              <button type="submit" className="w-full bg-gradient-gold font-heading font-bold py-3 rounded-lg text-primary-foreground shadow-gold hover:opacity-90 transition-opacity">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="font-heading text-2xl font-bold text-primary mb-6">Malamal365 Support — FAQ</h2>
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

export default Contact;
