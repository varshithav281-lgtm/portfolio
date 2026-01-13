import { useInView } from '@/hooks/useInView';
import { ExternalLink, Github, Folder } from 'lucide-react';

const projects = [
  {
    title: 'Mental Health Assistance Chatbot',
    description: 'An AI-based chatbot that uses NLP and machine learning to analyze user emotions, provide mental health support, and suggest stress-relief activities through real-time conversation.',
    tech: ['Python', 'NLP', 'Machine Learning', 'AI'],
    github: 'https://github.com',
    featured: true,
  },
  {
    title: 'Real-Time Face Detection',
    description: 'Face detection system using Haar cascade classifier in OpenCV for real-time identification and tracking of faces in video streams.',
    tech: ['Python', 'OpenCV', 'Haar Cascade', 'Computer Vision'],
    github: 'https://github.com',
    featured: true,
  },
  {
    title: 'Snake Game',
    description: 'Classic snake game developed using Python language in VS Code and Anaconda platform with smooth controls and scoring system.',
    tech: ['Python', 'Pygame', 'VS Code', 'Anaconda'],
    github: 'https://github.com',
    featured: true,
  },
];

const ProjectCard = ({ project, index }: { project: typeof projects[0]; index: number }) => {
  const { ref, isInView } = useInView({ threshold: 0.2 });

  return (
    <div
      ref={ref}
      className={`group bg-card rounded-xl border border-border overflow-hidden hover-lift ${
        isInView ? 'animate-slide-up' : 'opacity-0'
      }`}
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      {/* Project Header */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center group-hover:bg-accent transition-colors duration-300">
            <Folder className="w-6 h-6 text-muted-foreground group-hover:text-accent-foreground transition-colors duration-300" />
          </div>
          <div className="flex gap-3">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label="View GitHub repository"
              >
                <Github className="w-5 h-5" />
              </a>
            )}
          </div>
        </div>

        <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-accent transition-colors duration-300">
          {project.title}
        </h3>
        <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
          {project.description}
        </p>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="text-xs font-mono px-2 py-1 bg-secondary text-muted-foreground rounded"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

const ProjectsSection = () => {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  return (
    <section id="projects" className="section-padding bg-secondary/30">
      <div className="container-portfolio" ref={ref}>
        {/* Section Header */}
        <div className={`text-center mb-16 ${isInView ? 'animate-fade-in' : 'opacity-0'}`}>
          <p className="text-accent font-mono text-sm mb-2">My work</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">Featured Projects</h2>
        </div>

        {/* Projects Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
