import { Link } from 'react-router-dom';
import { ArrowRight, Download, Github, Linkedin, Code2, Database, Blocks } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Layout } from '@/components/Layout';
import { useTypingEffect } from '@/hooks/useTypingEffect';

const roles = ['Software Developer', 'Vue.js Enthusiast', 'Spring Boot Expert', 'Blockchain Builder'];

const Index = () => {
  const typedText = useTypingEffect(roles, 80, 40, 2000);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-primary/5" />
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }} />

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-8 animate-fade-in">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              Available for opportunities
            </div>

            {/* Main Heading */}
            <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold mb-6 animate-fade-in" style={{ animationDelay: '0.1s' }}>
              Hi, I'm{' '}
              <span className="text-gradient">Gladness Rutaihwa</span>
            </h1>

            {/* Typing Effect */}
            <div className="h-12 md:h-16 flex items-center justify-center mb-6 animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <span className="font-display text-2xl md:text-4xl text-muted-foreground">
                {typedText}
                <span className="inline-block w-0.5 h-8 md:h-10 bg-primary ml-1 animate-pulse" />
              </span>
            </div>

            {/* Description */}
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-fade-in" style={{ animationDelay: '0.3s' }}>
              I craft scalable web applications and decentralized solutions using modern technologies. 
              Passionate about building beautiful interfaces and robust backend systems.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-fade-in" style={{ animationDelay: '0.4s' }}>
              <Button variant="hero" size="xl" asChild>
                <Link to="/projects">
                  View Projects
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
              <Button variant="heroOutline" size="xl">
                <Download className="w-5 h-5" />
                Download CV
              </Button>
            </div>

            {/* Social Links */}
            <div className="flex items-center justify-center gap-4 animate-fade-in" style={{ animationDelay: '0.5s' }}>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-card border border-border hover:border-primary hover:text-primary transition-all duration-300"
              >
                <Github className="w-6 h-6" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-card border border-border hover:border-primary hover:text-primary transition-all duration-300"
              >
                <Linkedin className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center p-2">
            <div className="w-1.5 h-3 rounded-full bg-primary" />
          </div>
        </div>
      </section>

      {/* Quick Overview */}
      <section className="py-20 bg-card/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Code2,
                title: 'Frontend',
                description: 'Vue.js, JavaScript, HTML5, Tailwind CSS',
                color: 'bg-blue-500/10 text-blue-500',
              },
              {
                icon: Database,
                title: 'Backend',
                description: 'Spring Boot, Java, REST APIs, Microservices',
                color: 'bg-green-500/10 text-green-500',
              },
              {
                icon: Blocks,
                title: 'Blockchain',
                description: 'Solidity, Smart Contracts, Web3, DeFi',
                color: 'bg-purple-500/10 text-purple-500',
              },
            ].map((item, index) => (
              <div
                key={item.title}
                className="group p-8 rounded-2xl border border-border bg-card hover:border-primary/50 transition-all duration-500 hover:shadow-lg animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 ${item.color}`}>
                  <item.icon className="w-7 h-7" />
                </div>
                <h3 className="font-display text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button variant="outline" size="lg" asChild>
              <Link to="/about">
                Learn More About Me
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
