import { useState } from 'react';
import { Layout } from '@/components/Layout';
import { PageContainer } from '@/components/PageContainer';
import { SectionHeading } from '@/components/SectionHeading';
import { ProjectCard } from '@/components/ProjectCard';
import { cn } from '@/lib/utils';
import projectsData from '@/data/projects.json';

const categories = [
  { id: 'all', label: 'All Projects' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend' },
  { id: 'blockchain', label: 'Blockchain' },
];

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredProjects = projectsData.projects.filter(
    (project) => activeCategory === 'all' || project.category === activeCategory
  );

  return (
    <Layout>
      <PageContainer>
        <div className="max-w-6xl mx-auto">
          <SectionHeading
            title="My Projects"
            subtitle="A showcase of my work across different domains"
          />

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={cn(
                  "px-5 py-2.5 rounded-lg text-sm font-medium transition-all duration-300",
                  activeCategory === category.id
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                    : "bg-card border border-border text-muted-foreground hover:text-foreground hover:border-primary/50"
                )}
              >
                {category.label}
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                title={project.title}
                description={project.description}
                category={project.category}
                technologies={project.technologies}
                image={project.image}
                github={project.github}
                demo={project.demo}
                contractAddress={project.contractAddress}
                index={index}
              />
            ))}
          </div>

          {/* Smart Contracts Section */}
          <section className="mt-20">
            <SectionHeading
              title="Smart Contracts"
              subtitle="Deployed contracts on various networks"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  name: 'DeFi Lending Protocol',
                  network: 'Ethereum Mainnet',
                  address: '0x1234567890abcdef1234567890abcdef12345678',
                  status: 'Active',
                },
                {
                  name: 'NFT Marketplace',
                  network: 'Polygon',
                  address: '0xabcdef1234567890abcdef1234567890abcdef12',
                  status: 'Active',
                },
              ].map((contract) => (
                <div
                  key={contract.name}
                  className="p-6 rounded-xl border border-border bg-card hover:border-primary/50 transition-all"
                >
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-display font-semibold">{contract.name}</h3>
                    <span className="px-2 py-1 text-xs rounded-full bg-green-500/10 text-green-500">
                      {contract.status}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{contract.network}</p>
                  <code className="text-xs font-mono text-primary bg-primary/10 px-3 py-2 rounded-lg block truncate">
                    {contract.address}
                  </code>
                </div>
              ))}
            </div>
          </section>
        </div>
      </PageContainer>
    </Layout>
  );
};

export default Projects;
