import { ExternalLink, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const Projects = () => {
  const projects = [
    {
      date: 'July 2025',
      icon: '⿡',
      title: 'VTU Base Platform (Data Selling)',
      description: "Stay connected without breaking the bank! Our VTU platform delivers cheap, fast, and reliable data bundles anytime, anywhere. Perfect for hustlers, streamers, and anyone who lives online.",
      tags: ['HTML', 'CSS', 'JAVASCRIPT'],
      website: 'https://vtu-base.netlify.app/',
      download: 'VTU Platform.zip'
    },
    {
      date: 'June 2024',
      icon: '⿢',
      title: 'Tap Swap',
      description: "Earn rewards with just a tap! Tap Swap lets you swap points for cash or goodies. Simple, fun, and perfect for turning your free time into value.",
      tags: ['HTML', 'CSS', 'JAVASCRIPT'],
      website: 'https://smartestpc.github.io/Tapswap_Smartestpc/',
      download: 'my portfolio1.zip'
    },
    {
      date: 'December 2024',
      icon: '⿣',
      title: 'Go Share',
      description: "Save money, cut traffic stress, and meet cool people on the go! Go Share makes ride-sharing simple, safe, and fun for everyone. Your journey, your connections.",
      tags: ['HTML', 'CSS', 'JAVASCRIPT'],
      website: 'https://smartestpc.github.io/easy-money/',
      download: 'easy money.zip'
    },
    {
      date: 'June 2025',
      icon: '⿤',
      title: 'My Portfolio',
      description: "A showcase of my coding journey, projects, and creative ideas. From clean UI designs to functional apps, my portfolio is where innovation meets simplicity. Let's build something amazing together.",
      tags: ['HTML', 'CSS', 'JAVASCRIPT'],
      website: 'https://smartechpotfolio.netlify.app/',
      download: 'my portfolio1.zip'
    }
  ];

  return (
    <section id="projects" className="py-20 md:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />
      
      <div className="container mx-auto px-4 relative z-10">
        <h2 className="text-4xl md:text-6xl font-bold text-center mb-16 text-gradient animate-fade-up">
          Projects
        </h2>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <div 
              key={project.title}
              className={`glass rounded-3xl p-8 card-3d shadow-glow animate-fade-up delay-${index * 100}`}
            >
              <div className="space-y-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-primary font-medium mb-2">{project.date}</p>
                    <div className="flex items-center gap-3">
                      <span className="text-4xl">{project.icon}</span>
                      <h3 className="text-2xl font-bold text-foreground">{project.title}</h3>
                    </div>
                  </div>
                </div>

                <p className="text-muted-foreground leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span 
                      key={tag}
                      className="px-3 py-1 bg-primary/10 border border-primary/30 rounded-full text-xs font-medium text-primary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3 pt-4 border-t border-border/50">
                  <Button 
                    size="sm"
                    className="bg-primary hover:bg-primary/90 group"
                    asChild
                  >
                    <a href={project.website} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="mr-2 group-hover:scale-110 transition-transform" size={16} />
                      View Website
                    </a>
                  </Button>
                  
                  <Button 
                    size="sm"
                    variant="outline"
                    className="border-primary/50 hover:bg-primary/10 group"
                    asChild
                  >
                    <a href={project.download} download>
                      <Download className="mr-2 group-hover:translate-y-0.5 transition-transform" size={16} />
                      Download Zip file
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
