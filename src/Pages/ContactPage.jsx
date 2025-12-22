import { Mail, Phone, MapPin, Send, MessageSquare, Clock, Globe, Zap } from 'lucide-react';
import { useState } from 'react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    gymSize: '',
    message: ''
  });

  const handleSubmit = () => {
    console.log('Form submitted:', formData);
    // Handle form submission
    alert('Message sent! We will get back to you soon.');
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email Us",
      details: "support@gymmanagement.com",
      subtext: "We'll respond within 24 hours"
    },
    {
      icon: Phone,
      title: "Call Us",
      details: "+1 (555) 123-4567",
      subtext: "Mon-Fri, 9AM-6PM EST"
    },
    {
      icon: MapPin,
      title: "Visit Us",
      details: "123 Fitness Ave, San Francisco, CA 94102",
      subtext: "Schedule an office visit"
    },
    {
      icon: Clock,
      title: "Support Hours",
      details: "24/7 Support Available",
      subtext: "Round-the-clock assistance"
    }
  ];

  const departments = [
    {
      icon: MessageSquare,
      title: "General Inquiries",
      email: "info@gymmanagement.com"
    },
    {
      icon: Globe,
      title: "Sales & Demos",
      email: "sales@gymmanagement.com"
    },
    {
      icon: Zap,
      title: "Technical Support",
      email: "support@gymmanagement.com"
    }
  ];

  return (
    <div className="min-h-screen bg-deep-charcoal">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-deep-charcoal via-steel-gray to-deep-charcoal py-20">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-96 h-96 bg-power-red/10 rounded-full blur-3xl"></div>
        
        <div className="relative max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-steel-gray border border-power-red/30 mb-6">
            <MessageSquare className="w-4 h-4 text-power-red" />
            <span className="text-sm font-medium text-white">Get In Touch</span>
          </div>
          
          <h1 className="text-5xl sm:text-6xl font-bold text-white mb-6">
            Let's Start a
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-power-red to-electric-orange"> Conversation</span>
          </h1>
          
          <p className="text-xl text-soft-gray max-w-3xl mx-auto">
            Have questions? We're here to help. Reach out to our team and we'll get back to you as soon as possible.
          </p>
        </div>
      </div>

      {/* Contact Info Cards */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-20">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {contactInfo.map((info, index) => (
            <div
              key={index}
              className="p-6 bg-steel-gray/40 backdrop-blur-xl border border-white/10 rounded-2xl hover:border-power-red/50 transition-all hover:transform hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-power-red to-electric-orange flex items-center justify-center mb-4">
                <info.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{info.title}</h3>
              <p className="text-white/90 font-medium mb-1">{info.details}</p>
              <p className="text-soft-gray text-sm">{info.subtext}</p>
            </div>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12">
          
          {/* Contact Form */}
          <div className="bg-steel-gray/40 backdrop-blur-xl border border-white/10 rounded-3xl p-8">
            <h2 className="text-3xl font-bold text-white mb-2">Send us a message</h2>
            <p className="text-soft-gray mb-8">Fill out the form below and we'll get back to you shortly.</p>

            <div className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-white font-medium mb-2">Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-deep-charcoal border border-white/10 rounded-xl text-white placeholder-soft-gray focus:border-power-red focus:outline-none transition-all"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label className="block text-white font-medium mb-2">Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-deep-charcoal border border-white/10 rounded-xl text-white placeholder-soft-gray focus:border-power-red focus:outline-none transition-all"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-white font-medium mb-2">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-deep-charcoal border border-white/10 rounded-xl text-white placeholder-soft-gray focus:border-power-red focus:outline-none transition-all"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>

                <div>
                  <label className="block text-white font-medium mb-2">Company</label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-deep-charcoal border border-white/10 rounded-xl text-white placeholder-soft-gray focus:border-power-red focus:outline-none transition-all"
                    placeholder="Your Gym Name"
                  />
                </div>
              </div>

              <div>
                <label className="block text-white font-medium mb-2">Gym Size</label>
                <select
                  name="gymSize"
                  value={formData.gymSize}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-deep-charcoal border border-white/10 rounded-xl text-white focus:border-power-red focus:outline-none transition-all"
                >
                  <option value="">Select gym size</option>
                  <option value="small">Small (1-100 members)</option>
                  <option value="medium">Medium (101-500 members)</option>
                  <option value="large">Large (501+ members)</option>
                  <option value="chain">Multi-location chain</option>
                </select>
              </div>

              <div>
                <label className="block text-white font-medium mb-2">Message *</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="5"
                  className="w-full px-4 py-3 bg-deep-charcoal border border-white/10 rounded-xl text-white placeholder-soft-gray focus:border-power-red focus:outline-none transition-all resize-none"
                  placeholder="Tell us how we can help you..."
                ></textarea>
              </div>

              <button
                onClick={handleSubmit}
                className="w-full py-4 bg-gradient-to-r from-power-red to-electric-orange rounded-xl font-semibold text-white shadow-lg shadow-power-red/30 hover:shadow-xl hover:shadow-power-red/40 transition-all flex items-center justify-center gap-2 group"
              >
                Send Message
                <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-8">
            {/* Departments */}
            <div className="bg-steel-gray/40 backdrop-blur-xl border border-white/10 rounded-3xl p-8">
              <h3 className="text-2xl font-bold text-white mb-6">Contact by Department</h3>
              
              <div className="space-y-4">
                {departments.map((dept, index) => (
                  <div
                    key={index}
                    className="p-4 bg-deep-charcoal/50 rounded-xl border border-white/5 hover:border-power-red/30 transition-all"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-power-red/20 to-electric-orange/20 flex items-center justify-center">
                        <dept.icon className="w-5 h-5 text-power-red" />
                      </div>
                      <h4 className="text-white font-semibold">{dept.title}</h4>
                    </div>
                    <a href={`mailto:${dept.email}`} className="text-cyber-cyan hover:text-electric-orange transition-colors">
                      {dept.email}
                    </a>
                  </div>
                ))}
              </div>
            </div>

            {/* FAQ Link */}
            <div className="bg-gradient-to-br from-power-red to-electric-orange rounded-3xl p-8 text-center shadow-xl shadow-power-red/20">
              <MessageSquare className="w-12 h-12 text-white mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-white mb-3">Quick Answers</h3>
              <p className="text-white/90 mb-6">
                Check our FAQ section for instant answers to common questions.
              </p>
              <button className="px-6 py-3 bg-white text-power-red rounded-lg font-semibold hover:bg-light-smoke transition-all">
                View FAQ
              </button>
            </div>

            {/* Office Hours */}
            <div className="bg-steel-gray/40 backdrop-blur-xl border border-white/10 rounded-3xl p-8">
              <h3 className="text-2xl font-bold text-white mb-6">Office Hours</h3>
              
              <div className="space-y-3">
                <div className="flex justify-between text-white">
                  <span className="text-soft-gray">Monday - Friday</span>
                  <span className="font-semibold">9:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between text-white">
                  <span className="text-soft-gray">Saturday</span>
                  <span className="font-semibold">10:00 AM - 4:00 PM</span>
                </div>
                <div className="flex justify-between text-white">
                  <span className="text-soft-gray">Sunday</span>
                  <span className="font-semibold">Closed</span>
                </div>
                <div className="pt-4 border-t border-white/10">
                  <div className="flex items-center gap-2 text-cyber-cyan">
                    <Zap className="w-4 h-4" />
                    <span className="text-sm font-medium">24/7 Emergency Support Available</span>
                  </div>
                </div>
              </div>
            </div>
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