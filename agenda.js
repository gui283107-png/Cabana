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

function exibirAgendaMensal(painel, eventos) {
  const meses = new Map();
  const mesAbreviado = new Intl.DateTimeFormat("pt-BR", { timeZone: "UTC", month: "short" });
  for (const evento of eventos) {
    const mes = evento.data.slice(0, 7);
    if (!meses.has(mes)) meses.set(mes, []);
    meses.get(mes).push(evento);
  }

  const cartazes = document.createDocumentFragment();
  for (const [mes, dias] of meses) {
    const cartaz = document.createElement("section");
    cartaz.className = "agenda-mensal-cartaz";
    const topo = document.createElement("div");
    topo.className = "agenda-mensal-topo";
    const logo = document.createElement("img");
    logo.src = "cpma.webp";
    logo.alt = "";
    logo.width = 64;
    logo.height = 64;
    const titulo = document.createElement("h2");
    const nomeMes = document.createElement("strong");
    nomeMes.textContent = mesAbreviado.format(new Date(mes + "-01T00:00:00Z")).replace(".", "");
    const ano = document.createElement("small");
    ano.textContent = mes.slice(0, 4);
    titulo.append("Agenda / ", nomeMes, ano);
    topo.append(logo, titulo);
    const lista = document.createElement("ul");
    lista.className = "agenda-mensal-lista";

    for (const { data, hora, titulo, orientacao } of dias) {
      const item = document.createElement("li");
      const selo = document.createElement("time");
      selo.dateTime = hora ? data + "T" + hora : data;
      selo.setAttribute("aria-label", dataNoBrasil.format(new Date(data + "T00:00:00Z")) + (hora ? " às " + hora : ""));
      const dia = document.createElement("span");
      dia.textContent = data.slice(8);
      selo.append(dia);
      if (hora) {
        const horario = document.createElement("small");
        horario.textContent = hora.replace(":00", "h");
        selo.append(horario);
      }
      const detalhes = document.createElement("div");
      const nome = document.createElement("strong");
      nome.textContent = titulo;
      detalhes.append(nome);
      if (orientacao) {
        const nota = document.createElement("p");
        nota.textContent = orientacao;
        detalhes.append(nota);
      }
      item.append(selo, detalhes);
      lista.append(item);
    }
    cartaz.append(topo, lista);
    cartazes.append(cartaz);
  }
  painel.replaceChildren(cartazes);
}

function preencherAgenda() {
  const painel = document.querySelector("[data-agenda]");
  if (!painel) return;
  const somenteSemana = painel.dataset.agenda === "semana";
  const eventos = selecionarEventos(somenteSemana, new Date());
  if (!eventos.length) return;
  if (!somenteSemana) {
    exibirAgendaMensal(painel, eventos);
    return;
  }

  const lista = document.createElement("ul");
  lista.className = "agenda-eventos";
  for (const { data, hora, titulo, orientacao, cartaz, chamada, destaque } of eventos) {
    const item = document.createElement("li");
    const nome = document.createElement("strong");
    const horario = document.createElement("time");
    nome.textContent = titulo;
    horario.dateTime = hora ? data + "T" + hora : data;
    horario.textContent = dataNoBrasil.format(new Date(data + "T00:00:00Z")) + (hora ? " às " + hora : "");
    if (cartaz) {
      item.className = "agenda-evento-cartaz";
      const foto = document.createElement("img");
      foto.className = "agenda-cartaz-foto";
      foto.src = cartaz;
      foto.alt = "Pai Miguel com cachimbo diante do altar";
      foto.loading = "lazy";
      const detalhes = document.createElement("div");
      detalhes.className = "agenda-cartaz-texto";
      if (chamada && destaque) {
        const prefixo = document.createElement("span");
        prefixo.textContent = chamada;
        const principal = document.createElement("b");
        principal.textContent = destaque;
        nome.replaceChildren(prefixo, principal);
      }
      const dataCartaz = new Intl.DateTimeFormat("pt-BR", {
        day: "numeric", month: "short", timeZone: "UTC",
      }).format(new Date(data + "T00:00:00Z")).replace(".", "");
      horario.textContent = dataCartaz + (hora ? " às " + hora.replace(":00", "h") : "");
      detalhes.append(nome, horario);
      if (orientacao) {
        const aviso = document.createElement("p");
        aviso.textContent = orientacao;
        detalhes.append(aviso);
      }
      item.append(foto, detalhes);
    } else {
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
    }
    lista.append(item);
  }
  painel.replaceChildren(lista);
}

preencherAgenda();
