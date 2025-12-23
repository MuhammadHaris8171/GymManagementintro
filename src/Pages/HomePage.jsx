import { ArrowRight, Zap, Users, BarChart3, Clock, CheckCircle2, Star, Play, Award, TrendingUp, Shield, Smartphone } from 'lucide-react';

export default function HomePage() {
  const features = [
    { icon: Users, label: "Member Management", value: "Smart" },
    { icon: BarChart3, label: "Analytics", value: "Real-time" },
    { icon: Clock, label: "24/7 Access", value: "Control" },
  ];

  const stats = [
    { value: "10K+", label: "Active Gyms" },
    { value: "50M+", label: "Members Managed" },
    { value: "99.9%", label: "Uptime" },
    { value: "4.9", label: "Rating" }
  ];

  const benefits = [
    {
      icon: Users,
      title: "Streamlined Operations",
      description: "Automate member check-ins, renewals, and payments. Save 20+ hours per week."
    },
    {
      icon: BarChart3,
      title: "Data-Driven Insights",
      description: "Make informed decisions with real-time analytics and predictive trends."
    },
    {
      icon: Smartphone,
      title: "Mobile-First Experience",
      description: "Manage your gym on the go with our powerful mobile apps for iOS and Android."
    },
    {
      icon: Shield,
      title: "Enterprise Security",
      description: "Bank-level encryption and compliance to keep your data safe and secure."
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Owner, FitLife Gym",
      rating: 5,
      text: "This platform transformed our gym operations. Member satisfaction is at an all-time high!"
    },
    {
      name: "Mike Rodriguez",
      role: "Manager, PowerHouse Fitness",
      rating: 5,
      text: "The analytics helped us grow revenue by 45% in just 6 months. Incredible ROI!"
    },
    {
      name: "Emily Chen",
      role: "Director, Zen Yoga Studio",
      rating: 5,
      text: "Easy to use, powerful features, and the support team is outstanding. Highly recommend!"
    }
  ];

  const integrations = [
    "Stripe", "PayPal", "Zoom", "Mailchimp", "Slack", "QuickBooks"
  ];

  return (
    <div className="min-h-screen bg-deep-charcoal">
      {/* Hero Section */}
      <div className="relative min-h-screen overflow-hidden">
        {/* Animated Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-power-red/10 via-deep-charcoal to-electric-orange/10"></div>
        
        {/* Decorative Elements */}
        <div className="absolute top-20 right-20 w-72 h-72 bg-power-red/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-cyber-cyan/10 rounded-full blur-3xl animate-pulse delay-700"></div>
        
        {/* Grid Pattern Overlay */}
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>

        <div className="relative max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 pt-20 pb-16 min-h-screen flex items-center">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center w-full">
            
            {/* Left Content */}
            <div className="space-y-8 animate-fade-in-up">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-steel-gray border border-power-red/30 backdrop-blur-sm">
                <Zap className="w-4 h-4 text-power-red" />
                <span className="text-sm font-medium text-white">Next-Gen Gym Management</span>
              </div>

              {/* Main Heading */}
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight">
                <span className="text-white">Transform Your</span>
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-power-red via-electric-orange to-power-red">
                  Gym Experience
                </span>
              </h1>

              {/* Subheading */}
              <p className="text-lg sm:text-xl text-soft-gray max-w-xl leading-relaxed">
                Powerful management system that streamlines operations, engages members, and grows your fitness business. All in one intelligent platform.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button className="group px-8 py-4 bg-gradient-to-r from-power-red to-electric-orange rounded-lg font-semibold text-white shadow-lg shadow-power-red/30 hover:shadow-xl hover:shadow-power-red/40 transition-all duration-300 flex items-center justify-center gap-2">
                  Launch Platform
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                
                <button className="group px-8 py-4 bg-steel-gray/50 backdrop-blur-sm border border-white/10 rounded-lg font-semibold text-white hover:bg-steel-gray hover:border-white/20 transition-all duration-300 flex items-center justify-center gap-2">
                  <Play className="w-5 h-5" />
                  Watch Demo
                </button>
              </div>

              {/* Stats */}
              {/* <div className="flex gap-8 pt-8 border-t border-white/10">
                <div>
                  <div className="text-3xl font-bold text-white">10K+</div>
                  <div className="text-sm text-soft-gray">Active Gyms</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-white">50M+</div>
                  <div className="text-sm text-soft-gray">Members Managed</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-white">99.9%</div>
                  <div className="text-sm text-soft-gray">Uptime</div>
                </div>
              </div> */}
            </div>

            {/* Right Visual Elements */}
            <div className="relative hidden lg:block animate-fade-in">
              <div className="relative space-y-6">
                {features.map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-4 p-6 bg-steel-gray/40 backdrop-blur-xl border border-white/10 rounded-2xl hover:border-power-red/50 transition-all duration-300 hover:transform hover:-translate-y-1 group"
                    style={{ animationDelay: `${index * 150}ms` }}
                  >
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-power-red to-electric-orange flex items-center justify-center group-hover:scale-110 transition-transform">
                      <feature.icon className="w-7 h-7 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="text-sm text-soft-gray">{feature.label}</div>
                      <div className="text-xl font-bold text-white">{feature.value}</div>
                    </div>
                    <div className="w-2 h-2 rounded-full bg-cyber-cyan animate-pulse"></div>
                  </div>
                ))}

                {/* Floating Card */}
                <div className="absolute -right-8 top-1/2 transform -translate-y-1/2 w-48 p-4 bg-gradient-to-br from-power-red to-electric-orange rounded-2xl shadow-2xl shadow-power-red/50 animate-float">
                  <div className="text-white text-sm font-medium mb-2">Monthly Growth</div>
                  <div className="text-white text-3xl font-bold">+127%</div>
                  <div className="mt-2 flex items-center gap-1 text-white/80 text-xs">
                    <BarChart3 className="w-3 h-3" />
                    <span>Trending Up</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="bg-steel-gray/60 backdrop-blur-xl border-y border-white/10 py-12">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-power-red to-electric-orange mb-2">
                  {stat.value}
                </div>
                <div className="text-soft-gray font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="py-20 bg-deep-charcoal">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-steel-gray border border-power-red/30 mb-6">
              <Award className="w-4 h-4 text-power-red" />
              <span className="text-sm font-medium text-white">Why Choose Us</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              Everything You Need to <span className="text-transparent bg-clip-text bg-gradient-to-r from-power-red to-electric-orange">Succeed</span>
            </h2>
            <p className="text-xl text-soft-gray max-w-2xl mx-auto">
              Built by gym owners, for gym owners. We understand your challenges.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="p-8 bg-steel-gray/40 backdrop-blur-xl border border-white/10 rounded-2xl hover:border-power-red/50 transition-all hover:transform hover:-translate-y-1"
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-power-red to-electric-orange flex items-center justify-center mb-6">
                  <benefit.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">{benefit.title}</h3>
                <p className="text-soft-gray leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="py-20 bg-gradient-to-br from-steel-gray/40 to-deep-charcoal">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              Loved by <span className="text-transparent bg-clip-text bg-gradient-to-r from-power-red to-electric-orange">10,000+ Gyms</span>
            </h2>
            <p className="text-xl text-soft-gray">See what gym owners are saying about us</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="p-8 bg-deep-charcoal/60 backdrop-blur-xl border border-white/10 rounded-2xl hover:border-power-red/30 transition-all"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-electric-orange text-electric-orange" />
                  ))}
                </div>
                <p className="text-white mb-6 leading-relaxed">"{testimonial.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-power-red to-electric-orange"></div>
                  <div>
                    <div className="text-white font-semibold">{testimonial.name}</div>
                    <div className="text-soft-gray text-sm">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Integrations Section */}
      <div className="py-20 bg-deep-charcoal">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Integrates With Your Favorite Tools</h2>
            <p className="text-soft-gray">Seamlessly connect with the tools you already use</p>
          </div>

          <div className="flex flex-wrap justify-center gap-6">
            {integrations.map((integration, index) => (
              <div
                key={index}
                className="px-8 py-4 bg-steel-gray/40 backdrop-blur-xl border border-white/10 rounded-xl hover:border-power-red/50 transition-all"
              >
                <span className="text-white font-semibold">{integration}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Final CTA Section */}
      <div className="py-20 bg-gradient-to-br from-deep-charcoal via-steel-gray to-deep-charcoal">
        <div className="max-w-5xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
          <div className="bg-gradient-to-r from-power-red to-electric-orange rounded-3xl p-12 shadow-2xl shadow-power-red/30">
            <TrendingUp className="w-16 h-16 text-white mx-auto mb-6" />
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              Ready to Transform Your Gym?
            </h2>
            <p className="text-white/90 text-xl mb-8 max-w-2xl mx-auto">
              Join thousands of gyms already growing with our platform. Start your free 14-day trial today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-4 bg-white text-power-red rounded-lg font-semibold hover:bg-light-smoke transition-all duration-300 shadow-lg flex items-center justify-center gap-2">
                Start Free Trial
                <ArrowRight className="w-5 h-5" />
              </button>
              <button className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg font-semibold hover:bg-white/10 transition-all">
                Schedule Demo
              </button>
            </div>
            <p className="text-white/70 text-sm mt-6">No credit card required • Cancel anytime • 14-day free trial</p>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(-50%) translateX(0);
          }
          50% {
            transform: translateY(-50%) translateX(10px);
          }
        }

        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out;
        }

        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }

        .animate-float {
          animation: float 3s ease-in-out infinite;
        }

        .delay-700 {
          animation-delay: 700ms;
        }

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