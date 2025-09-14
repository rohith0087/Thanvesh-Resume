import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Github, ExternalLink, Lock, Brain, Globe, Shield } from 'lucide-react';

const Projects = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [selectedProject, setSelectedProject] = useState<any>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    const element = document.getElementById('projects');
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const projects = [
    {
      id: 1,
      title: 'AI Security Monitor',
      description: 'An intelligent cybersecurity monitoring system using machine learning',
      fullDescription: 'A comprehensive security monitoring platform that leverages artificial intelligence to detect anomalies, predict potential threats, and provide real-time alerts. The system uses advanced machine learning algorithms to analyze network traffic patterns and identify suspicious activities.',
      icon: Shield,
      tech: ['Python', 'TensorFlow', 'FastAPI', 'Docker'],
      category: 'Cybersecurity',
      status: 'In Development',
      challenges: [
        'Real-time threat detection with minimal false positives',
        'Scaling ML models for enterprise-level traffic',
        'Integration with existing security infrastructure'
      ],
      features: [
        'Real-time threat detection',
        'Predictive analytics dashboard',
        'Automated incident response',
        'Custom rule engine'
      ]
    },
    {
      id: 2,
      title: 'Neural Network Visualizer',
      description: 'Interactive web application for visualizing neural network architectures',
      fullDescription: 'An educational tool that helps users understand neural networks through interactive visualizations. Built with modern web technologies, it allows users to create, modify, and train neural networks while seeing real-time visualizations of the learning process.',
      icon: Brain,
      tech: ['React', 'Three.js', 'Python', 'WebGL'],
      category: 'AI/ML',
      status: 'Completed',
      challenges: [
        'Rendering complex 3D neural network structures',
        'Real-time training visualization',
        'Cross-browser WebGL compatibility'
      ],
      features: [
        '3D neural network visualization',
        'Interactive layer manipulation',
        'Real-time training progress',
        'Export to popular ML frameworks'
      ]
    },
    {
      id: 3,
      title: 'Secure Chat Application',
      description: 'End-to-end encrypted messaging platform with advanced security features',
      fullDescription: 'A secure messaging application built with privacy and security as top priorities. Features end-to-end encryption, perfect forward secrecy, and advanced security measures to protect user communications from potential threats.',
      icon: Lock,
      tech: ['Node.js', 'Socket.io', 'Cryptography', 'PostgreSQL'],
      category: 'Security',
      status: 'Completed',
      challenges: [
        'Implementing perfect forward secrecy',
        'Secure key exchange mechanisms',
        'Preventing man-in-the-middle attacks'
      ],
      features: [
        'End-to-end encryption',
        'Perfect forward secrecy',
        'Self-destructing messages',
        'Secure file sharing'
      ]
    },
    {
      id: 4,
      title: 'Smart Portfolio Website',
      description: 'This very website - a cyberpunk-themed portfolio with advanced animations',
      fullDescription: 'A cutting-edge portfolio website built with modern web technologies and cyberpunk aesthetics. Features smooth animations, interactive elements, and a responsive design that showcases projects and skills in an engaging way.',
      icon: Globe,
      tech: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
      category: 'Web Development',
      status: 'Completed',
      challenges: [
        'Creating smooth scroll-triggered animations',
        'Implementing cyberpunk visual effects',
        'Optimizing performance with complex animations'
      ],
      features: [
        'Cyberpunk-themed design',
        'Smooth scroll animations',
        'Interactive project cards',
        'Responsive across all devices'
      ]
    }
  ];

  const ProjectCard = ({ project, index }: { project: any; index: number }) => (
    <div
      className={`transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
      style={{ animationDelay: `${index * 200}ms` }}
    >
      <Card className="cyber-border hover-lift h-full bg-gradient-surface group cursor-pointer">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-lg bg-primary/10 border border-primary/30 flex items-center justify-center cyber-glow">
              <project.icon className="w-6 h-6 text-primary" />
            </div>
            <Badge variant="outline" className="text-xs">
              {project.status}
            </Badge>
          </div>
          <CardTitle className="text-xl font-space-grotesk text-foreground group-hover:text-primary transition-colors">
            {project.title}
          </CardTitle>
        </CardHeader>
        
        <CardContent className="space-y-4">
          <p className="text-muted-foreground text-sm leading-relaxed">
            {project.description}
          </p>
          
          <div className="flex flex-wrap gap-2">
            {project.tech.slice(0, 3).map((tech: string) => (
              <Badge 
                key={tech} 
                variant="secondary" 
                className="text-xs bg-background/50 text-muted-foreground"
              >
                {tech}
              </Badge>
            ))}
            {project.tech.length > 3 && (
              <Badge variant="secondary" className="text-xs bg-background/50 text-muted-foreground">
                +{project.tech.length - 3} more
              </Badge>
            )}
          </div>

          <div className="flex gap-2 pt-4">
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline" size="sm" className="flex-1 cyber-border text-primary border-primary/30">
                  View Details
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl bg-background border border-border">
                <DialogHeader>
                  <DialogTitle className="text-2xl font-space-grotesk text-gradient-cyber">
                    {project.title}
                  </DialogTitle>
                </DialogHeader>
                
                <div className="space-y-6">
                  <p className="text-muted-foreground leading-relaxed">
                    {project.fullDescription}
                  </p>
                  
                  <div>
                    <h4 className="font-semibold text-primary mb-3">Key Features</h4>
                    <ul className="space-y-2">
                      {project.features.map((feature: string, idx: number) => (
                        <li key={idx} className="flex items-center text-sm text-muted-foreground">
                          <div className="w-1.5 h-1.5 rounded-full bg-primary mr-3" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-accent mb-3">Technical Challenges</h4>
                    <ul className="space-y-2">
                      {project.challenges.map((challenge: string, idx: number) => (
                        <li key={idx} className="flex items-center text-sm text-muted-foreground">
                          <div className="w-1.5 h-1.5 rounded-full bg-accent mr-3" />
                          {challenge}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-cyber-blue mb-3">Tech Stack</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech: string) => (
                        <Badge 
                          key={tech} 
                          variant="outline" 
                          className="cyber-glow-accent border-cyber-blue/30 text-cyber-blue"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex gap-3 pt-4">
                    <Button className="cyber-glow bg-gradient-primary">
                      <Github className="w-4 h-4 mr-2" />
                      View Code
                    </Button>
                    <Button variant="outline" className="cyber-border border-primary/30 text-primary">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Live Demo
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
            
            <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-primary">
              <Github className="w-4 h-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <section id="projects" className="py-20 bg-background relative">
      <div className="container mx-auto px-4">
        <div className={`text-center mb-16 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <h2 className="text-4xl md:text-5xl font-space-grotesk font-bold mb-6">
            Featured <span className="text-gradient-cyber">Projects</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Innovative solutions at the intersection of AI and cybersecurity
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        <div className={`text-center mt-12 transition-all duration-1000 delay-800 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <Button 
            variant="outline" 
            className="cyber-border border-primary/30 text-primary hover:bg-primary/10"
            onClick={() => window.open('https://github.com', '_blank')}
          >
            <Github className="w-4 h-4 mr-2" />
            View All Projects on GitHub
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Projects;