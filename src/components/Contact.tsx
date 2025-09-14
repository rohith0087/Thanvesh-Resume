import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { toast } from '@/components/ui/use-toast';
import { Mail, Github, Linkedin, MapPin, Send, Phone } from 'lucide-react';

const Contact = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    const element = document.getElementById('contact');
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Create mailto link with form data
      const subject = encodeURIComponent(formData.subject);
      const body = encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
      );
      const mailtoLink = `mailto:thanveshabhinav06@gmail.com?subject=${subject}&body=${body}`;
      
      // Open email client
      window.location.href = mailtoLink;
      
      toast({
        title: "Email Client Opened!",
        description: "Your default email client should open with the message pre-filled.",
      });
      
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      toast({
        title: "Error",
        description: "There was an issue opening your email client. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'thanveshabhinav06@gmail.com',
      href: 'mailto:thanveshabhinav06@gmail.com',
      color: 'text-primary'
    },
    {
      icon: Github,
      label: 'GitHub',
      value: 'github.com/thanvesh-gummadi',
      href: 'https://github.com/thanvesh-gummadi',
      color: 'text-foreground'
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'Thanvesh Abhinav Gummadi',
      href: 'https://linkedin.com/in/thanvesh-abhinav-gummadi',
      color: 'text-cyber-blue'
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Salt Lake City, Utah',
      href: null,
      color: 'text-accent'
    }
  ];

  return (
    <section id="contact" className="py-20 bg-background relative neural-network">
      <div className="container mx-auto px-4">
        <div className={`text-center mb-16 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <h2 className="text-4xl md:text-5xl font-space-grotesk font-bold mb-6">
            Let's <span className="text-gradient-cyber">Connect</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Ready to collaborate on innovative AI and cybersecurity solutions
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Form */}
          <div className={`transition-all duration-1000 delay-300 ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
          }`}>
            <Card className="cyber-border p-6 bg-gradient-surface">
              <h3 className="text-2xl font-space-grotesk font-bold mb-6 text-primary">
                Send Message
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-foreground">Name</Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="cyber-border border-border bg-background/50 focus:border-primary/50"
                      placeholder="Your name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-foreground">Email</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="cyber-border border-border bg-background/50 focus:border-primary/50"
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="subject" className="text-foreground">Subject</Label>
                  <Input
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="cyber-border border-border bg-background/50 focus:border-primary/50"
                    placeholder="Project collaboration, job opportunity, etc."
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="message" className="text-foreground">Message</Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="cyber-border border-border bg-background/50 focus:border-primary/50 resize-none"
                    placeholder="Tell me about your project or how we can work together..."
                  />
                </div>
                
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full cyber-glow bg-gradient-primary text-primary-foreground hover-lift"
                >
                  {isSubmitting ? (
                    <div className="flex items-center">
                      <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin mr-2" />
                      Sending...
                    </div>
                  ) : (
                    <>
                      <Send className="w-4 h-4 mr-2" />
                      Send Message
                    </>
                  )}
                </Button>
              </form>
            </Card>
          </div>

          {/* Contact Information */}
          <div className={`space-y-8 transition-all duration-1000 delay-500 ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
          }`}>
            {/* Contact Details */}
            <Card className="cyber-border p-6 bg-gradient-surface">
              <h3 className="text-2xl font-space-grotesk font-bold mb-6 text-accent">
                Get In Touch
              </h3>
              
              <div className="space-y-4">
                {contactInfo.map((info, index) => (
                  <div
                    key={info.label}
                    className="flex items-center space-x-4 p-3 rounded-lg cyber-border bg-background/30 hover-lift transition-all duration-300"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className={`w-10 h-10 rounded-lg bg-gradient-surface border border-border flex items-center justify-center ${info.color}`}>
                      <info.icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-foreground">{info.label}</p>
                      {info.href ? (
                        <a
                          href={info.href}
                          target={info.href.startsWith('http') ? '_blank' : undefined}
                          rel={info.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                          className="text-muted-foreground hover:text-primary transition-colors text-sm"
                        >
                          {info.value}
                        </a>
                      ) : (
                        <p className="text-muted-foreground text-sm">{info.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Quick Connect */}
            <Card className="cyber-border p-6 bg-gradient-surface">
              <h3 className="text-xl font-space-grotesk font-bold mb-4 text-cyber-purple">
                Quick Connect
              </h3>
              <p className="text-muted-foreground text-sm mb-6">
                Prefer social platforms? Connect with me directly on your preferred channel.
              </p>
              
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1 cyber-border border-primary/30 text-primary hover:bg-primary/10"
                  onClick={() => window.open('https://github.com/thanvesh-gummadi', '_blank')}
                >
                  <Github className="w-4 h-4 mr-2" />
                  GitHub
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1 cyber-border border-cyber-blue/30 text-cyber-blue hover:bg-cyber-blue/10"
                  onClick={() => window.open('https://linkedin.com/in/thanvesh-abhinav-gummadi', '_blank')}
                >
                  <Linkedin className="w-4 h-4 mr-2" />
                  LinkedIn
                </Button>
              </div>
            </Card>

            {/* Availability Status */}
            <Card className="cyber-border p-6 bg-gradient-surface">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-3 h-3 rounded-full bg-primary animate-pulse" />
                <h3 className="text-lg font-space-grotesk font-semibold text-primary">
                  Currently Available
                </h3>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Computer Science freshman actively seeking internships, research opportunities, 
                and collaborative projects in AI and cybersecurity. Always excited to learn from others!
              </p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;