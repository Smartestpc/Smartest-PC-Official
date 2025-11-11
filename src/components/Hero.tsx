import { ArrowRight, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import avatar from '@/assets/avatar.png';

export const Hero = () => {
  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background gradient effects */}
      <div className="absolute inset-0 bg-gradient-primary opacity-20" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-bright/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }} />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <div className="space-y-8 animate-fade-up">
            <div className="space-y-4">
              <p className="text-primary text-lg md:text-xl font-medium tracking-wide animate-fade-up delay-100">
                Smart Portfilio
              </p>
              <h2 className="text-3xl md:text-5xl font-bold text-foreground animate-fade-up delay-200">
                Welcome to Smart's Portfolio
              </h2>
              <h1 className="text-5xl md:text-7xl font-black text-gradient tracking-tight animate-fade-up delay-300">
                Frontend Web Developer
              </h1>
            </div>
            
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed animate-fade-up delay-400">
              I'm Nwaiche Smart, a frontend developer with 2+ years of experience building clean, responsive, and user-friendly websites that look good and work smoothly.
            </p>

            <div className="flex flex-wrap gap-4 animate-fade-up delay-500">
              <Button 
                size="lg" 
                className="bg-primary hover:bg-primary/90 shadow-glow hover:shadow-glow-intense transition-all duration-300 group"
                onClick={scrollToContact}
              >
                Get In Touch
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="border-primary/50 hover:bg-primary/10 group"
                asChild
              >
                <a href="/resume.docx" download>
                  <Download className="mr-2 group-hover:translate-y-0.5 transition-transform" size={20} />
                  Download Resume
                </a>
              </Button>
            </div>
          </div>

          {/* Right Column - 3D Card with Avatar */}
          <div className="perspective-1000 animate-fade-up delay-300">
            <div className="relative card-3d glass rounded-3xl p-8 shadow-glow backface-hidden">
              <div className="absolute inset-0 bg-gradient-card rounded-3xl" />
              <div className="relative">
                <div className="w-full aspect-square rounded-2xl overflow-hidden border-4 border-primary/30 shadow-glow-intense">
                  <img 
                    src={avatar} 
                    alt="Nwaiche Smart - Smartest PC, Full-Stack Frontend Developer" 
                    className="w-full h-full object-cover bg-top "
                  />
                </div>
                <div className="mt-6 space-y-2 text-center">
                  <h3 className="text-2xl font-bold text-foreground">Nwaiche Smart</h3>
                  <p className="text-primary font-medium">Official Smartelyte</p>
                  <p className="text-muted-foreground">Lagos, Nigeria</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary rounded-full flex justify-center">
          <div className="w-1.5 h-3 bg-primary rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  );
};
