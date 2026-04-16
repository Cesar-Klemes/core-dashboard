export default function AnalyticsPage() {
  return (
    <section className="flex flex-1 flex-col gap-4 p-6">
      <div className="rounded-3xl border border-border/70 bg-card/70 p-6 shadow-sm backdrop-blur">
        <div className="space-y-2">
          <p className="text-sm font-medium text-primary">Analytics</p>
          <h1 className="text-3xl font-semibold tracking-tight">Visao geral</h1>
          <p className="max-w-2xl text-sm text-muted-foreground">
            Esta area pode receber metricas, graficos e leituras rapidas do
            negocio.
          </p>
        </div>
      </div>

      <div className="rounded-2xl border border-dashed border-border/70 bg-card/80 p-6 text-sm text-muted-foreground shadow-sm">
        Aqui entram os indicadores que merecem estar sempre ao alcance.
      </div>
    </section>
  );
}
