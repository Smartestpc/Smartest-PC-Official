export const Skills = () => {
  const skills = [
    { name: 'HTML', level: 95 },
    { name: 'CSS', level: 90 },
    { name: 'JAVASCRIPT', level: 85 },
    { name: 'REACT', level: 80 },
    { name: 'NODE.JS', level: 75 },
    { name: 'FIGMA', level: 85 },
    { name: 'C++', level: 70 },
    { name: 'PYTHON', level: 75 },
  ];

  return (
    <section id="skills" className="py-20 md:py-32 relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10">
        <h2 className="text-4xl md:text-6xl font-bold text-center mb-16 text-gradient animate-fade-up">
          My Skills
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {skills.map((skill, index) => (
            <div 
              key={skill.name}
              className={`glass rounded-2xl p-6 card-3d shadow-glow animate-fade-up delay-${index * 100}`}
            >
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-foreground">{skill.name}</h3>
                
                <div className="relative h-2 bg-secondary rounded-full overflow-hidden">
                  <div 
                    className="absolute top-0 left-0 h-full bg-gradient-to-r from-primary to-blue-bright rounded-full transition-all duration-1000 ease-out"
                    style={{ 
                      width: `${skill.level}%`,
                      animationDelay: `${index * 100}ms`
                    }}
                  />
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Proficiency</span>
                  <span className="text-sm font-semibold text-primary">{skill.level}%</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
