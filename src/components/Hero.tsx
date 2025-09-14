import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowDown, Play, Github, ExternalLink } from 'lucide-react';

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentTitle, setCurrentTitle] = useState('');
  const [currentSubtitle, setCurrentSubtitle] = useState('');
  
  const title = "Hi, I'm Thanvesh Abhinav Gummadi";
  const subtitle = "Exploring AI & Cybersecurity | Building the Future";

  useEffect(() => {
    setIsVisible(true);
    
    // Typing animation for title
    let titleIndex = 0;
    const titleTimer = setInterval(() => {
      if (titleIndex < title.length) {
        setCurrentTitle(title.slice(0, titleIndex + 1));
        titleIndex++;
      } else {
        clearInterval(titleTimer);
        
        // Start subtitle typing after title is complete
        let subtitleIndex = 0;
        const subtitleTimer = setInterval(() => {
          if (subtitleIndex < subtitle.length) {
            setCurrentSubtitle(subtitle.slice(0, subtitleIndex + 1));
            subtitleIndex++;
          } else {
            clearInterval(subtitleTimer);
          }
        }, 50);
      }
    }, 80);

    return () => clearInterval(titleTimer);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center particles-bg neural-network overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-2 h-2 bg-primary rounded-full animate-pulse" />
        <div className="absolute top-40 right-20 w-3 h-3 bg-accent rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-32 left-1/4 w-1 h-1 bg-cyber-purple rounded-full animate-pulse" style={{ animationDelay: '2s' }} />
        <div className="absolute bottom-20 right-1/3 w-2 h-2 bg-cyber-blue rounded-full animate-pulse" style={{ animationDelay: '0.5s' }} />
      </div>

      <div className="container mx-auto px-4 text-center relative z-10">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Main Title */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-space-grotesk font-bold mb-6">
            <span className="text-gradient-cyber">
              {currentTitle}
            </span>
            <span className="animate-blink-caret">|</span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl lg:text-3xl text-muted-foreground mb-8 font-inter font-light">
            {currentSubtitle}
            {currentTitle.length === title.length && currentSubtitle.length < subtitle.length && (
              <span className="animate-blink-caret">|</span>
            )}
          </p>

          {/* Description */}
          <div className={`max-w-2xl mx-auto mb-12 transition-all duration-1000 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Passionate about the intersection of artificial intelligence and cybersecurity, 
              I build innovative solutions that protect digital futures while pushing the 
              boundaries of what's possible with technology.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className={`flex flex-col sm:flex-row gap-4 justify-center items-center mb-16 transition-all duration-1000 delay-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <Button 
              size="lg" 
              className="cyber-glow hover-lift bg-gradient-primary text-primary-foreground border-0"
              onClick={() => scrollToSection('projects')}
            >
              <Play className="w-5 h-5 mr-2" />
              Explore My Work
            </Button>
            
            <Button 
              variant="outline" 
              size="lg" 
              className="cyber-border hover-lift border-accent/30 text-accent hover:bg-accent/10"
              onClick={() => window.open('/resume/Thanvesh-Abhinav-Gummadi-Resume.pdf', '_blank')}
            >
              <ExternalLink className="w-5 h-5 mr-2" />
              Download Resume
            </Button>
          </div>

          {/* Scroll Indicator */}
          <div className={`transition-all duration-1000 delay-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <button
              onClick={() => scrollToSection('about')}
              className="inline-flex flex-col items-center text-muted-foreground hover:text-primary transition-colors duration-300 group"
            >
              <span className="text-sm font-inter mb-2">Discover More</span>
              <ArrowDown className="w-5 h-5 animate-bounce group-hover:text-primary" />
            </button>
          </div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-1/2 left-10 hidden lg:block">
          <div className="flex flex-col space-y-4">
            <div className="w-12 h-12 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center cyber-glow-accent animate-pulse">
              <div className="w-3 h-3 rounded-full bg-primary" />
            </div>
            <div className="w-8 h-8 rounded-full bg-accent/10 border border-accent/30 flex items-center justify-center animate-pulse" style={{ animationDelay: '1s' }}>
              <div className="w-2 h-2 rounded-full bg-accent" />
            </div>
          </div>
        </div>

        <div className="absolute top-1/3 right-10 hidden lg:block">
          <div className="flex flex-col space-y-6">
            <div className="w-10 h-10 rounded-full bg-cyber-purple/10 border border-cyber-purple/30 flex items-center justify-center animate-pulse" style={{ animationDelay: '0.5s' }}>
              <div className="w-2.5 h-2.5 rounded-full bg-cyber-purple" />
            </div>
            <div className="w-6 h-6 rounded-full bg-cyber-blue/10 border border-cyber-blue/30 flex items-center justify-center animate-pulse" style={{ animationDelay: '1.5s' }}>
              <div className="w-1.5 h-1.5 rounded-full bg-cyber-blue" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;