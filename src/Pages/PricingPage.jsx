import { Check, X, Zap, Crown, Rocket, ArrowRight } from 'lucide-react';

export default function PricingPage() {
  const plans = [
    {
      name: "Starter",
      icon: Zap,
      price: "49",
      description: "Perfect for small gyms getting started",
      popular: false,
      features: [
        { text: "Up to 100 members", included: true },
        { text: "Basic analytics", included: true },
        { text: "Mobile app access", included: true },
        { text: "Email support", included: true },
        { text: "Class scheduling", included: true },
        { text: "Advanced reports", included: false },
        { text: "Custom branding", included: false },
        { text: "Priority support", included: false },
        { text: "API access", included: false }
      ]
    },
    {
      name: "Professional",
      icon: Crown,
      price: "149",
      description: "Most popular for growing gyms",
      popular: true,
      features: [
        { text: "Up to 500 members", included: true },
        { text: "Advanced analytics", included: true },
        { text: "Mobile app access", included: true },
        { text: "Priority email support", included: true },
        { text: "Class scheduling", included: true },
        { text: "Advanced reports", included: true },
        { text: "Custom branding", included: true },
        { text: "Priority support", included: true },
        { text: "API access", included: false }
      ]
    },
    {
      name: "Enterprise",
      icon: Rocket,
      price: "399",
      description: "For large gyms and chains",
      popular: false,
      features: [
        { text: "Unlimited members", included: true },
        { text: "Enterprise analytics", included: true },
        { text: "White-label mobile apps", included: true },
        { text: "24/7 phone support", included: true },
        { text: "Advanced scheduling", included: true },
        { text: "Custom reports", included: true },
        { text: "Full custom branding", included: true },
        { text: "Dedicated support", included: true },
        { text: "Full API access", included: true }
      ]
    }
  ];

  const faqs = [
    {
      question: "Can I change plans anytime?",
      answer: "Yes! You can upgrade or downgrade your plan at any time. Changes take effect immediately."
    },
    {
      question: "Is there a setup fee?",
      answer: "No setup fees. We'll help you migrate your data and get started for free."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept all major credit cards, debit cards, and bank transfers for annual plans."
    },
    {
      question: "Do you offer discounts for annual billing?",
      answer: "Yes! Save 20% when you choose annual billing on any plan."
    }
  ];

  return (
    <div className="min-h-screen bg-deep-charcoal">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-deep-charcoal via-steel-gray to-deep-charcoal py-20">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="absolute top-0 left-0 w-96 h-96 bg-electric-orange/10 rounded-full blur-3xl"></div>
        
        <div className="relative max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-steel-gray border border-power-red/30 mb-6">
            <Crown className="w-4 h-4 text-power-red" />
            <span className="text-sm font-medium text-white">Simple Pricing</span>
          </div>
          
          <h1 className="text-5xl sm:text-6xl font-bold text-white mb-6">
            Plans That
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-power-red to-electric-orange"> Scale With You</span>
          </h1>
          
          <p className="text-xl text-soft-gray max-w-3xl mx-auto mb-8">
            Choose the perfect plan for your gym. No hidden fees, no surprises. Cancel anytime.
          </p>

          {/* Billing Toggle */}
          <div className="inline-flex items-center gap-4 p-2 bg-steel-gray/60 rounded-full">
            <button className="px-6 py-2 rounded-full bg-gradient-to-r from-power-red to-electric-orange text-white font-medium">
              Monthly
            </button>
            <button className="px-6 py-2 rounded-full text-soft-gray font-medium hover:text-white transition-colors">
              Annual (Save 20%)
            </button>
          </div>
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-20">
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative p-8 rounded-3xl border transition-all duration-300 hover:transform hover:-translate-y-2 ${
                plan.popular
                  ? 'bg-gradient-to-br from-steel-gray to-steel-gray/80 border-power-red shadow-2xl shadow-power-red/20 scale-105'
                  : 'bg-steel-gray/40 border-white/10 hover:border-power-red/30'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-power-red to-electric-orange rounded-full text-white text-sm font-semibold">
                  Most Popular
                </div>
              )}

              <div className="flex items-center gap-3 mb-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  plan.popular ? 'bg-gradient-to-br from-power-red to-electric-orange' : 'bg-steel-gray'
                }`}>
                  <plan.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white">{plan.name}</h3>
              </div>

              <p className="text-soft-gray mb-6">{plan.description}</p>

              <div className="mb-8">
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl font-bold text-white">${plan.price}</span>
                  <span className="text-soft-gray">/month</span>
                </div>
              </div>

              <button className={`w-full py-4 rounded-xl font-semibold mb-8 transition-all duration-300 ${
                plan.popular
                  ? 'bg-gradient-to-r from-power-red to-electric-orange text-white shadow-lg shadow-power-red/30 hover:shadow-xl'
                  : 'bg-steel-gray text-white hover:bg-steel-gray/80'
              }`}>
                Get Started
                <ArrowRight className="w-5 h-5 inline ml-2" />
              </button>

              <ul className="space-y-4">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    {feature.included ? (
                      <Check className="w-5 h-5 text-cyber-cyan flex-shrink-0 mt-0.5" />
                    ) : (
                      <X className="w-5 h-5 text-soft-gray/40 flex-shrink-0 mt-0.5" />
                    )}
                    <span className={feature.included ? 'text-white' : 'text-soft-gray/60'}>
                      {feature.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* FAQ Section */}
      <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 pb-20">
        <h2 className="text-4xl font-bold text-white text-center mb-12">
          Frequently Asked Questions
        </h2>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="p-6 bg-steel-gray/40 backdrop-blur-xl border border-white/10 rounded-2xl hover:border-power-red/30 transition-all"
            >
              <h3 className="text-xl font-bold text-white mb-3">{faq.question}</h3>
              <p className="text-soft-gray leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 pb-20">
        <div className="text-center p-12 bg-gradient-to-br from-steel-gray/60 to-steel-gray/40 backdrop-blur-xl border border-white/10 rounded-3xl">
          <h2 className="text-3xl font-bold text-white mb-4">Still have questions?</h2>
          <p className="text-soft-gray mb-6">Our team is here to help you choose the right plan</p>
          <button className="px-8 py-4 bg-gradient-to-r from-power-red to-electric-orange text-white rounded-lg font-semibold hover:shadow-xl transition-all">
            Contact Sales
          </button>
        </div>
      </div>

      <style jsx>{`
        .bg-grid-pattern {
          background-image: 
            linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
          background-size: 50px 50px;
        }
      `}</style>
    </div>
  );
}