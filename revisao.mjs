export const dataDeCorte = '16/12/2026';
export const horario = '18h às 22h';
export const calendarioPrevisto = {
  aula: '18/12/2026',
  modalidade: 'Online',
  recessoAPartirDe: '21/12/2026',
};
export const feriados = [
  { date: '12/10', module: '03' },
  { date: '02/11', module: '04' },
  { date: '20/11', module: '06' },
];

export const ressalvas = {
  'aula-0916': 'Vínculo estimado entre a aula e o material de carreira publicado em 18/09.',
  'aula-0921': 'Vínculo estimado entre a data e os materiais de currículo e método STAR.',
  'aula-0923': 'Vínculo estimado entre a data e o material de pensamento analítico.',
  'aula-0928': 'Data de uso da planilha de análises estimada.',
  'aula-0930': 'Vínculo estimado entre a aula e o material sobre os indicadores da cafeteria.',
  'aula-1002': 'Divergência entre calendário e gravação. O calendário marcava dia sem aula e há uma gravação de 02/10.',
  'aula-1005': 'Vínculo estimado entre a data e o material de tabela dinâmica.',
  'aula-1007': 'Tema inferido a partir do material do módulo, sem confirmação específica para esta data.',
  'aula-1009': 'Data registrada na gravação. Fórmulas e preparação de bases são temas estimados pelo encadeamento do módulo.',
  'aula-1014': 'Tema de dashboard de vendas inferido de material sem aula datada.',
  'aula-1016': 'Divergência no título da gravação. O material indica 2025 e o calendário indica 2026.',
  'aula-1019': 'Vínculo estimado entre a data e os materiais de importação e ETL.',
  'aula-1021': 'Tema inferido a partir dos materiais gerais. O conteúdo específico de 21/10 segue sem confirmação.',
  'aula-1023': 'A gravação e a planilha de 23/10 documentam o encadeamento das transformações abordadas no módulo.',
  'aula-1026': 'Vínculo estimado entre a data e os materiais de append, pivot e projeto de vendas.',
  'aula-1028': 'Tema inferido do material financeiro publicado em 30/10.',
  'aula-1030': 'Data da gravação e vínculo com o fechamento estimados. O título cita 30/11 e a publicação ocorreu em 03/11.',
  'aula-1111': 'A pasta do primeiro dashboard repete o conjunto de dados e o roteiro de perguntas do Módulo 02. O ETL, os indicadores e as bases de portfólio têm materiais próprios.',
  'aula-1113': 'Vínculo estimado com a aula de 13/11 pelos materiais publicados em 11/11 e editados em 13/11.',
  'aula-1116': 'Tema inferido, sem material direto identificado. O calendário registra o encontro. Modelagem e introdução a medidas são assuntos sugeridos pela sequência do módulo.',
  'aula-1118': 'Vínculo estimado entre a aula e os materiais de DAX publicados em 18/11.',
  'aula-1125': 'Tema inferido do ebook de DAX publicado em 26/11. A análise não encontrou gravação ou slide de 25/11.',
  'aula-1202': 'Encontro de transição entre Power BI avançado e SQL. A apresentação de DRE e a preparação do ambiente compõem uma única aula, contada no Módulo 08.',
  'aula-1204': 'Aula 01 provável, pelos materiais publicados em 03/12. A data de apresentação desse conteúdo é inferida.',
  'aula-1207': 'Tema inferido, sem material direto datado. Os materiais de fundamentos servem de apoio para revisar a possível continuidade da Aula 01.',
  'aula-1209': 'Aula 02 provável. O tutorial do DBeaver foi publicado em 09/12, o que favorece esta atribuição em relação a 07/12.',
  'aula-1211': 'Divergência no título da gravação. O título cita 11/11 e os demais materiais apontam para 11/12.',
  'aula-1214': 'Aula 04 provável em 14/12. Os materiais trazem essa numeração e foram publicados em 16/12.',
};

export const numerosSql = {
  'aula-1204': 'Aula 01 provável',
  'aula-1209': 'Aula 02 provável',
  'aula-1211': 'Aula 03',
  'aula-1214': 'Aula 04 provável',
  'aula-1216': 'Aula 05',
};

// Vínculos por tópico apenas quando o material permite atribuição específica.
export const fontesPorTopico = {
  'aula-0914': ['R01', 'R01', 'R01', 'R01'],
  'aula-0916': ['R03', 'R03', 'R04', 'R03'],
  'aula-0918': ['R05 R07', 'R05 R07', 'R05', 'R05'],
  'aula-0921': ['R09 R10', 'R09', 'R09', 'R11'],
  'aula-0923': ['R12', 'R12', 'R12', 'R12', 'R12 R13'],
  'aula-0925': ['R14', 'R14', 'R14', 'R14', 'R16'],
  'aula-0928': ['R17', 'R17', 'R17', 'R17'],
  'aula-0930': ['R18', 'R18', 'R18'],
  'aula-1002': ['R20', 'R21', 'R22', 'R22', 'R23'],
  'aula-1005': ['R24', 'R24', 'R24', 'R24'],
  'aula-1007': ['R25 R32', 'R32', 'R32'],
  'aula-1014': ['R27', 'R27', 'R27', 'R27'],
  'aula-1016': ['R29 R30', 'R29 R30', 'R28', 'R31'],
  'aula-1019': ['R34', 'R33 R35', 'R34 R43', 'R43', 'R43'],
  'aula-1023': ['R36', 'R36', 'R36', 'R36'],
  'aula-1026': ['R38', 'R39', 'R39', 'R40'],
  'aula-1028': ['R41', 'R41', 'R41', 'R41'],
  'aula-1104': ['R44', 'R45', 'R46', 'R46', 'R46'],
  'aula-1106': ['R47', 'R47', 'R48', 'R48'],
  'aula-1109': ['R50', 'R50', 'R50', 'R50'],
  'aula-1111': ['R52', 'R54', 'R53', 'R55', 'R54'],
  'aula-1113': ['R57 R58', 'R56', 'R56', 'R56', 'R59'],
  'aula-1118': ['R60 R61', 'R60 R61', 'R61', 'R61', 'R61'],
  'aula-1123': ['R63', 'R63', 'R63', 'R63'],
  'aula-1125': ['R64', 'R64', 'R64', 'R64', 'R64'],
  'aula-1127': ['R66', 'R66', 'R66', 'R66', 'R66'],
  'aula-1130': ['R68', 'R68', 'R68', 'R68 R69', 'R69'],
  'aula-1202': ['R70', 'R71', 'R71 R72'],
  'aula-1204': ['R73', 'R73 R74', 'R77', 'R75 R77'],
  'aula-1209': ['R76', 'R77', 'R77', 'R77'],
  'aula-1211': ['R79', 'R79', 'R79', 'R79', 'R79'],
  'aula-1214': ['R82 R85', 'R82', 'R82 R85', 'R82 R85', 'R82 R83'],
  'aula-1216': ['R86', 'R86', 'R86', 'R86', 'R86', 'R86'],
};

// Cada identificador é estável para preservar o progresso salvo no navegador.
export const blocos = [
  ['inaugural', 'Reconhecimento da estrutura e dos objetivos da trilha.', [
    ['percurso', 'Metodologia, ferramentas e percurso de aprendizagem', 'R01 S02'],
    ['atuacao', 'Papéis em dados, projetos e portfólio', 'R01'],
  ]],
  ['01', 'Relação entre competências, oportunidades e apresentação profissional.', [
    ['mercado', 'Papéis em dados, competências e requisitos de vagas', 'R03 R05 R07'],
    ['trajetoria', 'Perfil DISC e mapeamento de carreira', 'R04 R08'],
    ['curriculo', 'Currículo, LinkedIn e método STAR', 'R09 R10 R11'],
  ]],
  ['02', 'Formulação de perguntas e interpretação de indicadores.', [
    ['hipoteses', 'Pensamento analítico e crítico, hipóteses e evidências', 'R12'],
    ['analises', 'Tipos de análise, perguntas de negócio e recortes', 'R14 R16'],
    ['indicadores', 'Métricas, interpretação e acompanhamento de metas', 'R17 R18'],
  ]],
  ['03', 'Organização de bases e leitura de resultados no Excel.', [
    ['atalhos', 'Atalhos, Preenchimento Relâmpago e referências 3D', 'R20 R21 R22'],
    ['formulas', 'Fórmulas, funções e tabelas dinâmicas', 'R24 R25 R32'],
    ['paineis', 'Indicadores e dashboards de vendas e logística', 'R27 R28 R29 R30'],
  ]],
  ['04', 'Organização das etapas de tratamento e integração de dados.', [
    ['etl', 'Importação, tipagem, limpeza e transformações encadeadas', 'R33 R34 R36 R43'],
    ['reshape', 'Append, pivot e unpivot', 'R38 R39'],
    ['modelos', 'Bases de vendas e modelo financeiro', 'R40 R41'],
  ]],
  ['05', 'Organização do histórico de código e apresentação de projetos.', [
    ['git', 'Versionamento com Git e GitHub', 'R44 R45 R46 R50'],
    ['portfolio', 'Portfólio no Google Sites, cor e narrativa visual', 'R47 R48 R49'],
  ]],
  ['06', 'Conexão entre tratamento de dados, modelo e visuais no Power BI.', [
    ['primeiro-painel', 'ETL, mapa de indicadores e bases de portfólio', 'R52 R53 R54 R55'],
    ['vendas', 'Dashboard de vendas, dimensão calendário e bases públicas', 'R56 R57 R58 R59'],
    ['dax', 'Medidas, colunas e contexto de filtro em DAX', 'R60 R61 R62'],
  ]],
  ['07', 'Leitura de modelos e medidas em faturamento e DRE.', [
    ['contexto', 'Modelo estrela e contexto de filtro em DAX', 'R64'],
    ['faturamento', 'Dados fiscais e dashboard de faturamento', 'R63 R65 R66 R67'],
    ['dre', 'Hierarquia, totalizadores e medida Realizado na DRE', 'R68 R69 R70'],
  ]],
  ['08', 'Leitura de consultas SQL e relações entre tabelas.', [
    ['ambiente', 'Ambiente SQL Server, SSMS, DBeaver e base Contoso', 'R71 R72 R76'],
    ['select', 'Fundamentos relacionais e comandos de seleção', 'R73 R74 R75 R77'],
    ['filtros', 'Filtros com WHERE, operadores e valores nulos', 'R79 R80'],
    ['agregacao', 'Agregações, GROUP BY, HAVING e indicadores', 'R82 R83 R85'],
    ['joins', 'Chaves, cardinalidade, tipos de JOIN e duplicidade', 'R86 R87'],
  ]],
];

// Aulas de revisão por tema, em ordem de data. O vínculo orienta o estudo.
export const aulasPorTema = {
  'inaugural-percurso': ['aula-0914'],
  'inaugural-atuacao': ['aula-0914'],
  '01-mercado': ['aula-0916', 'aula-0918'],
  '01-trajetoria': ['aula-0916'],
  '01-curriculo': ['aula-0921'],
  '02-hipoteses': ['aula-0923'],
  '02-analises': ['aula-0925', 'aula-0928'],
  '02-indicadores': ['aula-0928', 'aula-0930'],
  '03-atalhos': ['aula-1002'],
  '03-formulas': ['aula-1005', 'aula-1007', 'aula-1009'],
  '03-paineis': ['aula-1009', 'aula-1014', 'aula-1016'],
  '04-etl': ['aula-1019', 'aula-1021', 'aula-1023', 'aula-1030'],
  '04-reshape': ['aula-1026'],
  '04-modelos': ['aula-1026', 'aula-1028'],
  '05-git': ['aula-1104', 'aula-1109'],
  '05-portfolio': ['aula-1106'],
  '06-primeiro-painel': ['aula-1111'],
  '06-vendas': ['aula-1113'],
  '06-dax': ['aula-1116', 'aula-1118'],
  '07-contexto': ['aula-1125', 'aula-1127'],
  '07-faturamento': ['aula-1123', 'aula-1127'],
  '07-dre': ['aula-1130', 'aula-1202'],
  '08-ambiente': ['aula-1202', 'aula-1209', 'aula-1211'],
  '08-select': ['aula-1204', 'aula-1207', 'aula-1209'],
  '08-filtros': ['aula-1211'],
  '08-agregacao': ['aula-1214'],
  '08-joins': ['aula-1216'],
};
