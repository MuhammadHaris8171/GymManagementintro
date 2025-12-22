import { Users, BarChart3, Calendar, CreditCard, Dumbbell, Shield, Smartphone, Zap, CheckCircle2, TrendingUp, Bell, Lock } from 'lucide-react';

export default function FeaturesPage() {
  const mainFeatures = [
    {
      icon: Users,
      title: "Smart Member Management",
      description: "Complete member profiles, attendance tracking, and automated check-ins. Manage thousands of members with ease.",
      highlights: ["Digital check-ins", "Member profiles", "Attendance history", "Automated renewals"]
    },
    {
      icon: BarChart3,
      title: "Advanced Analytics",
      description: "Real-time insights into your gym's performance. Track revenue, member engagement, and growth metrics.",
      highlights: ["Revenue tracking", "Member insights", "Custom reports", "Predictive analytics"]
    },
    {
      icon: Calendar,
      title: "Class & Schedule Management",
      description: "Seamless class booking, trainer schedules, and capacity management. Keep your members engaged.",
      highlights: ["Online booking", "Waitlist management", "Trainer assignments", "Automated reminders"]
    },
    {
      icon: CreditCard,
      title: "Payment Processing",
      description: "Integrated payment solutions with automated billing, invoicing, and subscription management.",
      highlights: ["Auto billing", "Multiple payment methods", "Invoice generation", "Payment tracking"]
    },
    {
      icon: Smartphone,
      title: "Mobile App Access",
      description: "Native mobile apps for members and staff. Manage your gym from anywhere, anytime.",
      highlights: ["iOS & Android", "Push notifications", "Real-time updates", "Offline mode"]
    },
    {
      icon: Shield,
      title: "Enterprise Security",
      description: "Bank-level encryption, secure data storage, and compliance with industry standards.",
      highlights: ["256-bit encryption", "GDPR compliant", "Regular backups", "Role-based access"]
    }
  ];

  const additionalFeatures = [
    { icon: Dumbbell, text: "Equipment tracking" },
    { icon: TrendingUp, text: "Growth forecasting" },
    { icon: Bell, text: "Smart notifications" },
    { icon: Lock, text: "Access control" },
    { icon: Zap, text: "Quick onboarding" },
    { icon: CheckCircle2, text: "Task automation" }
  ];

  return (
    <div className="min-h-screen bg-deep-charcoal">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-deep-charcoal via-steel-gray to-deep-charcoal py-20">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-power-red/10 rounded-full blur-3xl"></div>
        
        <div className="relative max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-steel-gray border border-power-red/30 mb-6">
            <Zap className="w-4 h-4 text-power-red" />
            <span className="text-sm font-medium text-white">Powerful Features</span>
          </div>
          
          <h1 className="text-5xl sm:text-6xl font-bold text-white mb-6">
            Everything You Need to
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-power-red to-electric-orange"> Succeed</span>
          </h1>
          
          <p className="text-xl text-soft-gray max-w-3xl mx-auto">
            Comprehensive tools designed to streamline operations, engage members, and grow your fitness business exponentially.
          </p>
        </div>
      </div>

      {/* Main Features Grid */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {mainFeatures.map((feature, index) => (
            <div
              key={index}
              className="group p-8 bg-steel-gray/40 backdrop-blur-xl border border-white/10 rounded-2xl hover:border-power-red/50 transition-all duration-300 hover:transform hover:-translate-y-2"
            >
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-power-red to-electric-orange flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <feature.icon className="w-8 h-8 text-white" />
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-4">{feature.title}</h3>
              <p className="text-soft-gray mb-6 leading-relaxed">{feature.description}</p>
              
              <ul className="space-y-3">
                {feature.highlights.map((highlight, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-sm text-white/80">
                    <CheckCircle2 className="w-4 h-4 text-cyber-cyan flex-shrink-0" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Additional Features */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 pb-20">
        <div className="bg-gradient-to-br from-steel-gray/60 to-steel-gray/40 backdrop-blur-xl border border-white/10 rounded-3xl p-12">
          <h2 className="text-3xl font-bold text-white text-center mb-12">And Much More...</h2>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {additionalFeatures.map((feature, index) => (
              <div
                key={index}
                className="flex items-center gap-4 p-4 bg-deep-charcoal/50 rounded-xl border border-white/5 hover:border-power-red/30 transition-all"
              >
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-power-red/20 to-electric-orange/20 flex items-center justify-center">
                  <feature.icon className="w-5 h-5 text-power-red" />
                </div>
                <span className="text-white font-medium">{feature.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 pb-20 text-center">
        <div className="bg-gradient-to-r from-power-red to-electric-orange rounded-3xl p-12 shadow-2xl shadow-power-red/30">
          <h2 className="text-4xl font-bold text-white mb-4">Ready to Transform Your Gym?</h2>
          <p className="text-white/90 text-lg mb-8">Join thousands of gyms already growing with our platform</p>
          <button className="px-8 py-4 bg-white text-power-red rounded-lg font-semibold hover:bg-light-smoke transition-all duration-300 shadow-lg">
            Start Free Trial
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