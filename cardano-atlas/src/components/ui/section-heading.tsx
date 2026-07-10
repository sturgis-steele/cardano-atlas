import { Badge } from "@/components/ui/badge";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
};

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="max-w-3xl">
      {eyebrow ? <Badge tone="blue">{eyebrow}</Badge> : null}
      <h2 className="mt-4 text-2xl font-semibold tracking-normal text-foreground md:text-3xl">{title}</h2>
      {description ? <p className="mt-3 text-sm leading-6 text-muted-foreground md:text-base">{description}</p> : null}
    </div>
  );
}
