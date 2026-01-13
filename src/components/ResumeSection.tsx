import { useInView } from '@/hooks/useInView';
import { Button } from '@/components/ui/button';
import { Download, Award } from 'lucide-react';

const certifications = [
  'Generative AI Application Design and Development - Udemy',
  'Programming Basics - Great Learning',
  'Machine Learning Course - Ethnotech Academic Solutions',
  'Data Structure using C Programming - Ethnotech Academic Solutions',
  'HTML Application Development - Ethnotech Academic Solutions',
];

const ResumeSection = () => {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = '/resume.pdf';
    link.download = 'Varshitha_V_Resume.pdf';
    link.click();
  };

  return (
    <section id="resume" className="section-padding">
      <div className="container-portfolio" ref={ref}>
        {/* Section Header */}
        <div className={`text-center mb-16 ${isInView ? 'animate-fade-in' : 'opacity-0'}`}>
          <p className="text-accent font-mono text-sm mb-2">My background</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8">Resume</h2>
          <Button variant="hero" size="lg" onClick={handleDownload}>
            <Download className="w-5 h-5" />
            Download Resume
          </Button>
        </div>

        <div className="max-w-3xl mx-auto">
          {/* Certifications */}
          <div className={isInView ? 'animate-slide-up' : 'opacity-0'}>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-lg gradient-accent flex items-center justify-center">
                <Award className="w-5 h-5 text-accent-foreground" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">Certifications</h3>
            </div>

            <div className="space-y-4">
              {certifications.map((cert, index) => (
                <div
                  key={index}
                  className="px-6 py-4 bg-card border border-border rounded-lg hover:border-accent transition-colors duration-300"
                >
                  <p className="text-foreground">{cert}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResumeSection;
