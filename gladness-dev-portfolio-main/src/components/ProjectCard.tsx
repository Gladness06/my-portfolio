import { ExternalLink, Github, FileCode2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface ProjectCardProps {
  title: string;
  description: string;
  category: string;
  technologies: string[];
  image: string;
  github: string;
  demo: string;
  contractAddress?: string;
  index: number;
}

const categoryColors: Record<string, string> = {
  frontend: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
  backend: 'bg-green-500/10 text-green-500 border-green-500/20',
  blockchain: 'bg-purple-500/10 text-purple-500 border-purple-500/20',
};

export const ProjectCard = ({
  title,
  description,
  category,
  technologies,
  github,
  demo,
  contractAddress,
  index,
}: ProjectCardProps) => {
  return (
    <div
      className="group relative overflow-hidden rounded-xl border border-border bg-card hover:border-primary/50 transition-all duration-500 hover:shadow-lg hover:shadow-primary/5"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="relative p-6">
        {/* Category Badge */}
        <div className="flex items-center justify-between mb-4">
          <span
            className={cn(
              "px-3 py-1 text-xs font-medium rounded-full border capitalize",
              categoryColors[category]
            )}
          >
            {category}
          </span>
          {contractAddress && (
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <FileCode2 className="w-3 h-3" />
              <span className="font-mono">{contractAddress}</span>
            </div>
          )}
        </div>

        {/* Title & Description */}
        <h3 className="font-display text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
          {title}
        </h3>
        <p className="text-muted-foreground text-sm leading-relaxed mb-4">
          {description}
        </p>

        {/* Technologies */}
        <div className="flex flex-wrap gap-2 mb-6">
          {technologies.map((tech) => (
            <span
              key={tech}
              className="px-2 py-1 text-xs font-medium bg-secondary rounded-md text-secondary-foreground"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <Button variant="outline" size="sm" asChild className="flex-1">
            <a href={github} target="_blank" rel="noopener noreferrer">
              <Github className="w-4 h-4" />
              Code
            </a>
          </Button>
          <Button variant="default" size="sm" asChild className="flex-1">
            <a href={demo} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="w-4 h-4" />
              Demo
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
};
