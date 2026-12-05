/*
  PARÂMETROS DO SIMULADOR DE MÉRITO (arquivo editável)
  ----------------------------------------------------
  Só regras da norma (tabelas, tetos e pesos), com a fonte ao lado. Seus dados pessoais ficam em meus-dados.js.
  Para mudar um valor: abra este arquivo no Bloco de Notas, troque o número em "valor",
  salve e recarregue o Simulador (F5). Não apague vírgulas nem aspas.

  Norma principal: EB30-IR-60.004, 2ª Edição, aprovada pela Portaria DGP/C Ex nº 488, de 9 abr 2024
  (Instruções Reguladoras do Sistema de Valorização do Mérito dos oficiais de carreira das Armas,
  QMB e Serviço de Intendência). Separata ao BE nº 16/2024. Vigência: 1º abr 2024.
  Texto oficial: https://www.sgex.eb.mil.br/sg8/002_instrucoes_gerais_reguladoras/02_reguladoras/04_departamento-geral_do_pessoal/port_n_488_dgp_09abr2024.html

  "conferir": texto preenchido = ponto que precisa ser confirmado (aparece na seção "Pontos a conferir" do simulador).
  Tetos usados são os da coluna "Pontuação máxima no posto de 2º Ten, 1º Ten e Cap".
*/
window.PARAMETROS = {
  versao: "04/12/2026",
  norma: "EB30-IR-60.004 (Port DGP/C Ex nº 488, de 9 abr 2024)",
  linkNorma: "https://www.sgex.eb.mil.br/sg8/002_instrucoes_gerais_reguladoras/02_reguladoras/04_departamento-geral_do_pessoal/port_n_488_dgp_09abr2024.html",

  // Datas de referência (a data de formação e o ano atual ficam em meus-dados.js)
  diaMesFecho: { valor: "10-31", fonte: "Encerramento das alterações em 31/10. Art. 25 da Port 488: a data real depende de cada processo", conferir: "A data de encerramento das alterações varia por processo (art. 25). O simulador fotografa a ficha em 31/10 de cada ano." },

  // Componente: Cursos realizados (art. 9 e 10, Quadro 3)
  cursos: {
    formacaoMultiplicador: { valor: 1, teto: 10, fonte: "Port 488, art. 10, I e Quadro 3 (Formação na academia militar: N x 1; máximo 10)", conferir: "" },
    aperfeicoamentoMultiplicador: { valor: 2, teto: 20, fonte: "Port 488, art. 10, II e Quadro 3 (Aperfeiçoamento EsAO: N x 2; máximo 20)", conferir: "" },
    especializacao: { valor: 2, teto: 2, aplicarTeto: true, fonte: "Port 488, art. 10, III e Quadro 3 (Especialização ou Extensão: 2 pontos; máximo 2 no posto de 2º Ten, 1º Ten e Cap; 4 no de Maj)", conferir: "Se a sua FVM já soma mais que o teto do Quadro 3, pergunte à seção de promoções se o teto é aplicado só no processamento. O simulador mantém o que já está lançado e não soma especialização nova enquanto o total estiver no teto (dá para trocar em Ajustes rápidos)." },
    posLatoEsAO: { valor: 2, fonte: "Port 488, art. 10, VI e Quadro 3 (pós-graduação lato sensu, aperfeiçoamento, na EsAO: 2 pontos)", conferir: "" },
    mestradoEsAO: { valor: 3, fonte: "Port 488, Quadro 3 (stricto sensu, mestrado, na EsAO: 3 pontos; obs f: não cumulativo com o lato sensu da EsAO)", conferir: "Confirmar se o mestrado acadêmico da EsAO está disponível para a sua turma e o prazo de conclusão." },
    regraLinhaBelica: { fonte: "Port 488, art. 9: só cursos da linha de ensino militar bélico com código no catálogo. Art. 10, § 3º: cursos no exterior não contam", conferir: "Estágios (por exemplo, de viatura, de segurança ou de montanha) só pontuam se tiverem código de curso de especialização ou extensão. Conferir no catálogo de cursos (Port DGP 092/2008). Quadro 3, obs (h): o EAZI01 não conta." }
  },

  // Componente: Habilitação em idiomas (art. 11, Quadro 4)
  idiomas: {
    // perfil = níveis em CA, EO, CL, EE (ex.: "2222")
    todosNivel4: { valor: 2.5, fonte: "Port 488, Quadro 4: CA 4, EO 4, CL 4, EE 4 = 2,5 pontos", conferir: "" },
    todosNivel2a4: { valor: 2, fonte: "Port 488, Quadro 4: CA, EO, CL e EE em 2, 3 ou 4 = 2 pontos", conferir: "" },
    oralNivel1: { valor: 1.5, fonte: "Port 488, Quadro 4: EO 1 e as demais em 2, 3 ou 4 = 1,5 ponto", conferir: "" },
    teto: { valor: 7.5, fonte: "Port 488, Quadro 4 (máximo 7,5; até o terceiro idioma, obs a)", conferir: "" },
    maxIdiomas: { valor: 3, fonte: "Port 488, art. 11 e Quadro 4, obs (a)", conferir: "" }
  },

  // Componente: Trabalhos úteis (art. 12, Quadro 5)
  trabalhosUteis: {
    MB: { valor: 2, fonte: "Port 488, Quadro 5 (menção MB: 2 pontos)", conferir: "" },
    B: { valor: 1, fonte: "Port 488, Quadro 5 (menção B: 1 ponto)", conferir: "" },
    teto: { valor: 4, fonte: "Port 488, Quadro 5 (máximo 4) e art. 12, § 1º (no máximo 2 trabalhos)", conferir: "Conferir o alinhamento da coluna de máximo no Quadro 5 (imagem 8/9)." },
    maxTrabalhos: { valor: 2, fonte: "Port 488, art. 12, § 1º", conferir: "" },
    regra: { fonte: "Port 488, art. 12: trabalho classificado 'Aproveitável, com Pontuação para Valorização do Mérito' e homologado pelo EME (EB20-IR-10.003)", conferir: "Trabalho feito como atribuição de serviço em princípio não pontua. Prazo de análise do EME não encontrado." }
  },

  // Componente: Atividades essenciais (art. 13, Quadro 6)
  taf: {
    E: { valor: 0.4, fonte: "Port 488, Quadro 6 (TAF menção E: 0,4)", conferir: "" },
    MB: { valor: 0.2, fonte: "Port 488, Quadro 6 (TAF menção MB: 0,2)", conferir: "" },
    B: { valor: 0.1, fonte: "Port 488, Quadro 6 (TAF menção B: 0,1)", conferir: "" },
    teto: { valor: 6, fonte: "Port 488, Quadro 6 (máximo 6)", conferir: "" },
    janelaAnos: { valor: 5, fonte: "Port 488, art. 13, § 1º: só os últimos 5 anos anteriores ao ano civil em curso", conferir: "" },
    testesPorAno: { valor: 2, fonte: "Premissa: 2 TAF por ano nos anos sem resultado lançado", conferir: "Número de TAF por ano depende da diretriz de avaliação física (EB20-D-03.053)." }
  },
  tat: {
    E: { valor: 0.4, fonte: "Port 488, Quadro 6 (TAT conceito E: 0,4)", conferir: "" },
    MB: { valor: 0.2, fonte: "Port 488, Quadro 6 (TAT conceito MB: 0,2)", conferir: "" },
    B: { valor: 0.1, fonte: "Port 488, Quadro 6 (TAT conceito B: 0,1)", conferir: "" },
    teto: { valor: 2, fonte: "Port 488, Quadro 6 (máximo 2)", conferir: "" }
  },

  // Componente: Tempo de serviço em situações diversas, TSSD (art. 14, Quadro 7)
  tssd: {
    aposFormacao: { valor: 1, fonte: "Port 488, art. 14, I, a e Quadro 7 (1 ponto por ano ou fração superior a 180 dias após a formação; sem máximo)", conferir: "" },
    fracaoDias: { valor: 180, fonte: "Port 488, art. 14, I, a e d (fração superior a 180 dias)", conferir: "" },
    // pontos por ano de exercício (ano ou fração superior a 180 dias)
    funcoes: {
      cmtOmValorU: { nome: "Comandante de OM valor Unidade", valor: 3, fonte: "Port 488, Quadro 7 (Valor U: 3; NP no posto de Cap)", conferir: "" },
      cmtOmValorSU: { nome: "Comandante de OM valor Subunidade (Esqd independente)", valor: 2, fonte: "Port 488, art. 14, I, d, 1 e Quadro 7 (Valor SU: 2 por ano; sem máximo)", conferir: "Existência de vaga de comando de subunidade independente para Cap da sua turma: conferir com a diretoria da sua Arma." },
      cmtOmValorPel: { nome: "Comandante de OM valor Pelotão (independente)", valor: 1, fonte: "Port 488, Quadro 7 (Valor Pel: 1 por ano)", conferir: "Comandar pelotão dentro de um Regimento não é 'OM valor Pelotão'." },
      cmtPEF: { nome: "Comandante de Pelotão Especial de Fronteira (PEF)", valor: 1.5, fonte: "Port 488, Quadro 7 (PEF: 1,5 por ano)", conferir: "" },
      cmtSUincorporada: { nome: "Comandante de SU incorporada a OM (Esqd/Cia/Bia de um Regimento ou Batalhão)", valor: 0.5, fonte: "Port 488, art. 14, II e Quadro 7 (Cmt SU incorporada a OM: 0,5 por ano)", conferir: "Cadastrado pela OM após comissão e aprovação do Cmt (art. 14, II)." },
      od: { nome: "Ordenador de Despesas", valor: 1, fonte: "Port 488, Quadro 7 (OD: 1 por ano)", conferir: "" },
      cmtCEF: { nome: "Comandante de CEF", valor: 1.5, fonte: "Port 488, Quadro 7 (Cmt CEF: 1,5 por ano)", conferir: "" },
      scmtOm: { nome: "Subcomandante de OM valor U ou SU", valor: 1, fonte: "Port 488, Quadro 7 (SCmt/SCh/SDir OM valor U/SU: 1 por ano)", conferir: "" }
    },
    missaoPazPorSemestre: { valor: 1, teto: 4, fonte: "Port 488, art. 14, I, c e Quadro 7 (missão de paz: 1 por semestre ou fração superior a 90 dias; máximo 4)", conferir: "" },
    campanhaPorTrimestre: { valor: 1, fonte: "Port 488, art. 14, I, b e Quadro 7 (campanha: 1 por trimestre ou fração superior a 45 dias)", conferir: "" },
    naoCumulaComInstrutor: { fonte: "Port 488, Quadro 7, obs (b): não soma no mesmo período com tempo de instrutor", conferir: "" }
  },

  // Componente: Vivência profissional (art. 15, Quadro 8)
  vivencia: {
    porCMilA: { valor: 2, fonte: "Port 488, art. 15 e Quadro 8 (2 pontos por C Mil A)", conferir: "" },
    teto: { valor: 4, fonte: "Port 488, Quadro 8 (máximo 4 no posto de 2º Ten, 1º Ten e Cap)", conferir: "" },
    diasMinimos: { valor: 720, fonte: "Port 488, art. 15, caput (720 dias entre a apresentação pronto e o encerramento das alterações)", conferir: "" },
    diasInstrutor: { valor: 545, fonte: "Port 488, art. 15, § 1º, II, III e IV (545 dias no C Mil A: nomeado Cmt/Ch/Dir de OM ou Instr/Aux Instr no País, exonerado de Instr, ou designado para curso que desliga da OM)", conferir: "" },
    diasGuEspDesligado: { valor: 610, fonte: "Port 488, art. 15, § 1º, V (desligado de OM em Guarnição Especial: 610 dias)", conferir: "Quais guarnições são Guarnição Especial: conferir a lista oficial vigente. No simulador, marque guEsp como true na movimentação só se tiver certeza." }
  },

  // Componente: Tempo de instrutor (art. 16, Quadro 9)
  instrutor: {
    porAnoLetivo: { valor: 1.5, fonte: "Port 488, art. 16 e Quadro 9 (No Brasil: 1,5 por ano letivo ou fração superior a 180 dias)", conferir: "" },
    teto: { valor: 6, fonte: "Port 488, Quadro 9 (máximo 6 no posto de 2º Ten, 1º Ten e Cap)", conferir: "" },
    fracaoDias: { valor: 180, fonte: "Port 488, art. 16, caput", conferir: "" }
  },

  // Componente: Medalhas (art. 7, Quadro 1)
  medalhas: {
    militarBronze: { nome: "Medalha Militar de Bronze", valor: 3, fonte: "Port 488, Quadro 1 (Medalha Militar bronze: 3; obs c)", conferir: "Critério e data de concessão (tempo de serviço exigido) não estão na Port 488: conferir no decreto da Medalha Militar e com a seção de pessoal." },
    militarPrata: { nome: "Medalha Militar de Prata", valor: 4, fonte: "Port 488, Quadro 1 (prata: 4)", conferir: "" },
    corpoTropaBronze: { nome: "Medalha Corpo de Tropa de Bronze", valor: 3, fonte: "Port 488, Quadro 1 (bronze: 3; obs d)", conferir: "Critério de concessão (tempo em tropa) fora da Port 488." },
    caxias: { nome: "Medalha Caxias", valor: 2, fonte: "Port 488, Quadro 1", conferir: "" },
    distintivoComandoPrata: { nome: "Distintivo de Comando de Prata", valor: 2, fonte: "Port 488, Quadro 1", conferir: "" }
  },

  // Componente: Elogios de citação de mérito (art. 8, Quadro 2)
  elogios: {
    campanha: { valor: 3, fonte: "Port 488, Quadro 2 (Ação Destacada em Campanha: 3)", conferir: "" },
    cumprimentoDever: { valor: 2, fonte: "Port 488, Quadro 2 (Ação Destacada no Cumprimento do Dever: 2)", conferir: "" },
    meritoria: { valor: 1, fonte: "Port 488, Quadro 2 (Ação Meritória de Caráter Excepcional: 1)", conferir: "" }
  },

  // Deméritos (art. 17, Quadro 10)
  demeritos: {
    prisao: { valor: 6, fonte: "Port 488, Quadro 10", conferir: "" },
    detencao: { valor: 3, fonte: "Port 488, Quadro 10", conferir: "" },
    repreensao: { valor: 1, fonte: "Port 488, Quadro 10", conferir: "" }
  },

  // Uso da FVM
  uso: {
    qa: { fonte: "Decreto 3.998/2001 (Regulamento de promoções de oficiais), arts. 20, 25, 29 e 32: FVM é a base da pontuação no Quadro de Acesso por Merecimento", conferir: "Lido por resumo; conferir o texto compilado no Planalto." },
    seletivos: { fonte: "Port DGP/C Ex 383/2022 (EB30-N-60.037), art. 13: peso 6,0 para a valorização do mérito nos processos seletivos", conferir: "Redação alterada em 2025 (número da portaria a conferir)." },
    esao: { fonte: "Matrícula na EsAO: norma não encontrada", conferir: "O ano da EsAO da sua turma é premissa a preencher em meus-dados.js, não norma." }
  }
};
