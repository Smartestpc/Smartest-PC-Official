import { Mail, MessageSquare, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const Contact = () => {
  return (
    <section id="contact" className="py-20 md:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-t from-background via-secondary/20 to-background" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-bold mb-6 text-gradient animate-fade-up">
            Contact Me
          </h2>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-12 animate-fade-up delay-100">
            Feel free to Message me, Just send me a DM
          </p>

          <div className="glass rounded-3xl p-8 md:p-12 shadow-glow animate-fade-up delay-200">
            <div className="grid md:grid-cols-3 gap-8 mb-10">
              <div className="flex flex-col items-center text-center space-y-3">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <MessageSquare className="text-primary" size={28} />
                </div>
                <h3 className="font-semibold text-foreground">WhatsApp</h3>
                <p className="text-sm text-muted-foreground hover:text-primary transition-colors">+234 901 769 9177</p>
              </div>

              <div className="flex flex-col items-center text-center space-y-3">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <Mail className="text-primary" size={28} />
                </div>
                <h3 className="font-semibold text-foreground">Email</h3>
                <p className="text-sm text-muted-foreground">
                  <a 
                  href="mailto:smartmunachi79@gmail.com"
                  className="hover:text-primary transition-colors"
                >
                  smartmunachi79@gmail.com
                </a>
                </p>
              </div>

              <div className="flex flex-col items-center text-center space-y-3">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <MapPin className="text-primary" size={28} />
                </div>
                <h3 className="font-semibold text-foreground">Location</h3>
                <p className="text-sm text-muted-foreground hover:text-primary transition-colors">Lagos, Nigeria</p>
              </div>
            </div>

            <Button 
              size="lg" 
              className="bg-[#25D366] hover:bg-[#20BA5A] text-white shadow-glow-intense animate-pulse-glow text-lg px-8"
              asChild
            >
              <a href="https://wa.me/2349017699177?text=Hello%20Smart!" target="_blank" rel="noopener noreferrer">
                <MessageSquare className="mr-2" size={24} />
                DM me on WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
