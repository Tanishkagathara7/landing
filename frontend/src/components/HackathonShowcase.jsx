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
  Star
} from 'lucide-react';

const HackathonShowcase = () => {
  const [currentFeature, setCurrentFeature] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const techStack = [
    { name: 'React + Vite', icon: <Code className="w-6 h-6" />, color: 'bg-blue-500' },
    { name: 'FastAPI', icon: <Zap className="w-6 h-6" />, color: 'bg-green-500' },
    { name: 'MongoDB', icon: <Database className="w-6 h-6" />, color: 'bg-emerald-500' },
    { name: 'AI/ML Integration', icon: <Cpu className="w-6 h-6" />, color: 'bg-purple-500' }
  ];

  const features = [
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: "Innovative Solution",
      description: "Revolutionary approach to solving complex real-world problems with cutting-edge technology and user-centric design.",
      image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6"
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "High Performance",
      description: "Optimized architecture delivering lightning-fast response times and seamless user experience across all devices.",
      image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4"
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Scalable Architecture",
      description: "Built with modern microservices architecture ensuring scalability, maintainability, and future-proof development.",
      image: "https://images.unsplash.com/photo-1607706189992-eae578626c86"
    },
    {
      icon: <CheckCircle className="w-8 h-8" />,
      title: "User-Focused Design",
      description: "Intuitive interface design with accessibility in mind, ensuring exceptional user experience for all users.",
      image: "https://images.unsplash.com/photo-1607799279861-4dd421887fb3"
    }
  ];

  const developmentProcess = [
    {
      phase: "Problem Analysis",
      time: "30 minutes",
      description: "Deep dive into the problem statement, identifying key challenges and user pain points.",
      status: "completed"
    },
    {
      phase: "Solution Design",
      time: "45 minutes", 
      description: "Architecting the solution with optimal tech stack selection and system design.",
      status: "completed"
    },
    {
      phase: "Frontend Development",
      time: "3 hours",
      description: "Building responsive, interactive UI with modern React patterns and best practices.",
      status: "completed"
    },
    {
      phase: "Backend Implementation",
      time: "2.5 hours",
      description: "Developing robust APIs, database integration, and business logic implementation.",
      status: "completed"
    },
    {
      phase: "Testing & Deployment",
      time: "1 hour",
      description: "Comprehensive testing, optimization, and live deployment with monitoring setup.",
      status: "in-progress"
    }
  ];

  const achievements = [
    { metric: "7 Hours", label: "Development Time", icon: <Clock className="w-5 h-5" /> },
    { metric: "100%", label: "Functional Features", icon: <CheckCircle className="w-5 h-5" /> },
    { metric: "98%", label: "Performance Score", icon: <Zap className="w-5 h-5" /> },
    { metric: "Solo", label: "Team Size", icon: <Users className="w-5 h-5" /> }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 backdrop-blur-md bg-black/20 border-b border-white/10">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Rocket className="w-8 h-8 text-purple-400" />
              <span className="text-xl font-bold">InnovateSolve</span>
              <Badge className="bg-purple-500/20 text-purple-300 border-purple-500/30">
                Code-A-Thon 2024
              </Badge>
            </div>
            <div className="flex items-center space-x-6">
              <a href="#demo" className="text-white/80 hover:text-white transition-colors">Demo</a>
              <a href="#features" className="text-white/80 hover:text-white transition-colors">Features</a>
              <a href="#process" className="text-white/80 hover:text-white transition-colors">Process</a>
              <Button className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 border-0">
                <ExternalLink className="w-4 h-4 mr-2" />
                Live Demo
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-pink-500/10"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className={`space-y-8 ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`}>
              <div className="space-y-4">
                <Badge className="bg-green-500/20 text-green-300 border-green-500/30 mb-4">
                  ✨ Live Project Showcase
                </Badge>
                <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                  Smart Solutions for
                  <span className="block bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                    Real Problems
                  </span>
                </h1>
                <p className="text-xl text-white/80 leading-relaxed">
                  Built in 7 hours for Code-A-Thon 2024. A comprehensive solution addressing modern challenges 
                  with innovative technology, seamless user experience, and scalable architecture.
                </p>
              </div>
              
              <div className="flex flex-wrap gap-3">
                {techStack.map((tech, index) => (
                  <div key={index} className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
                    <div className={`p-1 rounded-full ${tech.color}`}>
                      {tech.icon}
                    </div>
                    <span className="text-sm font-medium">{tech.name}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 border-0 group">
                  <Play className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                  View Live Demo
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10">
                  <Github className="w-5 h-5 mr-2" />
                  Source Code
                </Button>
              </div>
            </div>

            <div className="relative">
              <div className="glass-card p-8 backdrop-blur-xl bg-white/5 border border-white/20 shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1518770660439-4636190af475"
                  alt="Project Innovation"
                  className="w-full h-64 object-cover mb-6 shadow-lg"
                />
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-white/60">Project Status</span>
                    <Badge className="bg-green-500/20 text-green-300 border-green-500/30">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Deployed
                    </Badge>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    {achievements.map((achievement, index) => (
                      <div key={index} className="text-center p-3 bg-white/5 backdrop-blur-sm border border-white/10">
                        <div className="flex items-center justify-center mb-2 text-purple-400">
                          {achievement.icon}
                        </div>
                        <div className="text-2xl font-bold">{achievement.metric}</div>
                        <div className="text-xs text-white/60">{achievement.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-purple-500/30 to-pink-500/30 backdrop-blur-sm border border-white/20 flex items-center justify-center">
                <Award className="w-8 h-8 text-white" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-black/20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">Core Features & Innovation</h2>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              Cutting-edge solutions built with modern technology stack, focusing on performance, 
              scalability, and exceptional user experience.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card 
                key={index}
                className="bg-white/5 backdrop-blur-sm border-white/20 hover:bg-white/10 transition-all duration-300 hover:transform hover:-translate-y-2 group cursor-pointer"
                onMouseEnter={() => setCurrentFeature(index)}
              >
                <CardHeader className="text-center pb-6">
                  <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur-sm border border-white/20 flex items-center justify-center transition-all duration-300 group-hover:from-purple-500/30 group-hover:to-pink-500/30">
                    <div className="text-purple-400 transition-transform duration-300 group-hover:scale-110">
                      {feature.icon}
                    </div>
                  </div>
                  <CardTitle className="text-white text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-white/70 text-center mb-4">
                    {feature.description}
                  </CardDescription>
                  {currentFeature === index && (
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

      {/* Development Process */}
      <section id="process" className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">Development Timeline</h2>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              Efficient development process from concept to deployment, showcasing agile methodology 
              and rapid prototyping skills within hackathon constraints.
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className="space-y-6">
              {developmentProcess.map((phase, index) => (
                <div key={index} className="flex items-center space-x-6 p-6 bg-white/5 backdrop-blur-sm border border-white/20 hover:bg-white/10 transition-all duration-300">
                  <div className={`w-12 h-12 flex items-center justify-center border-2 ${
                    phase.status === 'completed' 
                      ? 'bg-green-500/20 border-green-500 text-green-400' 
                      : phase.status === 'in-progress'
                      ? 'bg-yellow-500/20 border-yellow-500 text-yellow-400'
                      : 'bg-white/5 border-white/30 text-white/60'
                  }`}>
                    {phase.status === 'completed' ? (
                      <CheckCircle className="w-6 h-6" />
                    ) : (
                      <span className="font-bold">{index + 1}</span>
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-lg font-semibold text-white">{phase.phase}</h3>
                      <Badge className="bg-purple-500/20 text-purple-300 border-purple-500/30">
                        <Clock className="w-3 h-3 mr-1" />
                        {phase.time}
                      </Badge>
                    </div>
                    <p className="text-white/70">{phase.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Demo Section */}
      <section id="demo" className="py-20 bg-black/20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">Live Project Demo</h2>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              Experience the full functionality of our solution. Interactive demo showcasing 
              all features and capabilities built during the hackathon.
            </p>
          </div>
          
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <div className="glass-card p-6 bg-white/5 backdrop-blur-sm border border-white/20">
                  <img 
                    src="https://images.pexels.com/photos/577585/pexels-photo-577585.jpeg"
                    alt="Demo Screenshot"
                    className="w-full h-64 object-cover mb-4"
                  />
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-white font-semibold">Frontend Demo</span>
                    <Badge className="bg-green-500/20 text-green-300 border-green-500/30">
                      <Play className="w-3 h-3 mr-1" />
                      Live
                    </Badge>
                  </div>
                  <p className="text-white/70 mb-4">
                    Interactive frontend showcasing responsive design, smooth animations, 
                    and intuitive user interface.
                  </p>
                  <Button className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 border-0">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Open Frontend Demo
                  </Button>
                </div>
              </div>
              
              <div className="space-y-6">
                <div className="glass-card p-6 bg-white/5 backdrop-blur-sm border border-white/20">
                  <div className="flex items-center space-x-3 mb-4">
                    <Terminal className="w-8 h-8 text-green-400" />
                    <div>
                      <h3 className="text-white font-semibold">API Endpoints</h3>
                      <p className="text-white/60 text-sm">Backend functionality showcase</p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-black/30 border border-white/10">
                      <span className="text-green-400 font-mono text-sm">GET /api/data</span>
                      <Badge className="bg-green-500/20 text-green-300 border-green-500/30 text-xs">
                        200 OK
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-black/30 border border-white/10">
                      <span className="text-blue-400 font-mono text-sm">POST /api/process</span>
                      <Badge className="bg-blue-500/20 text-blue-300 border-blue-500/30 text-xs">
                        201 Created
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-black/30 border border-white/10">
                      <span className="text-purple-400 font-mono text-sm">PUT /api/update</span>
                      <Badge className="bg-purple-500/20 text-purple-300 border-purple-500/30 text-xs">
                        200 OK
                      </Badge>
                    </div>
                  </div>
                  <Button className="w-full mt-4 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 border-0">
                    <Database className="w-4 h-4 mr-2" />
                    Test API Endpoints
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hackathon Info */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <div className="glass-card p-12 bg-gradient-to-br from-purple-500/10 to-pink-500/10 backdrop-blur-sm border border-white/20">
              <div className="flex items-center justify-center mb-8">
                <Target className="w-12 h-12 text-purple-400 mr-4" />
                <div>
                  <h2 className="text-3xl font-bold text-white">Code-A-Thon 2024</h2>
                  <p className="text-white/60">Best Website Category - Solo Developer</p>
                </div>
              </div>
              
              <div className="grid md:grid-cols-3 gap-8 mb-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-400 mb-2">7</div>
                  <div className="text-white/60">Hours Development</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-pink-400 mb-2">1</div>
                  <div className="text-white/60">Solo Developer</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-cyan-400 mb-2">100%</div>
                  <div className="text-white/60">Functional Features</div>
                </div>
              </div>
              
              <p className="text-lg text-white/80 mb-8">
                This project demonstrates rapid development capabilities, innovative problem-solving, 
                and full-stack expertise within strict time constraints. Built with modern technologies 
                and best practices for scalable, maintainable code.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 border-0">
                  <Star className="w-5 h-5 mr-2" />
                  Vote for Project
                </Button>
                <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10">
                  <Github className="w-5 h-5 mr-2" />
                  View on GitHub
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-black/40 border-t border-white/10">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <Rocket className="w-6 h-6 text-purple-400" />
              <span className="text-lg font-semibold text-white">InnovateSolve</span>
            </div>
            <div className="flex items-center space-x-6">
              <a href="#" className="text-white/60 hover:text-white transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="text-white/60 hover:text-white transition-colors">
                <ExternalLink className="w-5 h-5" />
              </a>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-white/10 text-center text-white/60">
            <p>&copy; 2024 Code-A-Thon Project. Built with passion and innovation in 7 hours.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HackathonShowcase;