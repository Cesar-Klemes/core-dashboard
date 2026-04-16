export default function SettingsPage() {
  return (
    <section className="flex flex-1 flex-col gap-4 p-6">
      <div className="rounded-3xl border border-border/70 bg-card/70 p-6 shadow-sm backdrop-blur">
        <div className="space-y-2">
          <p className="text-sm font-medium text-primary">Configuracoes</p>
          <h1 className="text-3xl font-semibold tracking-tight">Preferencias</h1>
          <p className="max-w-2xl text-sm text-muted-foreground">
            Este espaco pode concentrar ajustes da conta e parametros do sistema.
          </p>
        </div>
      </div>

      <div className="rounded-2xl border border-dashed border-border/70 bg-card/80 p-6 text-sm text-muted-foreground shadow-sm">
        Quando a aplicacao crescer, as configuracoes costumam comecar por aqui.
      </div>
    </section>
  );
}
