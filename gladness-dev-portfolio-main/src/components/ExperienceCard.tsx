import { Briefcase } from 'lucide-react';

interface ExperienceCardProps {
  company: string;
  role: string;
  period: string;
  description: string;
  responsibilities: string[];
  technologies: string[];
  index: number;
  isLast: boolean;
}

export const ExperienceCard = ({
  company,
  role,
  period,
  description,
  responsibilities,
  technologies,
  index,
  isLast,
}: ExperienceCardProps) => {
  return (
    <div className="relative pl-8 md:pl-0">
      {/* Timeline Line */}
      {!isLast && (
        <div className="absolute left-[11px] md:left-1/2 md:-translate-x-1/2 top-12 bottom-0 w-0.5 bg-border" />
      )}

      <div
        className={`flex flex-col md:flex-row gap-6 ${
          index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
        }`}
        style={{ animationDelay: `${index * 150}ms` }}
      >
        {/* Timeline Dot */}
        <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 top-0 z-10">
          <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center glow">
            <Briefcase className="w-3 h-3 text-primary-foreground" />
          </div>
        </div>

        {/* Content Card */}
        <div className={`md:w-[calc(50%-2rem)] ${index % 2 === 0 ? 'md:pr-8' : 'md:pl-8'}`}>
          <div className="group p-6 rounded-xl border border-border bg-card hover:border-primary/50 transition-all duration-500 hover:shadow-lg">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <span className="text-sm text-primary font-medium">{period}</span>
              <span className="px-3 py-1 text-xs rounded-full bg-secondary text-secondary-foreground">
                {company}
              </span>
            </div>

            <h3 className="font-display text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
              {role}
            </h3>
            <p className="text-muted-foreground text-sm mb-4">{description}</p>

            <ul className="space-y-2 mb-4">
              {responsibilities.slice(0, 3).map((item, i) => (
                <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-2">
              {technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-1 text-xs font-medium bg-primary/10 text-primary rounded-md"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Spacer for timeline alignment */}
        <div className="hidden md:block md:w-[calc(50%-2rem)]" />
      </div>
    </div>
  );
};
