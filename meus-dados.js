/*
  MEUS DADOS E CENÁRIOS (é este arquivo que você preenche)
  ---------------------------------------------------------
  COMO PREENCHER, EM LINGUAGEM SIMPLES

  1. Abra este arquivo no Bloco de Notas. Troque só o que estiver entre aspas ou os números.
     Não apague vírgulas, aspas, colchetes [ ] nem chaves { }.
  2. Tudo o que está aqui hoje é EXEMPLO FICTÍCIO. Troque pelos seus dados, vendo a sua FVM oficial
     (a ficha do Sistema de Valorização do Mérito) ao lado.
  3. Datas sempre no formato "AAAA-MM-DD" (exemplo: "2026-10-31").
     Menções de TAF e TAT: "E", "MB" ou "B". Use "?" quando o resultado ainda não saiu.
  4. Passos:
       a) "nome": seu nome (aparece no topo da tela).
       b) "dataFormacao": data em que você concluiu a formação.
       c) "anoAtual": ano da sua FVM mais recente (o ano em que TAF e TAT ainda podem estar em "?").
       d) "fvmReferencia": data da sua FVM oficial e o total dela (por exemplo 12.345, com ponto).
          O simulador compara com a conta do simulador e mostra se bateu. Se não quiser, deixe total: null.
       e) "esao": ano e data de conclusão previstos do seu curso de aperfeiçoamento.
       f) "situacaoAtual": o que já está lançado na sua FVM (nota de formação, cursos, idiomas,
          TAF e TAT por ano, vivência, instrutor, medalhas, elogios, punições).
       g) "cenarios": cada cenário é um caminho possível dali para frente. Copie um bloco inteiro
          (de { até }) para criar outro, e dê um "id" diferente.
  5. Salve e aperte F5 no Simulador.html. Se mudou algo e não apareceu, clique em "Voltar ao original"
     na parte de baixo da tela (os ajustes rápidos ficam salvos no seu computador).

  Valores de pontos e tetos NÃO ficam aqui: ficam em parametros.js (são da norma).
  Este arquivo é pessoal. Se você publicar esta pasta, não deixe seus dados reais nele.
*/
window.MEUS_DADOS = {
  nome: "Seu nome",
  dataFormacao: "2021-12-10",   // EXEMPLO
  anoAtual: 2026,               // EXEMPLO: ano da FVM mais recente

  // Total oficial da sua FVM (para o selo "Igual à sua FVM oficial"). Deixe null se não quiser conferir.
  fvmReferencia: { data: "2026-10-31", total: null },

  // Premissa de calendário (não é norma): quando você conclui o curso de aperfeiçoamento
  esao: {
    ano: 2032,
    conclusao: "2032-12-15",
    conferir: "PREENCHER: ano e data de conclusão do curso de aperfeiçoamento da sua turma. Os valores do exemplo são fictícios."
  },

  // ===== O que já está lançado na sua FVM (vale para todos os cenários) =====
  situacaoAtual: {
    formacaoNota: 7.5,                         // EXEMPLO: grau final da formação
    especializacoesLancadas: [
      { nome: "Curso de especialização (exemplo)", data: "2024-11-20", pontos: 2 }
    ],
    idiomas: [
      { idioma: "Idioma 1 (exemplo)", perfil: "2222", data: "2021-12-10" }   // perfil = níveis em CA, EO, CL, EE
    ],
    // TAF por ano (uma menção por teste). Ano atual: "?" = usa a hipótese do cenário
    taf: {
      2022: ["B", "B"],
      2023: ["MB", "B"],
      2024: ["B", "MB"],
      2025: ["MB", "MB"],
      2026: ["?", "?"]
    },
    // TAT por ano
    tat: { 2022: "B", 2023: "B", 2024: "MB", 2025: "B", 2026: "?" },
    vivenciaLancada: ["C Mil A 1"],            // comandos militares de área onde você já cumpriu vivência
    instrutor: [
      { local: "Escola (exemplo)", inicio: "2025-02-10" }   // o fim é definido em cada cenário
    ],
    funcoes: [],
    trabalhosUteis: [],
    medalhas: [],
    elogios: [],
    demeritos: []
  },

  // ===== Cenários (EXEMPLOS FICTÍCIOS) =====
  // Cada cenário só descreve o que muda dali para frente.
  cenarios: [
    {
      id: "minimo",
      nome: "Exemplo: esforço mínimo",
      cor: "#8E8E93",
      resumo: "TAF e TAT com menção B, sem idioma novo, sem trabalho útil. Fica na mesma guarnição até a transferência e vai para outra OM do mesmo C Mil A.",
      tafPadrao: "B",
      tatPadrao: "B",
      instrutorFim: "2027-12-15",
      instrutorExtra: [],
      movimentacoes: [
        { destino: "OM da mesma região", cma: "C Mil A 1", inicio: "2028-02-01", fim: "2030-06-30", guEsp: false, instrutor: false, saidaPorCurso: true }
      ],
      funcoes: [],
      idiomasNovos: [],
      especializacoesNovas: [],
      trabalhosUteis: [],
      medalhas: [],
      esaoNota: 7.5,
      esaoPos: "lato"
    },
    {
      id: "maximo",
      nome: "Exemplo: esforço máximo",
      cor: "#28A745",
      resumo: "TAF e TAT com menção E todo ano, dois idiomas novos, dois trabalhos úteis, instrutor até o fim de 2027 e transferência para OM de outra guarnição, em outro C Mil A, com comando de subunidade. Mestrado no curso de aperfeiçoamento.",
      tafPadrao: "E",
      tatPadrao: "E",
      instrutorFim: "2027-12-15",
      instrutorExtra: [],
      movimentacoes: [
        { destino: "OM de outra guarnição (outro C Mil A)", cma: "C Mil A 2", inicio: "2028-02-01", fim: "2030-06-30", guEsp: false, instrutor: false, cmtOM: true, saidaPorCurso: true }
      ],
      funcoes: [
        { tipo: "cmtOmValorSU", inicio: "2028-02-15", fim: "2030-06-30", nota: "Cmt de OM valor SU" }
      ],
      idiomasNovos: [
        { idioma: "Idioma 2 (exemplo)", perfil: "2222", data: "2027-03-31" },
        { idioma: "Idioma 3 (exemplo)", perfil: "2222", data: "2028-09-30" }
      ],
      especializacoesNovas: [],
      trabalhosUteis: [
        { nome: "Trabalho útil 1 (exemplo)", mencao: "MB", data: "2028-03-31" },
        { nome: "Trabalho útil 2 (exemplo)", mencao: "MB", data: "2029-03-31" }
      ],
      medalhas: [],
      esaoNota: 8.5,
      esaoPos: "mestrado"
    }
  ]
};
