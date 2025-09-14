import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Trophy, Star, Target, Zap, BookOpen, Code2 } from 'lucide-react';

const Skills = () => {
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

    const element = document.getElementById('skills');
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const getSkillLevel = (experience: number) => {
    if (experience >= 80) return { name: 'Expert', icon: Trophy, color: 'text-yellow-400', bgColor: 'bg-yellow-400/10', borderColor: 'border-yellow-400/30' };
    if (experience >= 60) return { name: 'Advanced', icon: Star, color: 'text-primary', bgColor: 'bg-primary/10', borderColor: 'border-primary/30' };
    if (experience >= 40) return { name: 'Proficient', icon: Target, color: 'text-accent', bgColor: 'bg-accent/10', borderColor: 'border-accent/30' };
    if (experience >= 20) return { name: 'Learning', icon: BookOpen, color: 'text-cyber-blue', bgColor: 'bg-cyber-blue/10', borderColor: 'border-cyber-blue/30' };
    return { name: 'Novice', icon: Zap, color: 'text-cyber-purple', bgColor: 'bg-cyber-purple/10', borderColor: 'border-cyber-purple/30' };
  };

  const skills = [
    { name: 'Python', experience: 65, context: 'CS coursework & personal projects', category: 'Programming' },
    { name: 'HTML/CSS', experience: 70, context: 'Web development projects', category: 'Frontend' },
    { name: 'Git/GitHub', experience: 55, context: 'Version control for assignments', category: 'Development Tools' },
    { name: 'Java', experience: 50, context: 'Intro to Programming course', category: 'Programming' },
    { name: 'Linux Basics', experience: 40, context: 'University lab environment', category: 'Systems' },
    { name: 'JavaScript', experience: 40, context: 'Web development tutorials', category: 'Programming' },
    { name: 'SQL', experience: 35, context: 'Database concepts class', category: 'Database' },
    { name: 'React', experience: 35, context: 'Personal portfolio projects', category: 'Frontend' },
    { name: 'Computer Security', experience: 30, context: 'Exploring through courses', category: 'Cybersecurity' },
    { name: 'Machine Learning Basics', experience: 25, context: 'Online courses & projects', category: 'AI/ML' },
    { name: 'Network Security', experience: 20, context: 'CompTIA A+ foundation', category: 'Cybersecurity' },
    { name: 'Cybersecurity Fundamentals', experience: 15, context: 'Career interest', category: 'Cybersecurity' },
    { name: 'AI/ML Frameworks', experience: 10, context: 'Planning to learn', category: 'AI/ML' },
    { name: 'Cloud Computing', experience: 5, context: 'AWS certification goal', category: 'Cloud' },
  ];

  const tools = [
    'VS Code', 'Git/GitHub', 'PyCharm', 'IntelliJ IDEA', 
    'Jupyter Notebooks', 'Linux Terminal', 'Windows Subsystem for Linux',
    'Basic Networking Tools', 'University Lab Systems'
  ];

  const certifications = [
    { name: 'CompTIA A+', year: '2024', status: 'Certified' },
    { name: 'Ethical Hacking', year: '2025', status: 'In Progress' },
    { name: 'AWS Cloud Practitioner', year: '2025', status: 'Planned' },
  ];

  return (
    <section id="skills" className="py-20 bg-background-secondary relative">
      <div className="container mx-auto px-4">
        <div className={`text-center mb-16 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <h2 className="text-4xl md:text-5xl font-space-grotesk font-bold mb-6">
            My Learning <span className="text-gradient-cyber">Journey</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            University of Utah Computer Science student passionate about AI & cybersecurity
          </p>
        </div>

        {/* Interactive Skill Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-16">
          {skills.map((skill, index) => {
            const levelInfo = getSkillLevel(skill.experience);
            const LevelIcon = levelInfo.icon;
            
            return (
              <div
                key={skill.name}
                className={`group transition-all duration-1000 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <Card className={`cyber-border p-5 bg-gradient-surface hover-lift h-full transition-all duration-300 hover:scale-105 cursor-pointer ${levelInfo.bgColor} ${levelInfo.borderColor} group-hover:shadow-lg group-hover:shadow-primary/20`}>
                  <div className="flex flex-col h-full">
                    {/* Skill Header */}
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-2">
                        <Code2 className="w-4 h-4 text-muted-foreground" />
                        <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                          {skill.category}
                        </span>
                      </div>
                      <LevelIcon className={`w-5 h-5 ${levelInfo.color} transition-transform group-hover:scale-110`} />
                    </div>

                    {/* Skill Name */}
                    <h3 className="text-lg font-space-grotesk font-bold mb-2 text-foreground group-hover:text-primary transition-colors">
                      {skill.name}
                    </h3>

                    {/* Level Badge */}
                    <div className="mb-3">
                      <Badge 
                        variant="outline" 
                        className={`${levelInfo.color} ${levelInfo.borderColor} text-xs font-semibold`}
                      >
                        Level: {levelInfo.name}
                      </Badge>
                    </div>

                    {/* Experience Context */}
                    <p className="text-sm text-muted-foreground mb-4 flex-grow leading-relaxed">
                      {skill.context}
                    </p>

                    {/* Experience Points Indicator */}
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">Experience</span>
                      <div className="flex items-center space-x-1">
                        <div className="flex space-x-1">
                          {[...Array(5)].map((_, i) => (
                            <div
                              key={i}
                              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                                i < Math.ceil(skill.experience / 20)
                                  ? levelInfo.color.replace('text-', 'bg-')
                                  : 'bg-muted/30'
                              }`}
                            />
                          ))}
                        </div>
                        <span className={`text-xs font-semibold ${levelInfo.color} ml-2`}>
                          {skill.experience}
                        </span>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
            );
          })}
        </div>

        {/* Tools & Technologies */}
        <div className={`mb-16 transition-all duration-1000 delay-500 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <Card className="cyber-border p-6 bg-gradient-surface">
            <h3 className="text-xl font-space-grotesk font-bold mb-6 text-center text-accent">
              Development Environment
            </h3>
            <div className="flex flex-wrap gap-3 justify-center">
              {tools.map((tool, index) => (
                <Badge
                  key={tool}
                  variant="outline"
                  className={`cyber-glow hover-lift border-muted/30 text-muted-foreground hover:text-primary hover:border-primary/30 transition-all duration-300`}
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  {tool}
                </Badge>
              ))}
            </div>
          </Card>
        </div>

        {/* Certifications */}
        <div className={`transition-all duration-1000 delay-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <Card className="cyber-border p-6 bg-gradient-surface">
            <h3 className="text-xl font-space-grotesk font-bold mb-6 text-center text-cyber-purple">
              Achievements & Goals
            </h3>
            <div className="grid md:grid-cols-3 gap-4">
              {certifications.map((cert, index) => (
                <div
                  key={cert.name}
                  className="cyber-border p-4 rounded-lg bg-background/30 hover-lift transition-all duration-300"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="text-center">
                    <h4 className="font-semibold text-foreground mb-2">{cert.name}</h4>
                    <p className="text-sm text-muted-foreground mb-3">{cert.year}</p>
                    <Badge
                      variant={cert.status === 'Certified' ? 'default' : 'outline'}
                      className={`text-xs ${
                        cert.status === 'Certified' 
                          ? 'bg-primary/20 text-primary border-primary/30' 
                          : cert.status === 'In Progress'
                          ? 'bg-accent/20 text-accent border-accent/30'
                          : 'bg-muted/20 text-muted-foreground border-muted/30'
                      }`}
                    >
                      {cert.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Skill Philosophy */}
        <div className={`text-center mt-16 transition-all duration-1000 delay-900 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="max-w-3xl mx-auto">
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              "As a computer science freshman, I'm fascinated by how AI and cybersecurity will shape our digital future. 
              Every day is an opportunity to learn something new and build toward making technology safer and smarter."
            </p>
            <div className="w-20 h-1 bg-gradient-primary mx-auto rounded-full" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;