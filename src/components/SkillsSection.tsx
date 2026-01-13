import { useInView } from '@/hooks/useInView';

const skills = {
  programming: [
    { name: 'Python', level: 90 },
    { name: 'Java', level: 75 },
    { name: 'Data Structures & Algorithms', level: 85 },
    { name: 'HTML', level: 80 },
  ],
  aiml: [
    { name: 'Machine Learning', level: 85 },
    { name: 'Natural Language Processing', level: 80 },
    { name: 'Generative AI', level: 75 },
    { name: 'Data Analysis', level: 85 },
  ],
  soft: [
    { name: 'Problem Solving', level: 90 },
    { name: 'Team Collaboration', level: 95 },
    { name: 'Leadership', level: 85 },
    { name: 'Project Planning', level: 80 },
  ],
};

const SkillBar = ({ name, level, delay }: { name: string; level: number; delay: number }) => {
  const { ref, isInView } = useInView({ threshold: 0.5 });

  return (
    <div ref={ref} className="space-y-2">
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium text-foreground">{name}</span>
        <span className="text-sm text-muted-foreground">{level}%</span>
      </div>
      <div className="h-2 bg-secondary rounded-full overflow-hidden">
        <div
          className="h-full gradient-accent rounded-full transition-all duration-1000 ease-out"
          style={{
            width: isInView ? `${level}%` : '0%',
            transitionDelay: `${delay}ms`,
          }}
        />
      </div>
    </div>
  );
};

const SkillsSection = () => {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  return (
    <section id="skills" className="section-padding">
      <div className="container-portfolio" ref={ref}>
        {/* Section Header */}
        <div className={`text-center mb-16 ${isInView ? 'animate-fade-in' : 'opacity-0'}`}>
          <p className="text-accent font-mono text-sm mb-2">What I work with</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">Skills & Technologies</h2>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {/* Programming */}
          <div
            className={`p-6 bg-card rounded-xl border border-border ${
              isInView ? 'animate-slide-up' : 'opacity-0'
            }`}
          >
            <h3 className="text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full gradient-accent" />
              Programming
            </h3>
            <div className="space-y-4">
              {skills.programming.map((skill, index) => (
                <SkillBar key={skill.name} {...skill} delay={index * 100} />
              ))}
            </div>
          </div>

          {/* AI & ML */}
          <div
            className={`p-6 bg-card rounded-xl border border-border ${
              isInView ? 'animate-slide-up-delay-1' : 'opacity-0'
            }`}
          >
            <h3 className="text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full gradient-accent" />
              AI & Machine Learning
            </h3>
            <div className="space-y-4">
              {skills.aiml.map((skill, index) => (
                <SkillBar key={skill.name} {...skill} delay={index * 100 + 100} />
              ))}
            </div>
          </div>

          {/* Soft Skills */}
          <div
            className={`p-6 bg-card rounded-xl border border-border ${
              isInView ? 'animate-slide-up-delay-2' : 'opacity-0'
            }`}
          >
            <h3 className="text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full gradient-accent" />
              Soft Skills
            </h3>
            <div className="space-y-4">
              {skills.soft.map((skill, index) => (
                <SkillBar key={skill.name} {...skill} delay={index * 100 + 200} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
