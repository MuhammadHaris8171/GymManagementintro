import React from 'react';
import gymImage from './assets/images/Gym1.PNG'

const PRODUCT_NAME = 'ProGym Manager'; 
const TAGLINE = 'Simple. Fast. Reliable gym management for owners and staff.';

const FEATURES = [
  {
    id: 'f1',
    title: 'Easy Member Management',
    desc: 'Add, renew, and track members in seconds. Searchable profiles, expiry alerts and quick payments — no training required.'
  },
  {
    id: 'f2',
    title: 'Payments & Invoicing',
    desc: 'Record payments, track outstanding dues, and download receipts. Works with cash, cards, and manual entry.'
  },
  {
    id: 'f3',
    title: 'Staff & Roles',
    desc: 'Create staff accounts with tailored permissions — reception, coach, manager — control who can do what.'
  },
  {
    id: 'f4',
    title: 'Plan & Subscription Builder',
    desc: 'Create monthly, quarterly, or yearly plans with discounts. Easy to change and show to prospects.'
  },
  {
    id: 'f5',
    title: 'Simple Finance Dashboard',
    desc: 'See income vs expenses at a glance. Export data for your accountant or tax season.'
  },
  {
    id: 'f6',
    title: 'Enquiries & Leads',
    desc: 'Record walk-ins and online enquiries, follow up, and convert leads to paying members.'
  }
];

const PRICING = [
  { id: 'p1', name: 'Starter', price: 'Free', bullets: ['Single location', 'Basic member management', 'Email support'] },
  { id: 'p2', name: 'Growth', price: '$29/mo', bullets: ['Multiple staff', 'Payments & invoices', 'Priority support'] },
  { id: 'p3', name: 'Pro', price: '$79/mo', bullets: ['Advanced reports', 'Custom roles', 'Dedicated onboarding'] },
];

const TESTIMONIALS = [
  { id: 1, name: 'Ali — Gym Owner', quote: 'ProGym Manager made running my gym 10x easier. I spend less time on admin and more with members.' },
  { id: 2, name: 'Sara — Receptionist', quote: `I can add new members fast and know when someone's subscription is expiring. No training needed.` },
];

// ---------------------------
// Reusable components
// ---------------------------
function Container({ children }) {
  return <div className="min-h-screen bg-surface py-8 px-4 md:px-12 lg:px-24">{children}</div>;
}

function Nav({ onNav }) {
  const links = [
    { id: 'home', label: 'Home' },
    { id: 'features', label: 'Features' },
    { id: 'pricing', label: 'Pricing' },
    { id: 'demo', label: 'Demo' },
    { id: 'contact', label: 'Contact' },
  ];
  return (
    <nav className="flex items-center justify-between mb-8">
      <div className="flex items-center gap-3">
        <div className="rounded-md px-3 py-2 bg-primary-600 text-white font-bold">{PRODUCT_NAME}</div>
        <div className="hidden md:block text-sm text-muted">{TAGLINE}</div>
      </div>
      <div className="hidden md:flex gap-4 items-center">
        {links.map(l => (
          <button key={l.id} onClick={() => onNav(l.id)} className="text-sm text-gray-700 hover:text-primary-600">{l.label}</button>
        ))}
        <a href="#demo" className="ml-4 px-4 py-2 bg-primary-600 text-white rounded">Try Demo</a>
      </div>
      <div className="md:hidden">
        <a href="#demo" className="px-3 py-2 bg-primary-600 text-white rounded text-sm">Try Demo</a>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section id="home" className="bg-white rounded-lg p-6 md:p-12 shadow">
      <div className="md:flex md:items-center md:justify-between gap-8">
        <div className="md:w-1/2">
          <h2 className="text-3xl md:text-4xl font-extrabold leading-tight text-gray-900">Run your gym, not the paperwork.</h2>
          <p className="mt-4 text-gray-700 text-lg">{TAGLINE} Fast setup, powerful controls — perfect for small gyms, studios, and fitness centers.</p>

          <div className="mt-6 flex gap-3">
            <a href="#pricing" className="px-5 py-3 bg-primary-600 text-white rounded-md font-semibold">View Pricing</a>
            <a href="#features" className="px-5 py-3 border rounded-md text-gray-700">See Features</a>
          </div>

          <ul className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-gray-600">
            <li>✅ Quick member check-in</li>
            <li>✅ Automated expiry alerts</li>
            <li>✅ Simple payment recording</li>
            <li>✅ Lightweight, works on any device</li>
          </ul>
        </div>
        <div className="md:w-1/2">
          <div className="">
            {/* <div className="text-sm text-gray-500 mb-2">Live preview</div> */}
            <div className="h-56 bg-white rounded-md border flex items-center justify-center text-gray-400"><img src={gymImage} alt="" className='rounded-xl' /></div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FeaturesSection() {
  return (
    <section id="features" className="mt-8">
      <h3 className="text-2xl font-bold">What it does</h3>
      <p className="text-gray-600 mt-2">Everything you need to run the day-to-day: members, payments, staff, and clear reports.</p>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        {FEATURES.map(f => (
          <article key={f.id} className="bg-white p-4 rounded shadow">
            <h4 className="font-semibold">{f.title}</h4>
            <p className="text-sm text-gray-600 mt-2">{f.desc}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    { id: 1, title: 'Sign up', desc: 'Create your account and add your gym details.' },
    { id: 2, title: 'Add staff & plans', desc: 'Create staff users and membership plans in minutes.' },
    { id: 3, title: 'Start welcoming members', desc: 'Register new members, record payments, run your business.' },
  ];
  return (
    <section id="demo" className="mt-8 bg-white p-6 rounded shadow">
      <h3 className="text-2xl font-bold">How it works</h3>
      <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
        {steps.map(s => (
          <div key={s.id} className="p-4 border rounded">
            <div className="text-xl font-bold text-primary-600">Step {s.id}</div>
            <div className="font-semibold mt-2">{s.title}</div>
            <div className="text-sm text-gray-600 mt-1">{s.desc}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function PricingSection() {
  return (
    <section id="pricing" className="mt-8">
      <h3 className="text-2xl font-bold">Simple plans — no surprises</h3>
      <p className="text-gray-600 mt-2">Choose what fits your gym. Start free and upgrade if you grow.</p>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        {PRICING.map(plan => (
          <div key={plan.id} className="bg-white p-6 rounded shadow">
            <div className="text-lg font-semibold">{plan.name}</div>
            <div className="text-3xl font-extrabold mt-3">{plan.price}</div>
            <ul className="mt-4 text-sm text-gray-600 space-y-1">
              {plan.bullets.map(b => <li key={b}>• {b}</li>)}
            </ul>
            <div className="mt-4">
              <a href="#contact" className="px-4 py-2 rounded border inline-block">Get started</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function TestimonialsSection() {
  return (
    <section id="testimonials" className="mt-8 bg-white p-6 rounded shadow">
      <h3 className="text-2xl font-bold">Trusted by gym owners</h3>
      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
        {TESTIMONIALS.map(t => (
          <blockquote key={t.id} className="p-4 border-l-4 border-primary-600 bg-surface-2 rounded">
            <p className="text-gray-700">“{t.quote}”</p>
            <div className="mt-3 text-sm font-semibold">{t.name}</div>
          </blockquote>
        ))}
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section id="contact" className="mt-8">
      <h3 className="text-2xl font-bold">Contact & demo</h3>
      <p className="text-gray-600 mt-2">Want a live demo or help with onboarding? Reach out — we’ll set you up.</p>

      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white p-6 rounded shadow">
          <h4 className="font-semibold">Book a demo</h4>
          <p className="text-sm text-gray-600 mt-2">Pick a time and we’ll walk you through the system.</p>
          <a href="mailto:sales@progym.example" className="mt-4 inline-block px-4 py-2 bg-primary-600 text-white rounded">Email sales@progym.example</a>
        </div>

        <div className="bg-white p-6 rounded shadow">
          <h4 className="font-semibold">Support</h4>
          <p className="text-sm text-gray-600 mt-2">Questions about migration, pricing, or setup?</p>
          <div className="mt-4 text-sm text-gray-700">Phone: +92-300-0000000</div>
          <div className="mt-1 text-sm text-gray-700">Hours: Mon–Fri, 09:00–17:00</div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="mt-12 text-sm text-gray-600">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <div>© {new Date().getFullYear()} {PRODUCT_NAME}. All rights reserved.</div>
        <div className="flex gap-4">
          <a href="#privacy" className="hover:text-primary-600">Privacy</a>
          <a href="#terms" className="hover:text-primary-600">Terms</a>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  function handleNav(id) {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <Container>
      <Nav onNav={handleNav} />
      <Hero />
      <FeaturesSection />
      <HowItWorks />
      <PricingSection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
    </Container>
  );
}



