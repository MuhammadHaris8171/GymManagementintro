import { Target, Heart, Zap, Users, Award, TrendingUp, Globe, Shield } from 'lucide-react';

export default function AboutPage() {
  const values = [
    {
      icon: Heart,
      title: "Member-Centric",
      description: "Every feature we build puts gym members and their experience first. We believe happy members create thriving gyms."
    },
    {
      icon: Zap,
      title: "Innovation",
      description: "We constantly push boundaries, leveraging cutting-edge technology to solve real problems in the fitness industry."
    },
    {
      icon: Shield,
      title: "Reliability",
      description: "Your gym depends on us. We maintain 99.9% uptime with enterprise-grade security and infrastructure."
    },
    {
      icon: Users,
      title: "Partnership",
      description: "We're not just a software provider, we're your growth partner. Your success is our success."
    }
  ];

  const stats = [
    { value: "10K+", label: "Active Gyms" },
    { value: "50M+", label: "Members Managed" },
    { value: "150+", label: "Countries" },
    { value: "99.9%", label: "Uptime" }
  ];

  const team = [
    {
      name: "Sarah Chen",
      role: "CEO & Founder",
      bio: "Former gym owner with 15 years in fitness industry"
    },
    {
      name: "Marcus Rodriguez",
      role: "CTO",
      bio: "Tech veteran from Silicon Valley, fitness enthusiast"
    },
    {
      name: "Emma Thompson",
      role: "Head of Product",
      bio: "UX expert passionate about user experience"
    },
    {
      name: "David Kim",
      role: "Head of Customer Success",
      bio: "Dedicated to making our customers successful"
    }
  ];

  const milestones = [
    { year: "2018", event: "Company founded with a vision to revolutionize gym management" },
    { year: "2019", event: "Launched first product serving 100 gyms" },
    { year: "2021", event: "Reached 1,000 gyms and expanded internationally" },
    { year: "2023", event: "Celebrated 10,000 gyms and 50M members managed" },
    { year: "2025", event: "Leading gym management platform globally" }
  ];

  return (
    <div className="min-h-screen bg-deep-charcoal">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-deep-charcoal via-steel-gray to-deep-charcoal py-20">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyber-cyan/10 rounded-full blur-3xl"></div>
        
        <div className="relative max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-steel-gray border border-power-red/30 mb-6">
            <Target className="w-4 h-4 text-power-red" />
            <span className="text-sm font-medium text-white">Our Story</span>
          </div>
          
          <h1 className="text-5xl sm:text-6xl font-bold text-white mb-6">
            Empowering Gyms to
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-power-red to-electric-orange"> Reach New Heights</span>
          </h1>
          
          <p className="text-xl text-soft-gray max-w-3xl mx-auto leading-relaxed">
            We started with a simple idea: gym management shouldn't be complicated. Today, we're the trusted platform for over 10,000 fitness businesses worldwide.
          </p>
        </div>
      </div>

      {/* Stats Section */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-20">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center p-8 bg-steel-gray/40 backdrop-blur-xl border border-white/10 rounded-2xl hover:border-power-red/50 transition-all hover:transform hover:-translate-y-1"
            >
              <div className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-power-red to-electric-orange mb-2">
                {stat.value}
              </div>
              <div className="text-soft-gray font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Mission Section */}
      <div className="max-w-5xl mx-auto px-6 sm:px-8 lg:px-12 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-6">Our Mission</h2>
          <p className="text-xl text-soft-gray leading-relaxed">
            To democratize world-class gym management technology, making it accessible to fitness businesses of all sizes. We believe every gym deserves the tools to succeed, grow, and deliver exceptional member experiences.
          </p>
        </div>

        {/* Values Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {values.map((value, index) => (
            <div
              key={index}
              className="p-8 bg-steel-gray/40 backdrop-blur-xl border border-white/10 rounded-2xl hover:border-power-red/50 transition-all"
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-power-red to-electric-orange flex items-center justify-center mb-6">
                <value.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">{value.title}</h3>
              <p className="text-soft-gray leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Timeline Section */}
      <div className="max-w-5xl mx-auto px-6 sm:px-8 lg:px-12 py-20">
        <h2 className="text-4xl font-bold text-white text-center mb-16">Our Journey</h2>
        
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-power-red to-electric-orange"></div>
          
          <div className="space-y-12">
            {milestones.map((milestone, index) => (
              <div key={index} className="relative pl-20">
                <div className="absolute left-5 w-7 h-7 rounded-full bg-gradient-to-br from-power-red to-electric-orange border-4 border-deep-charcoal"></div>
                
                <div className="p-6 bg-steel-gray/40 backdrop-blur-xl border border-white/10 rounded-xl hover:border-power-red/50 transition-all">
                  <div className="text-power-red font-bold text-lg mb-2">{milestone.year}</div>
                  <p className="text-white">{milestone.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-20">
        <h2 className="text-4xl font-bold text-white text-center mb-4">Meet the Team</h2>
        <p className="text-soft-gray text-center mb-16 max-w-2xl mx-auto">
          A diverse group of fitness enthusiasts, tech innovators, and customer advocates working together to transform the gym industry.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <div
              key={index}
              className="text-center p-8 bg-steel-gray/40 backdrop-blur-xl border border-white/10 rounded-2xl hover:border-power-red/50 transition-all hover:transform hover:-translate-y-2"
            >
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-power-red to-electric-orange mx-auto mb-6"></div>
              <h3 className="text-xl font-bold text-white mb-2">{member.name}</h3>
              <div className="text-power-red font-medium mb-3">{member.role}</div>
              <p className="text-soft-gray text-sm">{member.bio}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="max-w-5xl mx-auto px-6 sm:px-8 lg:px-12 pb-20">
        <div className="bg-gradient-to-r from-power-red to-electric-orange rounded-3xl p-12 text-center shadow-2xl shadow-power-red/30">
          <Globe className="w-16 h-16 text-white mx-auto mb-6" />
          <h2 className="text-4xl font-bold text-white mb-4">Join Our Global Community</h2>
          <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
            Be part of the fitness revolution. Whether you're a small studio or a large chain, we're here to help you succeed.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-white text-power-red rounded-lg font-semibold hover:bg-light-smoke transition-all shadow-lg">
              Start Free Trial
            </button>
            <button className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg font-semibold hover:bg-white/10 transition-all">
              Schedule Demo
            </button>
          </div>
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