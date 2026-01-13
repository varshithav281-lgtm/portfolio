import { useInView } from '@/hooks/useInView';
import { Brain, Lightbulb, Users, Zap } from 'lucide-react';

const highlights = [
  {
    icon: Brain,
    title: 'AI & ML',
    description: 'Building intelligent solutions',
  },
  {
    icon: Lightbulb,
    title: 'Problem Solver',
    description: 'Data analysis & problem solving',
  },
  {
    icon: Users,
    title: 'Team Player',
    description: 'Collaborative & communicative',
  },
  {
    icon: Zap,
    title: 'Leadership',
    description: 'Project coordination & planning',
  },
];

const AboutSection = () => {
  const { ref, isInView } = useInView({ threshold: 0.2 });

  return (
    <section id="about" className="section-padding bg-secondary/30">
      <div className="container-portfolio" ref={ref}>
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className={`text-center mb-16 ${isInView ? 'animate-fade-in' : 'opacity-0'}`}>
            <p className="text-accent font-mono text-sm mb-2">Get to know me</p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">About Me</h2>
          </div>

          {/* Content */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <div className={`space-y-6 ${isInView ? 'animate-slide-up' : 'opacity-0'}`}>
              <p className="text-muted-foreground leading-relaxed">
                I'm an ambitious AI & Machine Learning developer pursuing B.Tech in Artificial Intelligence 
                & Machine Learning. With a strong foundation in Python, NLP, and data analysis, I create 
                intelligent solutions that drive results.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                My passion for technology began with curiosity about how AI can transform lives. I believe 
                in building applications that are not just functional, but genuinely helpful to users.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                I'm comfortable working with diverse teams and bring effective coordination, planning, 
                and leadership skills to every project. Looking forward to challenging opportunities 
                to grow and make an impact.
              </p>
            </div>

            {/* Highlights Grid */}
            <div className="grid grid-cols-2 gap-4">
              {highlights.map((item, index) => (
                <div
                  key={item.title}
                  className={`p-6 bg-card rounded-xl border border-border hover-lift ${
                    isInView ? 'animate-slide-up' : 'opacity-0'
                  }`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="w-12 h-12 rounded-lg gradient-accent flex items-center justify-center mb-4">
                    <item.icon className="w-6 h-6 text-accent-foreground" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
