import { cn } from '@/lib/utils';
import { LucideIcon } from 'lucide-react';

interface SkillCardProps {
  title: string;
  skills: string[];
  icon: LucideIcon;
  color: string;
  index: number;
}

export const SkillCard = ({ title, skills, icon: Icon, color, index }: SkillCardProps) => {
  return (
    <div
      className="group p-6 rounded-xl border border-border bg-card hover:border-primary/50 transition-all duration-500 hover:shadow-lg"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className={cn("w-12 h-12 rounded-lg flex items-center justify-center mb-4", color)}>
        <Icon className="w-6 h-6" />
      </div>
      <h3 className="font-display text-lg font-semibold mb-3">{title}</h3>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <span
            key={skill}
            className="px-3 py-1.5 text-sm bg-secondary rounded-lg text-secondary-foreground hover:bg-primary/10 hover:text-primary transition-colors cursor-default"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
};
