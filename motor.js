/*
  Motor de cálculo do Simulador de mérito. Não precisa editar este arquivo:
  números e regras ficam em parametros.js; dados e cenários em meus-dados.js.
*/
(function (global) {
  "use strict";

  var DIA = 86400000;
  function dt(s) { var p = String(s).split("-"); return Date.UTC(+p[0], +p[1] - 1, +p[2]); }
  function dias(a, b) { return Math.round((b - a) / DIA); }
  function r3(x) { return Math.round(x * 1000) / 1000; }
  function nf(x) { return String(r3(x)).replace(".", ","); }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }

  // "por ano ou fração superior a 180 dias"
  function periodos(nDias, fracao) {
    if (nDias <= 0) return 0;
    var anos = Math.floor(nDias / 365);
    var resto = nDias - anos * 365;
    return anos + (resto > fracao ? 1 : 0);
  }

  function pontosIdioma(P, perfil) {
    var n = String(perfil).split("").map(Number);
    if (n.length !== 4 || n.some(isNaN)) return 0;
    if (n.every(function (x) { return x === 4; })) return P.idiomas.todosNivel4.valor;
    if (n.every(function (x) { return x >= 2; })) return P.idiomas.todosNivel2a4.valor;
    if (n[1] === 1 && [n[0], n[2], n[3]].every(function (x) { return x >= 2; })) return P.idiomas.oralNivel1.valor;
    return 0;
  }

  function fechoDoAno(P, ano) { return dt(ano + "-" + P.diaMesFecho.valor); }

  // Calcula a FVM de um cenário numa data de encerramento das alterações.
  function calcular(P, D, cen, fecho, opcoes) {
    opcoes = opcoes || {};
    var S = D.situacaoAtual;
    var dForm = dt(D.dataFormacao);
    var anoFecho = new Date(fecho).getUTCFullYear();
    var c = {};
    var avisos = [];

    // Cursos
    var formacao = Math.min(S.formacaoNota * P.cursos.formacaoMultiplicador.valor, P.cursos.formacaoMultiplicador.teto);
    var lanc = S.especializacoesLancadas.reduce(function (s, e) { return s + e.pontos; }, 0);
    var novas = (cen.especializacoesNovas || []).filter(function (e) { return dt(e.data) <= fecho; }).length * P.cursos.especializacao.valor;
    var esp = P.cursos.especializacao.aplicarTeto === false ? lanc + novas : lanc + Math.max(0, Math.min(novas, P.cursos.especializacao.teto - lanc));
    var esao = 0, pos = 0;
    if (dt(D.esao.conclusao) <= fecho) {
      esao = Math.min(cen.esaoNota * P.cursos.aperfeicoamentoMultiplicador.valor, P.cursos.aperfeicoamentoMultiplicador.teto);
      if (cen.esaoPos === "lato") pos = P.cursos.posLatoEsAO.valor;
      if (cen.esaoPos === "mestrado") pos = P.cursos.mestradoEsAO.valor;
    }
    c.cursos = { pts: formacao + esp + esao + pos, det: "formação " + nf(formacao) + " + especialização " + nf(esp) + (esao ? " + EsAO " + nf(esao) + (pos ? " + pós-graduação " + pos : "") : "") };

    // Idiomas
    var ids = S.idiomas.concat(cen.idiomasNovos || []).filter(function (i) { return dt(i.data) <= fecho; })
      .map(function (i) { return { nome: i.idioma, p: pontosIdioma(P, i.perfil) }; })
      .sort(function (a, b) { return b.p - a.p; }).slice(0, P.idiomas.maxIdiomas.valor);
    var idp = Math.min(ids.reduce(function (s, i) { return s + i.p; }, 0), P.idiomas.teto.valor);
    c.idiomas = { pts: idp, det: ids.map(function (i) { return i.nome + " " + nf(i.p); }).join(", ") || "nenhum" };

    // Trabalhos úteis
    var tus = (S.trabalhosUteis || []).concat(cen.trabalhosUteis || []).filter(function (t) { return dt(t.data) <= fecho; })
      .map(function (t) { return P.trabalhosUteis[t.mencao] ? P.trabalhosUteis[t.mencao].valor : 0; })
      .sort(function (a, b) { return b - a; }).slice(0, P.trabalhosUteis.maxTrabalhos.valor);
    c.trabalhos = { pts: Math.min(tus.reduce(function (s, x) { return s + x; }, 0), P.trabalhosUteis.teto.valor), det: tus.length === 0 ? "nenhum" : tus.length === 1 ? "1 homologado" : tus.length + " homologados" };

    // TAF e TAT: últimos 5 anos anteriores ao ano do fecho
    var tafPts = 0, tatPts = 0, anoForm = new Date(dForm).getUTCFullYear(), usouHipotese = false;
    for (var y = anoFecho - P.taf.janelaAnos.valor; y <= anoFecho - 1; y++) {
      if (y < anoForm + (new Date(dForm).getUTCMonth() >= 10 ? 1 : 0)) continue;
      var lista = S.taf[y];
      if (!lista) { lista = []; for (var k = 0; k < P.taf.testesPorAno.valor; k++) lista.push(cen.tafPadrao); }
      lista.forEach(function (m) {
        if (m === "?") { m = cen.tafPadrao; usouHipotese = true; }
        tafPts += P.taf[m] ? P.taf[m].valor : 0;
      });
      var t = S.tat[y];
      if (t === undefined) t = cen.tatPadrao;
      if (t === "?") { t = cen.tatPadrao; usouHipotese = true; }
      tatPts += P.tat[t] ? P.tat[t].valor : 0;
    }
    if (usouHipotese) avisos.push("TAF/TAT de " + D.anoAtual + " ainda não preenchidos: usando a hipótese do cenário.");
    c.taf = { pts: Math.min(tafPts, P.taf.teto.valor), det: "anos " + (anoFecho - 5) + " a " + (anoFecho - 1) };
    c.tat = { pts: Math.min(tatPts, P.tat.teto.valor), det: "anos " + (anoFecho - 5) + " a " + (anoFecho - 1) };

    // TSSD: após a formação + funções
    var fr = P.tssd.fracaoDias.valor;
    var apos = periodos(dias(dForm, fecho), fr) * P.tssd.aposFormacao.valor;
    var fun = 0, funDet = [];
    (S.funcoes || []).concat(cen.funcoes || []).forEach(function (f) {
      var ini = dt(f.inicio); if (ini > fecho) return;
      var fim = Math.min(f.fim ? dt(f.fim) : fecho, fecho);
      var pf = P.tssd.funcoes[f.tipo];
      if (!pf) return;
      var v = periodos(dias(ini, fim), fr) * pf.valor;
      fun += v; if (v) funDet.push(pf.nome + " " + nf(v));
    });
    c.tssd = { pts: apos + fun, det: "após a formação " + nf(apos) + (funDet.length ? "; " + funDet.join("; ") : "") };

    // Vivência profissional
    var contadas = S.vivenciaLancada.slice();
    (cen.movimentacoes || []).forEach(function (m) {
      if (contadas.indexOf(m.cma) >= 0) return;
      var ini = dt(m.inicio); if (ini > fecho) return;
      var fim = m.fim ? Math.min(dt(m.fim), fecho) : fecho;
      var saiu = m.fim && dt(m.fim) <= fecho;
      var min = P.vivencia.diasMinimos.valor;
      if (m.instrutor || m.cmtOM) min = Math.min(min, P.vivencia.diasInstrutor.valor);
      if (saiu && m.saidaPorCurso) min = Math.min(min, P.vivencia.diasInstrutor.valor);
      if (saiu && m.guEsp) min = Math.min(min, P.vivencia.diasGuEspDesligado.valor);
      if (dias(ini, fim) >= min) contadas.push(m.cma);
    });
    c.vivencia = { pts: Math.min(contadas.length * P.vivencia.porCMilA.valor, P.vivencia.teto.valor), det: contadas.join(", ") };

    // Instrutor: por ano letivo (ano civil) com mais de 180 dias
    var periodosInstr = S.instrutor.map(function (i) { return { ini: dt(i.inicio), fim: dt(cen.instrutorFim) }; })
      .concat((cen.instrutorExtra || []).map(function (i) { return { ini: dt(i.inicio), fim: dt(i.fim) }; }));
    var anosInstr = 0;
    for (var a = new Date(dForm).getUTCFullYear(); a <= anoFecho; a++) {
      var ia = dt(a + "-01-01"), fa = Math.min(dt(a + "-12-31"), fecho), dd = 0;
      periodosInstr.forEach(function (p) {
        var x = Math.max(p.ini, ia), z = Math.min(p.fim, fa);
        if (z > x) dd += dias(x, z) + 1;
      });
      if (dd > P.instrutor.fracaoDias.valor) anosInstr++;
    }
    c.instrutor = { pts: Math.min(anosInstr * P.instrutor.porAnoLetivo.valor, P.instrutor.teto.valor), det: anosInstr === 1 ? "1 ano letivo" : anosInstr + " anos letivos" };

    // Medalhas (Medalha Militar: só a de maior valor)
    var meds = (S.medalhas || []).concat(cen.medalhas || []).filter(function (m) { return dt(m.data) <= fecho && P.medalhas[m.chave] && !(m.conferir && !D.incluirMedalhaHipotese); });
    var medPts = 0, militar = 0, medDet = [];
    meds.forEach(function (m) {
      var v = P.medalhas[m.chave].valor;
      if (m.chave.indexOf("militar") === 0) militar = Math.max(militar, v); else { medPts += v; }
      medDet.push(P.medalhas[m.chave].nome);
    });
    c.medalhas = { pts: medPts + militar, det: medDet.join(", ") || "nenhuma" };

    // Elogios e deméritos
    var el = (S.elogios || []).concat(cen.elogios || []).filter(function (e) { return dt(e.data) <= fecho; })
      .reduce(function (s, e) { return s + (P.elogios[e.tipo] ? P.elogios[e.tipo].valor : 0); }, 0);
    c.elogios = { pts: el, det: "" };
    var dem = (S.demeritos || []).reduce(function (s, e) { return s + (P.demeritos[e.tipo] ? P.demeritos[e.tipo].valor : 0); }, 0);
    c.demeritos = { pts: -dem, det: "" };

    var total = 0;
    Object.keys(c).forEach(function (k) { c[k].pts = r3(c[k].pts); total += c[k].pts; });
    return { total: r3(total), comp: c, avisos: avisos, fecho: fecho };
  }

  var ROTULOS = {
    cursos: "Cursos", idiomas: "Idiomas", trabalhos: "Trabalhos úteis", taf: "TAF", tat: "Tiro (TAT)",
    tssd: "Tempo de serviço e funções", vivencia: "Vivência em C Mil A", instrutor: "Tempo de instrutor",
    medalhas: "Medalhas", elogios: "Elogios", demeritos: "Deméritos"
  };

  // Série anual (31/10 de cada ano) e o ponto final após a EsAO
  function serie(P, D, cen) {
    var pts = [];
    for (var a = D.anoAtual; a <= D.esao.ano; a++) {
      pts.push({ rotulo: "31/10/" + a, curto: String(a), r: calcular(P, D, cen, fechoDoAno(P, a)) });
    }
    pts.push({ rotulo: "Fim da EsAO", curto: "Fim EsAO", r: calcular(P, D, cen, dt(D.esao.conclusao)) });
    return pts;
  }

  // Quanto vale cada escolha no fim (total com - total sem)
  function linhaDoTempo(P, D, cen) {
    var fim = dt(D.esao.conclusao);
    var base = calcular(P, D, cen, fim).total;
    var ev = [];
    function semItem(campo, idx, desc, data, extra) {
      var c2 = clone(cen); c2[campo].splice(idx, 1);
      var v = r3(base - calcular(P, D, c2, fim).total);
      ev.push(Object.assign({ data: data, desc: desc, pts: v }, extra || {}));
    }
    (cen.idiomasNovos || []).forEach(function (i, k) { semItem("idiomasNovos", k, "Habilitação em " + i.idioma + " (perfil " + i.perfil + ")", i.data); });
    (cen.especializacoesNovas || []).forEach(function (e, k) { semItem("especializacoesNovas", k, e.nome, e.data, { nota: "teto de especialização" }); });
    (cen.trabalhosUteis || []).forEach(function (t, k) { semItem("trabalhosUteis", k, t.nome + " (menção " + t.mencao + ")", t.data); });
    (cen.medalhas || []).forEach(function (m, k) { semItem("medalhas", k, P.medalhas[m.chave].nome, m.data, { conferir: !!m.conferir }); });
    (cen.movimentacoes || []).forEach(function (m, k) {
      var c2 = clone(cen); c2.movimentacoes[k].cma = D.situacaoAtual.vivenciaLancada[0];
      ev.push({ data: m.inicio, desc: "Transferência: " + m.destino + (m.guEsp ? " (Gu Esp provável)" : ""), pts: r3(base - calcular(P, D, c2, fim).total) });
    });
    (cen.funcoes || []).forEach(function (f, k) { semItem("funcoes", k, P.tssd.funcoes[f.tipo].nome + (f.nota ? " (" + f.nota + ")" : ""), f.inicio); });
    // Instrutor: valor dos anos até instrutorFim, comparado a sair no fim do ano atual
    var c3 = clone(cen); c3.instrutorFim = D.anoAtual + "-12-31";
    ev.push({ data: (D.anoAtual + 1) + "-01-01", desc: "Seguir como instrutor até " + cen.instrutorFim.split("-").reverse().join("/"), pts: r3(base - calcular(P, D, c3, fim).total) });
    // TAF/TAT: diferença para tudo B
    var c4 = clone(cen); c4.tafPadrao = "B"; c4.tatPadrao = "B";
    ev.push({ data: D.anoAtual + "-12-31", desc: "Ganho de TAF " + cen.tafPadrao + " e TAT " + cen.tatPadrao + " todo ano, frente a B", pts: r3(base - calcular(P, D, c4, fim).total), rotina: true });
    var c5 = clone(cen); c5.esaoNota = 0; c5.esaoPos = "";
    ev.push({ data: D.esao.conclusao, desc: "Conclusão da EsAO (nota " + String(cen.esaoNota).replace(".", ",") + " x 2" + (cen.esaoPos === "mestrado" ? " + mestrado" : cen.esaoPos === "lato" ? " + pós lato sensu" : "") + ")", pts: r3(base - calcular(P, D, c5, fim).total) });
    ev.sort(function (a, b) { return dt(a.data) - dt(b.data); });
    return ev;
  }

  global.Motor = { calcular: calcular, serie: serie, linhaDoTempo: linhaDoTempo, fechoDoAno: fechoDoAno, dt: dt, ROTULOS: ROTULOS, pontosIdioma: pontosIdioma, periodos: periodos };
})(typeof window !== "undefined" ? window : globalThis);
