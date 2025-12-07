import { Layout } from '@/components/Layout';
import { PageContainer } from '@/components/PageContainer';
import { SectionHeading } from '@/components/SectionHeading';
import { ExperienceCard } from '@/components/ExperienceCard';
import experienceData from '@/data/experience.json';

const Experience = () => {
  return (
    <Layout>
      <PageContainer>
        <div className="max-w-5xl mx-auto">
          <SectionHeading
            title="Work Experience"
            subtitle="My professional journey and career highlights"
          />

          <div className="space-y-12 mt-16">
            {experienceData.experience.map((exp, index) => (
              <ExperienceCard
                key={exp.id}
                company={exp.company}
                role={exp.role}
                period={exp.period}
                description={exp.description}
                responsibilities={exp.responsibilities}
                technologies={exp.technologies}
                index={index}
                isLast={index === experienceData.experience.length - 1}
              />
            ))}
          </div>

          {/* Education Section */}
          <section className="mt-20">
            <SectionHeading
              title="Education"
              subtitle="Academic background and certifications"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
              {[
                {
                  degree: 'Bachelor of Computer Science',
                  institution: 'University of Technology',
                  year: '2015 - 2019',
                  description: 'Focused on software engineering and distributed systems',
                },
                {
                  degree: 'Blockchain Developer Certification',
                  institution: 'Ethereum Foundation',
                  year: '2021',
                  description: 'Advanced smart contract development and security',
                },
              ].map((edu) => (
                <div
                  key={edu.degree}
                  className="p-6 rounded-xl border border-border bg-card hover:border-primary/50 transition-all"
                >
                  <span className="text-sm text-primary font-medium">{edu.year}</span>
                  <h3 className="font-display text-lg font-semibold mt-2 mb-1">{edu.degree}</h3>
                  <p className="text-muted-foreground text-sm mb-2">{edu.institution}</p>
                  <p className="text-sm text-muted-foreground">{edu.description}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </PageContainer>
    </Layout>
  );
};

export default Experience;
