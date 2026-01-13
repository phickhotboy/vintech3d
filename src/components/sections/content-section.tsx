import { cn } from "@/lib/utils";

type ContentSectionProps = {
  id: string;
  title: string;
  children: React.ReactNode;
  className?: string;
};

export default function ContentSection({ id, title, children, className }: ContentSectionProps) {
  return (
    <section id={id} className={cn("py-20 sm:py-28", className)}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="font-headline text-3xl sm:text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            {title}
          </h2>
          <div className="mt-10">
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
