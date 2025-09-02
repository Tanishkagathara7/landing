import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';
import { 
  ArrowRight, 
  Code, 
  Zap, 
  Users, 
  Award, 
  Sparkles,
  Github,
  ExternalLink,
  Play,
  CheckCircle,
  Lightbulb,
  Cpu,
  Database,
  Globe,
  Terminal,
  Rocket,
  Target,
  Clock,
  Star,
  ChevronDown,
  Code2,
  Palette,
  Shield,
  TrendingUp,
  MousePointer
} from 'lucide-react';

const HackathonShowcase = () => {
  const [currentFeature, setCurrentFeature] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setIsVisible(true);
    
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const techStack = [
    { name: 'React + Vite', icon: <Code className="w-5 h-5" />, color: 'from-cyan-400 to-blue-500', glow: 'shadow-cyan-500/50' },
    { name: 'FastAPI', icon: <Zap className="w-5 h-5" />, color: 'from-emerald-400 to-green-500', glow: 'shadow-emerald-500/50' },
    { name: 'MongoDB', icon: <Database className="w-5 h-5" />, color: 'from-green-400 to-emerald-500', glow: 'shadow-green-500/50' },
    { name: 'Modern UI/UX', icon: <Palette className="w-5 h-5" />, color: 'from-purple-400 to-pink-500', glow: 'shadow-purple-500/50' }
  ];

  const features = [
    {
      icon: <Lightbulb className="w-7 h-7" />,
      title: "Innovative Architecture",
      description: "Revolutionary approach to solving complex problems with cutting-edge technology and modern development patterns.",
      image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6",
      gradient: "from-amber-400 to-orange-500"
    },
    {
      icon: <TrendingUp className="w-7 h-7" />,
      title: "Performance Optimized",
      description: "Lightning-fast response times with optimized architecture delivering seamless user experience across all platforms.",
      image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4",
      gradient: "from-green-400 to-emerald-500"
    },
    {
      icon: <Globe className="w-7 h-7" />,
      title: "Scalable Foundation",
      description: "Built with modern microservices architecture ensuring scalability, maintainability, and future-proof development.",
      image: "https://images.unsplash.com/photo-1607706189992-eae578626c86",
      gradient: "from-blue-400 to-indigo-500"
    },
    {
      icon: <MousePointer className="w-7 h-7" />,
      title: "Premium Experience",
      description: "Intuitive interface design with accessibility in mind, ensuring exceptional user experience for all users.",
      image: "https://images.unsplash.com/photo-1607799279861-4dd421887fb3",
      gradient: "from-purple-400 to-pink-500"
    }
  ];

  const developmentProcess = [
    {
      phase: "Problem Analysis & Strategy",
      time: "30 mins",
      description: "Deep dive into problem statement, competitive analysis, and strategic solution planning.",
      status: "completed",
      icon: <Target className="w-5 h-5" />
    },
    {
      phase: "System Architecture Design",
      time: "45 mins", 
      description: "Architecting scalable solution with optimal tech stack selection and database design.",
      status: "completed",
      icon: <Code2 className="w-5 h-5" />
    },
    {
      phase: "Frontend Development",
      time: "3 hours",
      description: "Building responsive, interactive UI with modern React patterns and premium design.",
      status: "completed",
      icon: <Palette className="w-5 h-5" />
    },
    {
      phase: "Backend Implementation",
      time: "2.5 hours",
      description: "Developing robust APIs, database integration, and comprehensive business logic.",
      status: "completed",
      icon: <Database className="w-5 h-5" />
    },
    {
      phase: "Testing & Optimization",
      time: "1 hour",
      description: "Performance optimization, security testing, and production deployment.",
      status: "in-progress",
      icon: <Shield className="w-5 h-5" />
    }
  ];

  const achievements = [
    { metric: "7", label: "Hours", icon: <Clock className="w-6 h-6" />, color: "from-blue-400 to-cyan-400" },
    { metric: "100%", label: "Functional", icon: <CheckCircle className="w-6 h-6" />, color: "from-green-400 to-emerald-400" },
    { metric: "98%", label: "Performance", icon: <TrendingUp className="w-6 h-6" />, color: "from-purple-400 to-pink-400" },
    { metric: "Solo", label: "Developer", icon: <Users className="w-6 h-6" />, color: "from-amber-400 to-orange-400" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 text-white overflow-hidden">
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-1/2 -left-40 w-80 h-80 bg-cyan-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute -bottom-40 right-1/3 w-80 h-80 bg-pink-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '4s' }}></div>
      </div>

      {/* Mouse follower gradient */}
      <div 
        className="fixed w-96 h-96 pointer-events-none z-0 transition-all duration-300 ease-out"
        style={{
          left: mousePosition.x - 192,
          top: mousePosition.y - 192,
          background: 'radial-gradient(circle, rgba(168, 85, 247, 0.15) 0%, rgba(168, 85, 247, 0.05) 50%, transparent 100%)'
        }}
      />

      {/* Navigation */}
      <nav className="sticky top-0 z-50 backdrop-blur-xl bg-black/30 border-b border-white/10">
        <div className="container mx-auto px-8 py-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <Rocket className="w-8 h-8 text-transparent bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text" />
                <div className="absolute inset-0 w-8 h-8 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full blur-lg opacity-30"></div>
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">InnovateSolve</span>
              <Badge className="premium-badge">
                <Sparkles className="w-3 h-3 mr-1" />
                Code-A-Thon 2025
              </Badge>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#demo" className="nav-link">Demo</a>
              <a href="#features" className="nav-link">Features</a>
              <a href="#process" className="nav-link">Process</a>
              <Button className="premium-button">
                <ExternalLink className="w-4 h-4 mr-2" />
                Live Demo
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="container mx-auto px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className={`space-y-10 ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`}>
              <div className="space-y-6">
                <Badge className="showcase-badge group">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse mr-2"></div>
                  Live Project Showcase
                  <ChevronDown className="w-4 h-4 ml-2 group-hover:translate-y-1 transition-transform" />
                </Badge>
                
                <div className="space-y-4">
                  <h1 className="hero-title">
                    Smart Solutions for
                    <span className="hero-gradient-text">
                      Real Problems
                    </span>
                  </h1>
                  <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full"></div>
                </div>
                
                <p className="hero-description">
                  Built in 7 hours for Code-A-Thon 2025. A comprehensive solution addressing modern challenges 
                  with innovative technology, seamless user experience, and scalable architecture.
                </p>
              </div>
              
              <div className="flex flex-wrap gap-4">
                {techStack.map((tech, index) => (
                  <div key={index} className="tech-stack-item group">
                    <div className={`p-2 rounded-xl bg-gradient-to-r ${tech.color} ${tech.glow} shadow-lg group-hover:shadow-xl transition-all duration-300`}>
                      {tech.icon}
                    </div>
                    <span className="text-sm font-medium">{tech.name}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="premium-button-primary group">
                  <Play className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                  View Live Demo
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button size="lg" className="premium-button-secondary group">
                  <Github className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform" />
                  Source Code
                </Button>
              </div>
            </div>

            <div className="relative">
              <div className="premium-showcase-card">
                <div className="relative overflow-hidden rounded-2xl mb-6">
                  <img 
                    src="https://images.unsplash.com/photo-1518770660439-4636190af475"
                    alt="Project Innovation"
                    className="w-full h-72 object-cover transform group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                </div>
                
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <span className="text-white/60 font-medium">Project Status</span>
                    <Badge className="status-deployed">
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse mr-2"></div>
                      Deployed
                    </Badge>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    {achievements.map((achievement, index) => (
                      <div key={index} className="achievement-card group">
                        <div className={`flex items-center justify-center mb-3 text-white bg-gradient-to-r ${achievement.color} rounded-xl p-3 group-hover:scale-110 transition-transform duration-300`}>
                          {achievement.icon}
                        </div>
                        <div className="text-3xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">{achievement.metric}</div>
                        <div className="text-sm text-white/60 font-medium">{achievement.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              
              {/* Floating elements */}
              <div className="absolute -top-6 -right-6 w-24 h-24 premium-float-card">
                <Award className="w-8 h-8 text-white" />
              </div>
              <div className="absolute -bottom-6 -left-6 w-20 h-20 premium-float-card" style={{ animationDelay: '2s' }}>
                <Star className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 relative">
        <div className="container mx-auto px-8">
          <div className="text-center mb-20">
            <Badge className="section-badge mb-6">
              <Sparkles className="w-4 h-4 mr-2" />
              Core Innovation
            </Badge>
            <h2 className="section-title">Premium Features & Technology</h2>
            <p className="section-description">
              Cutting-edge solutions built with modern technology stack, focusing on performance, 
              scalability, and exceptional user experience.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card 
                key={index}
                className="feature-card group"
                onMouseEnter={() => setCurrentFeature(index)}
              >
                <CardHeader className="text-center pb-6">
                  <div className={`feature-icon-container bg-gradient-to-r ${feature.gradient}`}>
                    <div className="text-white transition-transform duration-300 group-hover:scale-110">
                      {feature.icon}
                    </div>
                  </div>
                  <CardTitle className="text-white text-lg font-semibold">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-white/70 text-center mb-4 leading-relaxed">
                    {feature.description}
                  </CardDescription>
                  {currentFeature === index && (
                    <div className="mt-6 overflow-hidden rounded-xl animate-slideDown">
                      <img 
                        src={feature.image}
                        alt={feature.title}
                        className="w-full h-32 object-cover transform hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Development Process */}
      <section id="process" className="py-24 bg-black/20">
        <div className="container mx-auto px-8">
          <div className="text-center mb-20">
            <Badge className="section-badge mb-6">
              <Code2 className="w-4 h-4 mr-2" />
              Development Journey
            </Badge>
            <h2 className="section-title">From Concept to Deployment</h2>
            <p className="section-description">
              Efficient development process showcasing agile methodology and rapid prototyping 
              skills within hackathon time constraints.
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className="space-y-6">
              {developmentProcess.map((phase, index) => (
                <div key={index} className="process-step group">
                  <div className={`process-indicator ${
                    phase.status === 'completed' 
                      ? 'process-completed' 
                      : phase.status === 'in-progress'
                      ? 'process-in-progress'
                      : 'process-pending'
                  }`}>
                    {phase.status === 'completed' ? (
                      <CheckCircle className="w-6 h-6" />
                    ) : (
                      phase.icon
                    )}
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-xl font-semibold text-white group-hover:text-purple-300 transition-colors">
                        {phase.phase}
                      </h3>
                      <Badge className="time-badge">
                        <Clock className="w-3 h-3 mr-1" />
                        {phase.time}
                      </Badge>
                    </div>
                    <p className="text-white/70 leading-relaxed">{phase.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Demo Section */}
      <section id="demo" className="py-24">
        <div className="container mx-auto px-8">
          <div className="text-center mb-20">
            <Badge className="section-badge mb-6">
              <Play className="w-4 h-4 mr-2" />
              Live Demonstration
            </Badge>
            <h2 className="section-title">Interactive Project Demo</h2>
            <p className="section-description">
              Experience the full functionality of our solution. Interactive demo showcasing 
              all features and capabilities built during the hackathon.
            </p>
          </div>
          
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <div className="demo-card group">
                  <div className="relative overflow-hidden rounded-2xl mb-6">
                    <img 
                      src="https://images.pexels.com/photos/577585/pexels-photo-577585.jpeg"
                      alt="Demo Screenshot"
                      className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="flex items-center justify-between">
                        <span className="text-white font-semibold text-lg">Frontend Demo</span>
                        <Badge className="live-badge">
                          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse mr-2"></div>
                          Live
                        </Badge>
                      </div>
                    </div>
                  </div>
                  
                  <p className="text-white/70 mb-6 leading-relaxed">
                    Interactive frontend showcasing responsive design, smooth animations, 
                    and intuitive user interface with premium aesthetics.
                  </p>
                  <Button className="demo-button w-full group">
                    <ExternalLink className="w-4 h-4 mr-2 group-hover:rotate-12 transition-transform" />
                    Open Frontend Demo
                  </Button>
                </div>
              </div>
              
              <div className="space-y-8">
                <div className="api-demo-card">
                  <div className="flex items-center space-x-3 mb-6">
                    <div className="p-3 bg-gradient-to-r from-green-400 to-emerald-400 rounded-xl">
                      <Terminal className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold text-lg">API Endpoints</h3>
                      <p className="text-white/60 text-sm">Backend functionality showcase</p>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="api-endpoint">
                      <span className="api-method api-get">GET</span>
                      <span className="api-path">/api/data</span>
                      <Badge className="api-status api-success">200 OK</Badge>
                    </div>
                    <div className="api-endpoint">
                      <span className="api-method api-post">POST</span>
                      <span className="api-path">/api/process</span>
                      <Badge className="api-status api-created">201 Created</Badge>
                    </div>
                    <div className="api-endpoint">
                      <span className="api-method api-put">PUT</span>
                      <span className="api-path">/api/update</span>
                      <Badge className="api-status api-success">200 OK</Badge>
                    </div>
                  </div>
                  
                  <Button className="api-test-button w-full mt-6 group">
                    <Database className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
                    Test API Endpoints
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hackathon Info */}
      <section className="py-24 bg-black/20">
        <div className="container mx-auto px-8">
          <div className="max-w-5xl mx-auto">
            <div className="hackathon-showcase-card">
              <div className="flex items-center justify-center mb-10">
                <div className="hackathon-icon">
                  <Target className="w-12 h-12 text-white" />
                </div>
                <div className="ml-6">
                  <h2 className="text-4xl font-bold text-white mb-2">Code-A-Thon 2025</h2>
                  <p className="text-white/60 text-lg">Best Website Category - Solo Developer Challenge</p>
                </div>
              </div>
              
              <div className="grid md:grid-cols-3 gap-8 mb-12">
                <div className="stat-card">
                  <div className="stat-number bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">7</div>
                  <div className="stat-label">Hours Development</div>
                </div>
                <div className="stat-card">
                  <div className="stat-number bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">1</div>
                  <div className="stat-label">Solo Developer</div>
                </div>
                <div className="stat-card">
                  <div className="stat-number bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">100%</div>
                  <div className="stat-label">Functional Features</div>
                </div>
              </div>
              
              <p className="text-lg text-white/80 mb-10 leading-relaxed text-center max-w-3xl mx-auto">
                This project demonstrates rapid development capabilities, innovative problem-solving, 
                and full-stack expertise within strict time constraints. Built with modern technologies 
                and best practices for scalable, maintainable code architecture.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <Button size="lg" className="vote-button group">
                  <Star className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform" />
                  Vote for Project
                </Button>
                <Button size="lg" className="github-button group">
                  <Github className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                  View on GitHub
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 bg-black/40 border-t border-white/10">
        <div className="container mx-auto px-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center space-x-3 mb-6 md:mb-0">
              <div className="relative">
                <Rocket className="w-8 h-8 text-transparent bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text" />
                <div className="absolute inset-0 w-8 h-8 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full blur-lg opacity-30"></div>
              </div>
              <span className="text-xl font-semibold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">InnovateSolve</span>
            </div>
            <div className="flex items-center space-x-6">
              <a href="#" className="footer-link">
                <Github className="w-6 h-6" />
              </a>
              <a href="#" className="footer-link">
                <ExternalLink className="w-6 h-6" />
              </a>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-white/10 text-center">
            <p className="text-white/50 text-sm">
              &copy; 2025 Code-A-Thon Project. Built with passion and innovation in 7 hours.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HackathonShowcase;