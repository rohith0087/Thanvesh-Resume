import { useLocation, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Home, ArrowLeft, Zap, AlertTriangle } from "lucide-react";

const NotFound = () => {
  const location = useLocation();
  const [glitchText, setGlitchText] = useState("404");
  const [visitorCount, setVisitorCount] = useState(0);
  const [isCountingUp, setIsCountingUp] = useState(false);

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
    
    // Initialize dynamic visitor counter
    const savedCount = localStorage.getItem('404-visitor-count');
    const baseCount = savedCount ? parseInt(savedCount) : Math.floor(Math.random() * 500) + 200;
    
    // Increment the counter for this visit
    const newCount = baseCount + 1;
    localStorage.setItem('404-visitor-count', newCount.toString());
    
    // Animate counting up
    setIsCountingUp(true);
    let currentCount = Math.max(baseCount - 10, 0);
    const countInterval = setInterval(() => {
      currentCount += Math.floor(Math.random() * 3) + 1;
      setVisitorCount(currentCount);
      
      if (currentCount >= newCount) {
        setVisitorCount(newCount);
        setIsCountingUp(false);
        clearInterval(countInterval);
        
        // Continue incrementing slowly over time
        const slowInterval = setInterval(() => {
          setVisitorCount(prev => {
            const updated = prev + Math.floor(Math.random() * 2);
            localStorage.setItem('404-visitor-count', updated.toString());
            return updated;
          });
        }, 15000 + Math.random() * 10000); // 15-25 seconds
        
        return () => clearInterval(slowInterval);
      }
    }, 100);
    
    // Glitch effect for 404 text
    const glitchChars = ['4', '0', '4', '#', '$', '@', '%'];
    const glitchInterval = setInterval(() => {
      const randomChar = glitchChars[Math.floor(Math.random() * glitchChars.length)];
      setGlitchText(prev => {
        const chars = prev.split('');
        const randomIndex = Math.floor(Math.random() * chars.length);
        chars[randomIndex] = randomChar;
        return chars.join('');
      });
      
      setTimeout(() => setGlitchText("404"), 100);
    }, 3000);

    return () => {
      clearInterval(countInterval);
      clearInterval(glitchInterval);
    };
  }, [location.pathname]);

  const getOrdinalSuffix = (num: number) => {
    const lastDigit = num % 10;
    const lastTwoDigits = num % 100;
    
    if (lastTwoDigits >= 11 && lastTwoDigits <= 13) return 'th';
    if (lastDigit === 1) return 'st';
    if (lastDigit === 2) return 'nd';
    if (lastDigit === 3) return 'rd';
    return 'th';
  };

  const sarcasticComments = [
    "Congratulations! You've found the digital equivalent of a unicorn. 🦄",
    "This page is as elusive as my motivation on Monday mornings.",
    "Plot twist: The page you're looking for is in another castle. 🏰",
    "Error 404: Page not found. But hey, you found this masterpiece instead!",
    "This page went to get milk and never came back. Classic. 🥛"
  ];

  const randomComment = sarcasticComments[Math.floor(Math.random() * sarcasticComments.length)];

  return (
    <div className="min-h-screen bg-background flex items-center justify-center relative overflow-hidden neural-network">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-32 h-32 border border-primary/20 rounded-full animate-pulse" />
        <div className="absolute bottom-20 right-10 w-24 h-24 border border-cyber-blue/20 rounded-full animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/4 w-16 h-16 border border-accent/20 rounded-full animate-pulse delay-500" />
      </div>

      <div className="container mx-auto px-4 text-center relative z-10">
        <Card className="max-w-2xl mx-auto cyber-border p-8 bg-gradient-surface">
          {/* Glitchy 404 */}
          <div className="mb-8">
            <h1 className="text-8xl md:text-9xl font-space-grotesk font-bold text-gradient-cyber mb-4 cyber-glow">
              {glitchText}
            </h1>
            <div className="flex items-center justify-center mb-4">
              <AlertTriangle className="w-8 h-8 text-accent mr-3 animate-pulse" />
              <h2 className="text-2xl md:text-3xl font-space-grotesk font-bold text-foreground">
                Page Not Found
              </h2>
              <AlertTriangle className="w-8 h-8 text-accent ml-3 animate-pulse" />
            </div>
          </div>

          {/* Sarcastic comment */}
          <div className="mb-8 p-4 cyber-border rounded-lg bg-background/30">
            <p className="text-lg md:text-xl text-muted-foreground italic">
              "{randomComment}"
            </p>
          </div>

          {/* Error details */}
          <div className="mb-8 text-left">
            <div className="cyber-border p-4 rounded-lg bg-background/50 font-mono text-sm">
              <div className="text-primary mb-2">SYSTEM ERROR REPORT:</div>
              <div className="text-muted-foreground">
                <span className="text-accent">Route:</span> {location.pathname}
              </div>
              <div className="text-muted-foreground">
                <span className="text-accent">Status:</span> 404 - Not Found
              </div>
              <div className="text-muted-foreground">
                <span className="text-accent">Suggestion:</span> Try not getting lost next time? 🤷‍♂️
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              className="cyber-glow bg-gradient-primary text-primary-foreground hover-lift"
            >
              <Link to="/">
                <Home className="w-4 h-4 mr-2" />
                Return to Safety
              </Link>
            </Button>
            
            <Button
              variant="outline"
              onClick={() => window.history.back()}
              className="cyber-border border-primary/30 text-primary hover:bg-primary/10"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Go Back (If You Dare)
            </Button>
          </div>

          {/* Dynamic visitor counter */}
          <div className="mt-8 pt-6 border-t border-border">
            <div className="flex items-center justify-center text-muted-foreground text-sm">
              <Zap className={`w-4 h-4 mr-2 text-cyber-purple ${isCountingUp ? 'animate-pulse' : ''}`} />
              <span className={`transition-all duration-300 ${isCountingUp ? 'text-primary scale-110' : ''}`}>
                Fun fact: You're the{' '}
                <span className={`font-bold ${isCountingUp ? 'text-cyber-blue' : 'text-accent'}`}>
                  {visitorCount.toLocaleString()}
                </span>
                {getOrdinalSuffix(visitorCount)} person to find this page today!
                {isCountingUp && (
                  <span className="ml-2 text-xs text-primary animate-pulse">📈 LIVE</span>
                )}
              </span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default NotFound;
