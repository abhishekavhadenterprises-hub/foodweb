interface PolicyTOCProps {
  sections: { id: string; title: string }[];
}

export function PolicyTOC({ sections }: PolicyTOCProps) {
  return (
    <div className="p-8 bg-background border border-border rounded-[32px] space-y-4">
      <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Jump to Section</p>
      <div className="flex flex-wrap gap-4">
        {sections.map((section) => (
          <a 
            key={section.id} 
            href={`#${section.id}`}
            className="px-5 py-2 rounded-full bg-muted/50 text-xs font-bold text-foreground hover:bg-primary hover:text-white transition-all border border-border"
          >
            {section.title}
          </a>
        ))}
      </div>
    </div>
  );
}
