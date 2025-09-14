import { useEffect, useState } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Shield, Brain, Code, Zap, Target, Users } from 'lucide-react';
import profilePhoto from '@/assets/profile-photo.jpg';

const About = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    const element = document.getElementById('about');
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const interests = [
    { icon: Brain, label: 'Artificial Intelligence', color: 'bg-primary/10 text-primary border-primary/30' },
    { icon: Shield, label: 'Cybersecurity', color: 'bg-accent/10 text-accent border-accent/30' },
    { icon: Code, label: 'Software Development', color: 'bg-cyber-blue/10 text-cyber-blue border-cyber-blue/30' },
    { icon: Zap, label: 'Innovation', color: 'bg-cyber-purple/10 text-cyber-purple border-cyber-purple/30' },
    { icon: Target, label: 'Problem Solving', color: 'bg-cyber-teal/10 text-cyber-teal border-cyber-teal/30' },
    { icon: Users, label: 'Collaboration', color: 'bg-cyber-red/10 text-cyber-red border-cyber-red/30' },
  ];

  return (
    <section id="about" className="py-20 bg-background-secondary relative">
      <div className="container mx-auto px-4">
        <div className={`text-center mb-16 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <h2 className="text-4xl md:text-5xl font-space-grotesk font-bold mb-6">
            About <span className="text-gradient-cyber">Me</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Driven by curiosity and powered by innovation
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Profile Card */}
          <div className={`transition-all duration-1000 delay-300 ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
          }`}>
            <Card className="cyber-border hover-lift p-8 bg-gradient-surface">
              <div className="space-y-6">
                <div className="w-32 h-32 rounded-full bg-gradient-cyber mx-auto mb-6 flex items-center justify-center p-1">
                  <Avatar className="w-28 h-28">
                    <AvatarImage src={profilePhoto} alt="Thanvesh Abhinav Gummadi" className="object-cover" />
                    <AvatarFallback className="text-4xl font-space-grotesk font-bold text-gradient-cyber bg-background">TG</AvatarFallback>
                  </Avatar>
                </div>
                
                <div className="text-center">
                  <h3 className="text-2xl font-space-grotesk font-bold mb-2">Thanvesh Abhinav Gummadi</h3>
                  <p className="text-primary font-medium mb-4">Computer Science Freshman | University of Utah</p>
                  
                  <div className="space-y-4 text-left">
                    <p className="text-muted-foreground leading-relaxed">
                      I'm a Computer Science freshman at the University of Utah, passionate about AI and cybersecurity. 
                      I've built AI games, developed a GUI for Nmap, and created task management applications. 
                      My experience as a Help Desk Intern at GoPhone.ai has strengthened my technical skills and problem-solving abilities.
                    </p>
                    
                    <p className="text-muted-foreground leading-relaxed">
                      Currently pursuing my Computer Science degree to enhance my skills in artificial intelligence 
                      and cybersecurity, I'm eager to contribute to making technology safer and more intelligent 
                      through innovative solutions and continuous learning.
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Interests & Skills */}
          <div className={`transition-all duration-1000 delay-500 ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
          }`}>
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-space-grotesk font-bold mb-6">Core Interests</h3>
                <div className="grid grid-cols-2 gap-4">
                  {interests.map((interest, index) => (
                    <div
                      key={interest.label}
                      className={`cyber-border p-4 rounded-lg hover-lift transition-all duration-300 ${interest.color}`}
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      <div className="flex items-center space-x-3">
                        <interest.icon className="w-6 h-6" />
                        <span className="font-medium text-sm">{interest.label}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-space-grotesk font-bold mb-6">Key Projects</h3>
                <div className="space-y-4">
                  <div className="cyber-border p-4 rounded-lg bg-background/50">
                    <h4 className="font-semibold text-primary mb-2">Web-Based Nmap Scanner</h4>
                    <p className="text-sm text-muted-foreground">
                      Created a GUI for Nmap that simplifies vulnerability scanning through a web interface, 
                      making cybersecurity tools accessible to beginners.
                    </p>
                  </div>
                  
                  <div className="cyber-border p-4 rounded-lg bg-background/50">
                    <h4 className="font-semibold text-accent mb-2">AI-Powered Chess Game</h4>
                    <p className="text-sm text-muted-foreground">
                      Developed an interactive chess game with adaptive AI opponent, featuring real-time move 
                      suggestions and an intuitive interface for players of all levels.
                    </p>
                  </div>
                </div>
              </div>

              {/* Achievement Badges */}
              <div>
                <h3 className="text-2xl font-space-grotesk font-bold mb-6">Achievements</h3>
                <div className="flex flex-wrap gap-3">
                  <Badge variant="outline" className="cyber-glow text-primary border-primary/30">
                    CompTIA A+ Certified
                  </Badge>
                  <Badge variant="outline" className="cyber-glow text-accent border-accent/30">
                    GoPhone.ai Intern
                  </Badge>
                  <Badge variant="outline" className="cyber-glow text-cyber-blue border-cyber-blue/30">
                    Science Fair 2nd Place
                  </Badge>
                  <Badge variant="outline" className="cyber-glow text-cyber-purple border-cyber-purple/30">
                    MUN Participant
                  </Badge>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;