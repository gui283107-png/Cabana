const fusoDaCabana = "America/Sao_Paulo";
const dataNoBrasil = new Intl.DateTimeFormat("pt-BR", {
  timeZone: "UTC",
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
});

function diaDaCabana(agora) {
  const partes = new Intl.DateTimeFormat("en", {
    timeZone: fusoDaCabana, year: "numeric", month: "numeric", day: "numeric",
  }).formatToParts(agora);
  const campo = (nome) => Number(partes.find(({ type }) => type === nome).value);
  return new Date(Date.UTC(campo("year"), campo("month") - 1, campo("day")));
}

function semanaDaCabana(agora) {
  const segunda = diaDaCabana(agora);
  segunda.setUTCDate(segunda.getUTCDate() - (segunda.getUTCDay() + 6) % 7);
  const domingo = new Date(segunda);
  domingo.setUTCDate(domingo.getUTCDate() + 6);
  return [segunda, domingo].map((dia) => dia.toISOString().slice(0, 10));
}

function selecionarEventos(somenteSemana, agora) {
  const ordenados = [...eventosDaCabana]
    .sort((a, b) => (a.data + (a.hora || "")).localeCompare(b.data + (b.hora || "")));
  if (!somenteSemana) return ordenados;

  const hoje = diaDaCabana(agora).toISOString().slice(0, 10);
  const [, domingo] = semanaDaCabana(agora);
  return ordenados
    .filter(({ data, exibirNoBanner }) => data >= hoje && data <= domingo && exibirNoBanner !== false)
    .slice(0, 1);
}

function preencherAgenda() {
  const painel = document.querySelector("[data-agenda]");
  if (!painel) return;
  const somenteSemana = painel.dataset.agenda === "semana";
  const eventos = selecionarEventos(somenteSemana, new Date());
  if (!eventos.length) return;

  const lista = document.createElement("ul");
  lista.className = "agenda-eventos";
  for (const { data, hora, titulo } of eventos) {
    const item = document.createElement("li");
    const nome = document.createElement("strong");
    const horario = document.createElement("time");
    nome.textContent = titulo;
    horario.dateTime = hora ? data + "T" + hora : data;
    horario.textContent = dataNoBrasil.format(new Date(data + "T00:00:00Z")) + (hora ? " às " + hora : "");
    if (somenteSemana) {
      const selo = document.createElement("span");
      selo.className = "agenda-data";
      selo.setAttribute("aria-hidden", "true");
      const dia = document.createElement("span");
      dia.textContent = data.slice(8, 10);
      const mes = document.createElement("span");
      mes.textContent = new Intl.DateTimeFormat("pt-BR", { month: "short", timeZone: "UTC" })
        .format(new Date(data + "T00:00:00Z")).replace(".", "");
      selo.append(dia, mes);
      const detalhes = document.createElement("div");
      detalhes.append(nome, horario);
      item.append(selo, detalhes);
    } else {
      item.append(nome, horario);
    }
    lista.append(item);
  }
  painel.replaceChildren(lista);
}

preencherAgenda();
