export default function ProjectsPage() {
  return (
    <section className="flex flex-1 flex-col gap-4 p-6">
      <div className="rounded-3xl border border-border/70 bg-card/70 p-6 shadow-sm backdrop-blur">
        <div className="space-y-2">
          <p className="text-sm font-medium text-primary">Projetos</p>
          <h1 className="text-3xl font-semibold tracking-tight">Acompanhamento</h1>
          <p className="max-w-2xl text-sm text-muted-foreground">
            Um bom lugar para organizar iniciativas, prazos e responsaveis.
          </p>
        </div>
      </div>

      <div className="rounded-2xl border border-dashed border-border/70 bg-card/80 p-6 text-sm text-muted-foreground shadow-sm">
        Esta tela pode virar a visao principal do trabalho em andamento.
      </div>
    </section>
  );
}
