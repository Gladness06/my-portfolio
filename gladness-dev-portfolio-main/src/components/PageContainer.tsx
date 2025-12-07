import { ReactNode } from 'react';

interface PageContainerProps {
  children: ReactNode;
  className?: string;
}

export const PageContainer = ({ children, className = '' }: PageContainerProps) => {
  return (
    <main className={`min-h-screen pt-20 pb-16 ${className}`}>
      <div className="container mx-auto px-4">{children}</div>
    </main>
  );
};
