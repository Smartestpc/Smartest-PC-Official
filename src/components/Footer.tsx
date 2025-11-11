import { Heart } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="relative py-12 border-t border-border/50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto text-center space-y-6">
          <div className="space-y-2">
            <h3 className="text-2xl font-bold text-gradient">Smartest PC</h3>
            <p className="text-muted-foreground">Official Smartelyte</p>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
            <a href="#home" className="hover:text-primary transition-colors">Home</a>
            <a href="#about" className="hover:text-primary transition-colors">About</a>
            <a href="#skills" className="hover:text-primary transition-colors">Skills</a>
            <a href="#projects" className="hover:text-primary transition-colors">Projects</a>
            <a href="#testimonials" className="hover:text-primary transition-colors">Testimonials</a>
            <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
          </div>

          <div className="pt-6 border-t border-border/50">
            <p className="text-sm text-muted-foreground flex items-center justify-center gap-2">
              © {new Date().getFullYear()} Smartest PC. Crafted with <Heart className="text-red-500 fill-red-500" size={16} /> by Official Smartelyte
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
