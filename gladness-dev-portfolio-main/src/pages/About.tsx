import { Code2, Database, Blocks, Wrench, User } from 'lucide-react';
import { Layout } from '@/components/Layout';
import { PageContainer } from '@/components/PageContainer';
import { SectionHeading } from '@/components/SectionHeading';
import { SkillCard } from '@/components/SkillCard';

const skills = [
  {
    title: 'Frontend Development',
    icon: Code2,
    color: 'bg-blue-500/10 text-blue-500',
    skills: ['Vue.js', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Pinia', 'Vuex'],
  },
  {
    title: 'Backend Development',
    icon: Database,
    color: 'bg-green-500/10 text-green-500',
    skills: ['Spring Boot', 'Java', 'REST APIs', 'Microservices', 'PostgreSQL', 'MongoDB', 'Redis', 'Kafka'],
  },
  {
    title: 'Blockchain Development',
    icon: Blocks,
    color: 'bg-purple-500/10 text-purple-500',
    skills: ['Solidity', 'Smart Contracts', 'Web3.js', 'Ethers.js', 'Hardhat', 'IPFS', 'DeFi', 'NFTs'],
  },
  {
    title: 'Tools & DevOps',
    icon: Wrench,
    color: 'bg-orange-500/10 text-orange-500',
    skills: ['Git', 'Docker', 'Kubernetes', 'AWS', 'CI/CD', 'Postman', 'Figma', 'Linux'],
  },
];

const About = () => {
  return (
    <Layout>
      <PageContainer>
        <div className="max-w-6xl mx-auto">
          {/* Hero Section */}
          <section className="py-12">
            <SectionHeading
              title="About Me"
              subtitle="Passionate about building scalable applications and decentralized solutions"
            />

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start mt-12">
              {/* Photo */}
              <div className="lg:col-span-2 animate-slide-in-left">
                <div className="relative">
                  <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center overflow-hidden border border-border">
                    <div className="w-32 h-32 rounded-full bg-primary/10 flex items-center justify-center">
                      <User className="w-16 h-16 text-primary" />
                    </div>
                  </div>
                  {/* Decorative Elements */}
                  <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-primary/10 rounded-xl -z-10" />
                  <div className="absolute -top-4 -left-4 w-16 h-16 bg-accent/10 rounded-xl -z-10" />
                </div>
              </div>

              {/* Bio */}
              <div className="lg:col-span-3 animate-slide-in-right">
                <h3 className="font-display text-2xl font-semibold mb-4">
                  Hello, I'm <span className="text-gradient">Gladness Rutaihwa</span>
                </h3>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    I'm a Software Developer with a passion for creating elegant solutions to complex problems. 
                    With expertise spanning frontend, backend, and blockchain development, I bring a unique 
                    full-stack perspective to every project I work on.
                  </p>
                  <p>
                    My journey in tech started with a fascination for how things work under the hood. 
                    Today, I specialize in building scalable distributed systems, decentralized applications, 
                    and beautiful, intuitive user interfaces that make technology accessible to everyone.
                  </p>
                  <p>
                    When I'm not coding, you'll find me exploring the latest developments in Web3, 
                    contributing to open-source projects, or mentoring aspiring developers. I believe 
                    in continuous learning and staying at the forefront of technology.
                  </p>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-3 gap-4 mt-8">
                  {[
                    { value: '4+', label: 'Years Experience' },
                    { value: '50+', label: 'Projects Completed' },
                    { value: '20+', label: 'Happy Clients' },
                  ].map((stat) => (
                    <div key={stat.label} className="text-center p-4 rounded-xl bg-card border border-border">
                      <div className="font-display text-2xl font-bold text-primary">{stat.value}</div>
                      <div className="text-sm text-muted-foreground">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Skills Section */}
          <section className="py-16">
            <SectionHeading
              title="Skills & Expertise"
              subtitle="Technologies and tools I work with"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {skills.map((skill, index) => (
                <SkillCard key={skill.title} {...skill} index={index} />
              ))}
            </div>
          </section>
        </div>
      </PageContainer>
    </Layout>
  );
};

export default About;
