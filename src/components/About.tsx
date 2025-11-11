import { MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const About = () => {
  return (
    <section id="about" className="py-20 md:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-bold text-center mb-4 text-gradient animate-fade-up">
            About Me
          </h2>
          
          <div className="glass rounded-3xl p-8 md:p-12 shadow-glow animate-fade-up delay-200">
            <div className="space-y-6 text-lg md:text-xl text-muted-foreground leading-relaxed">
              <p>
                I'm a frontend developer who loves bringing ideas to life on the web. My journey started with curiosity — I wanted to know how websites worked — and that small spark quickly grew into a passion. Over the past 2+ years, I've built and refined my skills through personal projects and real-world challenges, always aiming for designs that are both beautiful and easy to use.
              </p>
              
              <p>
                Away from coding, I enjoy making DIY projects, a hobby that keeps my creativity flowing and sharpens my problem-solving skills. Whether it's on screen or off, I focus on creating things that inspire, impress, and make a difference.
              </p>
            </div>

            <div className="mt-10 pt-8 border-t border-border/50">
              <p className="text-xl font-semibold text-foreground mb-6">
                Lets work together on your next Project. Contact Me Here
              </p>
              
              <div className="flex flex-wrap gap-4">
                <Button 
                  size="lg" 
                  className="bg-[#25D366] hover:bg-[#20BA5A] text-white shadow-glow group"
                  asChild
                >
                  <a href="https://wa.me/2349017699177?text=Hello%20Smart!" target="_blank" rel="noopener noreferrer">
                    <MessageSquare className="mr-2" size={20} />
                    WhatsApp me
                  </a>
                </Button>
                
                <Button 
                  size="lg" 
                  variant="outline"
                  className="border-primary/50 hover:bg-primary/10"
                  asChild
                >
                  <a href="/resume.docx" download>
                    Download Resume
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
