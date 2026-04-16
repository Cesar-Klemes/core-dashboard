export default function Home() {
  return (
    <section className="flex flex-1 flex-col gap-6 p-6">
      <div className="rounded-3xl border border-border/70 bg-card/70 p-6 shadow-sm backdrop-blur">
        <div className="space-y-2">
          <p className="text-sm font-medium text-primary">Visao geral</p>
          <h1 className="text-3xl font-semibold tracking-tight">
            Painel inicial
          </h1>
          <p className="max-w-2xl text-sm text-muted-foreground">
            A base da aplicacao ja esta montada, com navegacao lateral, troca
            de tema e espaco para os primeiros modulos.
          </p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <article className="rounded-2xl border border-border/70 bg-card/80 p-5 shadow-sm">
          <p className="text-sm text-muted-foreground">Navegacao</p>
          <h2 className="mt-2 text-lg font-semibold">Sidebar responsiva</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            No desktop ela recolhe para icones. No mobile, abre como painel.
          </p>
        </article>
        <article className="rounded-2xl border border-border/70 bg-card/80 p-5 shadow-sm">
          <p className="text-sm text-muted-foreground">Shell</p>
          <h2 className="mt-2 text-lg font-semibold">Layout compartilhado</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Cabecalho, sidebar e tema ficam consistentes em todas as telas.
          </p>
        </article>
        <article className="rounded-2xl border border-border/70 bg-card/80 p-5 shadow-sm">
          <p className="text-sm text-muted-foreground">Proximos passos</p>
          <h2 className="mt-2 text-lg font-semibold">Dar forma ao produto</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Agora faz sentido trocar estes blocos pelos modulos e dados reais.
          </p>
        </article>
      </div>
    </section>
  );
}
