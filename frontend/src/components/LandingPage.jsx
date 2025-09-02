import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';
import { 
  ArrowRight, 
  Star, 
  Check, 
  Shield, 
  Zap, 
  Users, 
  Award, 
  Sparkles,
  Mail,
  Phone,
  MapPin,
  Github,
  Twitter,
  Linkedin,
  Instagram
} from 'lucide-react';

const LandingPage = () => {
  const [hoveredFeature, setHoveredFeature] = useState(null);
  const [hoveredPricing, setHoveredPricing] = useState(null);

  const features = [
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Enterprise Security",
      description: "Bank-grade security with end-to-end encryption to protect your valuable data and maintain complete privacy.",
      image: "https://images.unsplash.com/photo-1485206542366-16d53f333d1c?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHwzfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzc3xlbnwwfHx8fDE3NTY4MDU1ODV8MA&ixlib=rb-4.1.0&q=85"
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Lightning Fast",
      description: "Optimized performance with blazing-fast loading times and seamless user experience across all devices.",
      image: "https://images.unsplash.com/photo-1665809544414-1426adb1318e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODB8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBjbGVhbnxlbnwwfHx8fDE3NTY4Mjc2MDJ8MA&ixlib=rb-4.1.0&q=85"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Team Collaboration",
      description: "Built for teams with real-time collaboration, advanced permissions, and seamless workflow integration.",
      image: "https://images.pexels.com/photos/33678872/pexels-photo-33678872.jpeg"
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Premium Quality",
      description: "Industry-leading standards with 99.9% uptime guarantee and world-class customer support.",
      image: "https://images.pexels.com/photos/33719837/pexels-photo-33719837.jpeg"
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "CEO, TechCorp",
      content: "This solution transformed our workflow completely. The premium quality and attention to detail is exceptional.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1522199899308-2eef382e2158?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHwyfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzc3xlbnwwfHx8fDE3NTY4MDU1ODV8MA&ixlib=rb-4.1.0&q=85"
    },
    {
      name: "Michael Chen",
      role: "Director, Innovation Labs",
      content: "Outstanding performance and reliability. The team collaboration features have revolutionized how we work.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1425421669292-0c3da3b8f529?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzc3xlbnwwfHx8fDE3NTY4MDU1ODV8MA&ixlib=rb-4.1.0&q=85"
    },
    {
      name: "Emily Rodriguez",
      role: "Product Manager, StartupXYZ",
      content: "The best investment we've made. Elegant design meets powerful functionality in perfect harmony.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1600679472071-80cf6b9cf53c?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHw0fHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzc3xlbnwwfHx8fDE3NTY4MDU1ODV8MA&ixlib=rb-4.1.0&q=85"
    }
  ];

  const pricingPlans = [
    {
      name: "Starter",
      price: "29",
      period: "month",
      description: "Perfect for individuals and small teams getting started",
      features: [
        "Up to 5 team members",
        "10GB storage",
        "Basic integrations",
        "Email support",
        "Mobile app access"
      ],
      popular: false
    },
    {
      name: "Professional",
      price: "79",
      period: "month",
      description: "Ideal for growing businesses and established teams",
      features: [
        "Up to 25 team members",
        "100GB storage",
        "Advanced integrations",
        "Priority support",
        "Custom workflows",
        "Advanced analytics"
      ],
      popular: true
    },
    {
      name: "Enterprise",
      price: "199",
      period: "month",
      description: "Comprehensive solution for large organizations",
      features: [
        "Unlimited team members",
        "1TB storage",
        "Custom integrations",
        "24/7 dedicated support",
        "White-label options",
        "Advanced security",
        "Custom training"
      ],
      popular: false
    }
  ];

  const faqItems = [
    {
      question: "What makes this solution different from competitors?",
      answer: "Our platform combines enterprise-grade security with exceptional user experience. We focus on premium quality, reliability, and innovative features that actually solve real business problems."
    },
    {
      question: "How quickly can I get started?",
      answer: "You can be up and running in under 5 minutes. Our streamlined onboarding process and intuitive interface make it easy to start seeing value immediately."
    },
    {
      question: "Is my data secure and private?",
      answer: "Absolutely. We use bank-grade encryption, comply with all major security standards, and never share your data with third parties. Your privacy and security are our top priorities."
    },
    {
      question: "What kind of support do you provide?",
      answer: "We offer comprehensive support including documentation, video tutorials, email support, and for Enterprise customers, dedicated account management and 24/7 priority support."
    },
    {
      question: "Can I upgrade or downgrade my plan anytime?",
      answer: "Yes, you can change your plan at any time. Upgrades take effect immediately, and downgrades will take effect at the next billing cycle."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#fffef2] via-[#f6f5e8] to-[#ebeade] text-[#333333]">
      {/* Navigation */}
      <nav className="navigation-header">
        <div className="container flex items-center justify-between">
          <div className="navigation-logo">
            <Sparkles className="w-8 h-8 inline-block mr-2" />
            Premium
          </div>
          <ul className="navigation-menu hidden md:flex">
            <li><a href="#features" className="navigation-link">Features</a></li>
            <li><a href="#testimonials" className="navigation-link">Testimonials</a></li>
            <li><a href="#pricing" className="navigation-link">Pricing</a></li>
            <li><a href="#faq" className="navigation-link">FAQ</a></li>
          </ul>
          <div className="navigation-utilities">
            <Button variant="outline" className="mr-3 bg-transparent border-[#333333] text-[#333333] hover:bg-[#333333] hover:text-[#fffef2]">
              Sign In
            </Button>
            <Button className="btn-primary">
              Get Started
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="section-padding relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#fffef2]/90 to-[#f6f5e8]/90"></div>
        <div className="container relative z-10">
          <div className="grid-two-column items-center gap-20">
            <div className="space-y-8">
              <Badge className="bg-[#333333]/10 text-[#333333] border-[#333333]/20 hover:bg-[#333333]/20">
                ✨ New features available now
              </Badge>
              <h1 className="hero-large leading-tight">
                Transform Your Business with
                <span className="block mt-2 bg-gradient-to-r from-[#333333] to-[#666666] bg-clip-text text-transparent">
                  Premium Solutions
                </span>
              </h1>
              <p className="body-large text-[#666666] max-w-lg">
                Experience the perfect blend of elegant design and powerful functionality. 
                Built for modern businesses that demand excellence in every detail.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button className="btn-primary group">
                  Start Free Trial
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button variant="outline" className="btn-secondary">
                  Watch Demo
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="glass-card p-8 backdrop-blur-sm bg-white/30 border border-white/40 shadow-xl">
                <img 
                  src="https://images.unsplash.com/photo-1534196012057-d9a0c7cfa5ae?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODB8MHwxfHNlYXJjaHwyfHxtb2Rlcm4lMjBjbGVhbnxlbnwwfHx8fDE3NTY4Mjc2MDJ8MA&ixlib=rb-4.1.0&q=85"
                  alt="Premium Business Solution"
                  className="w-full h-64 object-cover shadow-lg"
                />
              </div>
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-[#333333]/20 to-[#666666]/20 backdrop-blur-sm border border-white/40 flex items-center justify-center">
                <Award className="w-8 h-8 text-[#333333]" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="section-padding bg-[#f6f5e8]">
        <div className="container">
          <div className="text-center mb-20">
            <h2 className="hero-medium mb-6">Premium Features</h2>
            <p className="body-large text-[#666666] max-w-2xl mx-auto">
              Everything you need to elevate your business, crafted with attention to detail and built for scale.
            </p>
          </div>
          <div className="grid-product-showcase">
            {features.map((feature, index) => (
              <Card 
                key={index}
                className="product-card hover-lift group cursor-pointer border-0 bg-white/40 backdrop-blur-sm"
                onMouseEnter={() => setHoveredFeature(index)}
                onMouseLeave={() => setHoveredFeature(null)}
              >
                <CardHeader className="text-center pb-6">
                  <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-[#333333]/10 to-[#666666]/10 backdrop-blur-sm border border-white/40 flex items-center justify-center transition-all duration-300 group-hover:from-[#333333]/20 group-hover:to-[#666666]/20">
                    <div className="text-[#333333] transition-transform duration-300 group-hover:scale-110">
                      {feature.icon}
                    </div>
                  </div>
                  <CardTitle className="heading-3">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="body-regular text-center text-[#666666] mb-4">
                    {feature.description}
                  </CardDescription>
                  {hoveredFeature === index && (
                    <div className="mt-4 overflow-hidden transition-all duration-300">
                      <img 
                        src={feature.image}
                        alt={feature.title}
                        className="w-full h-32 object-cover transition-transform duration-300 hover:scale-105"
                      />
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="section-padding">
        <div className="container">
          <div className="text-center mb-20">
            <h2 className="hero-medium mb-6">What Our Clients Say</h2>
            <p className="body-large text-[#666666] max-w-2xl mx-auto">
              Trusted by industry leaders and growing businesses worldwide.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="product-card border-0 bg-white/40 backdrop-blur-sm">
                <CardContent className="p-8">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-[#333333] text-[#333333]" />
                    ))}
                  </div>
                  <blockquote className="body-regular text-[#666666] mb-6 italic">
                    "{testimonial.content}"
                  </blockquote>
                  <div className="flex items-center">
                    <img 
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="w-12 h-12 object-cover mr-4 border-2 border-white/60"
                    />
                    <div>
                      <div className="heading-3 text-sm">{testimonial.name}</div>
                      <div className="body-small text-[#666666]">{testimonial.role}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="section-padding bg-[#f6f5e8]">
        <div className="container">
          <div className="text-center mb-20">
            <h2 className="hero-medium mb-6">Simple, Transparent Pricing</h2>
            <p className="body-large text-[#666666] max-w-2xl mx-auto">
              Choose the perfect plan for your needs. All plans include our core features and premium support.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {pricingPlans.map((plan, index) => (
              <Card 
                key={index}
                className={`product-card border-0 relative transition-all duration-300 ${
                  plan.popular 
                    ? 'bg-gradient-to-br from-[#333333] to-[#666666] text-white transform -translate-y-2' 
                    : 'bg-white/40 backdrop-blur-sm hover:transform hover:-translate-y-1'
                }`}
                onMouseEnter={() => setHoveredPricing(index)}
                onMouseLeave={() => setHoveredPricing(null)}
              >
                {plan.popular && (
                  <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-white text-[#333333] border-0">
                    Most Popular
                  </Badge>
                )}
                <CardHeader className="text-center pb-6">
                  <CardTitle className={`heading-2 mb-2 ${plan.popular ? 'text-white' : 'text-[#333333]'}`}>
                    {plan.name}
                  </CardTitle>
                  <div className="mb-4">
                    <span className={`text-4xl font-bold ${plan.popular ? 'text-white' : 'text-[#333333]'}`}>
                      ${plan.price}
                    </span>
                    <span className={`body-small ${plan.popular ? 'text-white/80' : 'text-[#666666]'}`}>
                      /{plan.period}
                    </span>
                  </div>
                  <CardDescription className={`body-regular ${plan.popular ? 'text-white/90' : 'text-[#666666]'}`}>
                    {plan.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center">
                        <Check className={`w-5 h-5 mr-3 ${plan.popular ? 'text-white' : 'text-[#333333]'}`} />
                        <span className={`body-small ${plan.popular ? 'text-white/90' : 'text-[#666666]'}`}>
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <Button 
                    className={`w-full transition-all duration-300 ${
                      plan.popular 
                        ? 'bg-white text-[#333333] hover:bg-white/90' 
                        : 'btn-primary'
                    }`}
                  >
                    Get Started
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="section-padding">
        <div className="container">
          <div className="text-center mb-20">
            <h2 className="hero-medium mb-6">Frequently Asked Questions</h2>
            <p className="body-large text-[#666666] max-w-2xl mx-auto">
              Everything you need to know about our platform and services.
            </p>
          </div>
          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="space-y-4">
              {faqItems.map((item, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="border border-[#bcbbb4] bg-white/40 backdrop-blur-sm px-6">
                  <AccordionTrigger className="heading-3 text-left hover:text-[#666666] py-6">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="body-regular text-[#666666] pb-6">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#333333] text-white py-16">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div>
              <div className="flex items-center mb-6">
                <Sparkles className="w-8 h-8 mr-2" />
                <span className="text-xl font-semibold">Premium</span>
              </div>
              <p className="text-white/80 mb-6">
                Transforming businesses with premium solutions and exceptional experiences.
              </p>
              <div className="flex space-x-4">
                <Twitter className="w-5 h-5 text-white/60 hover:text-white cursor-pointer transition-colors" />
                <Linkedin className="w-5 h-5 text-white/60 hover:text-white cursor-pointer transition-colors" />
                <Github className="w-5 h-5 text-white/60 hover:text-white cursor-pointer transition-colors" />
                <Instagram className="w-5 h-5 text-white/60 hover:text-white cursor-pointer transition-colors" />
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-6">Product</h3>
              <ul className="space-y-3 text-white/80">
                <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Security</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Updates</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-6">Company</h3>
              <ul className="space-y-3 text-white/80">
                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Press</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-6">Contact</h3>
              <ul className="space-y-3 text-white/80">
                <li className="flex items-center">
                  <Mail className="w-4 h-4 mr-2" />
                  hello@premium.com
                </li>
                <li className="flex items-center">
                  <Phone className="w-4 h-4 mr-2" />
                  +1 (555) 123-4567
                </li>
                <li className="flex items-center">
                  <MapPin className="w-4 h-4 mr-2" />
                  San Francisco, CA
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/20 pt-8 text-center text-white/60">
            <p>&copy; 2024 Premium. All rights reserved. Built with excellence.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;