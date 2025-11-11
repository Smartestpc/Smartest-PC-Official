import { Quote } from 'lucide-react';

export const Testimonials = () => {
  const testimonials = [
    {
      name: 'Kakes David',
      text: 'Smart is crazy good at what he does. Every project with him turns out amazing.'
    },
    {
      name: 'Udo Ibem',
      text: 'Working with Smart is stress-free. He just understands the job and delivers top-quality results.'
    },
    {
      name: 'Mr Obanla',
      text: "Smart isn't just talented, he's passionate. You can see the effort and love he puts in."
    },
    {
      name: 'Adelana Boluwatife',
      text: "Smart always brings fresh ideas and perfect execution. He's the guy you want on your team."
    }
  ];

  return (
    <section id="testimonials" className="py-20 md:py-32 relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-bright/10 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10">
        <h2 className="text-4xl md:text-6xl font-bold text-center mb-16 text-gradient animate-fade-up">
          testimonials
        </h2>

        <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div 
              key={testimonial.name}
              className={`glass rounded-3xl p-8 card-3d shadow-glow animate-fade-up delay-${index * 100}`}
            >
              <Quote className="text-primary mb-4" size={40} />
              
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                "{testimonial.text}"
              </p>
              
              <div className="pt-4 border-t border-border/50">
                <p className="text-xl font-bold text-foreground">{testimonial.name}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
