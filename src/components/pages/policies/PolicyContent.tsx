interface PolicyContentProps {
  sections: { id: string; title: string; content: string }[];
}

export function PolicyContent({ sections }: PolicyContentProps) {
  return (
    <div className="prose prose-lg prose-primary max-w-none">
      {sections.map((section) => (
        <div key={section.id} id={section.id} className="scroll-mt-32 mb-16 space-y-6">
          <h2 className="font-heading text-3xl font-bold text-foreground">{section.title}</h2>
          <p className="text-muted-foreground leading-relaxed font-medium">
            {section.content}
          </p>
        </div>
      ))}
    </div>
  );
}
