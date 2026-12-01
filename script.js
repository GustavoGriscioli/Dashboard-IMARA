/**
 * IMARA ESG Dashboard — Lógica Principal (Vanilla ES6+)
 * Materialidade ESG, Comparativo Antes vs. Pós Solução e Indicadores Financeiros/Climáticos
 */

'use strict';

// ============================================================================
// 1. BASE DE DADOS INICIAL EMBARCADA (JSON)
// ============================================================================
const INITIAL_DATA = [
  // MAT-01: Reparação e gestão de riscos em Maceió (Prioridade máxima - 5.00)
  {
    id: 'MAT-01',
    periodo_marco: '2025-2026',
    cenario: 'Antes',
    eixo_esg: 'Ambiental',
    tema_esg: 'Reparação e gestão de riscos em Maceió',
    faixa_classificacao: 'Prioridade máxima',
    nota_media: 5.0,
    grupo_responsavel: 'GP1 / GP4',
    indicador_chave: 'Alavancagem 14.74x (fim 2025) / Prejuízo líquido R$ 9.88 bi (2025)',
    valor_numerico: 14.74,
    unidade: 'x (alavancagem)',
    alavancagem_x: 14.74,
    prejuizo_liquido_bi: -9.88
  },
  {
    id: 'MAT-01-POS',
    periodo_marco: '2026-06',
    cenario: 'Pós',
    eixo_esg: 'Ambiental',
    tema_esg: 'Reparação e gestão de riscos em Maceió',
    faixa_classificacao: 'Prioridade máxima',
    nota_media: 5.0,
    grupo_responsavel: 'GP1 / GP2 / GP4',
    indicador_chave: 'Alavancagem 6.74x (jun/2026) + RAG e guardrails anti-greenwashing',
    valor_numerico: 6.74,
    unidade: 'x (alavancagem)',
    alavancagem_x: 6.74
  },

  // MAT-02: Governança, ética e transparência (Prioridade máxima - 4.75)
  {
    id: 'MAT-02',
    periodo_marco: '2025-2026',
    cenario: 'Antes',
    eixo_esg: 'Governança',
    tema_esg: 'Governança, ética e transparência',
    faixa_classificacao: 'Prioridade máxima',
    nota_media: 4.75,
    grupo_responsavel: 'GP5',
    indicador_chave: 'Relatórios dispersos e matriz de referência de 2020',
    valor_numerico: 4.75,
    unidade: 'nota (1-5)'
  },
  {
    id: 'MAT-02-POS',
    periodo_marco: '2026-06',
    cenario: 'Pós',
    eixo_esg: 'Governança',
    tema_esg: 'Governança, ética e transparência',
    faixa_classificacao: 'Prioridade máxima',
    nota_media: 4.75,
    grupo_responsavel: 'GP5 / GP2',
    indicador_chave: 'Centralização IMARA com RAG rastreável e guardrails anti-greenwashing',
    valor_numerico: 4.75,
    unidade: 'nota (1-5)'
  },

  // MAT-03: Mudanças climáticas e emissões de GEE (Prioridade máxima - 4.75)
  {
    id: 'MAT-03',
    periodo_marco: '2025',
    cenario: 'Antes',
    eixo_esg: 'Ambiental',
    tema_esg: 'Mudanças climáticas e emissões de GEE',
    faixa_classificacao: 'Prioridade máxima',
    nota_media: 4.75,
    grupo_responsavel: 'GP1',
    indicador_chave: 'Meta definida de -15% nas emissões de escopos 1 e 2 até 2030',
    valor_numerico: 15.0,
    unidade: '% meta redução',
    reducao_emissoes_pct: 15.0
  },
  {
    id: 'MAT-03-POS',
    periodo_marco: '2025-2030',
    cenario: 'Pós',
    eixo_esg: 'Ambiental',
    tema_esg: 'Mudanças climáticas e emissões de GEE',
    faixa_classificacao: 'Prioridade máxima',
    nota_media: 4.75,
    grupo_responsavel: 'GP1',
    indicador_chave: 'Meta -15% escopos 1 e 2 até 2030 (>2/3 cumpridos); ODS 49% até 2025',
    valor_numerico: 49.0,
    unidade: '% ODS cumpridos',
    ods_cumpridos_pct: 49.0,
    reducao_emissoes_pct: 66.7
  },

  // MAT-04: Saúde financeira, alavancagem e liquidez (Prioridade máxima - 4.65)
  {
    id: 'MAT-04',
    periodo_marco: '2025',
    cenario: 'Antes',
    eixo_esg: 'Financeiro',
    tema_esg: 'Saúde financeira, alavancagem e passivos',
    faixa_classificacao: 'Prioridade máxima',
    nota_media: 4.65,
    grupo_responsavel: 'GP4',
    indicador_chave: 'Prejuízo líquido R$ 9.88 bi (2025) e alavancagem financeira de 14.74x',
    valor_numerico: -9.88,
    unidade: 'R$ bi (prejuízo)',
    alavancagem_x: 14.74,
    prejuizo_liquido_bi: -9.88
  },
  {
    id: 'MAT-04-POS',
    periodo_marco: '2026-06',
    cenario: 'Pós',
    eixo_esg: 'Financeiro',
    tema_esg: 'Saúde financeira, alavancagem e passivos',
    faixa_classificacao: 'Prioridade máxima',
    nota_media: 4.65,
    grupo_responsavel: 'GP4 / GP2',
    indicador_chave: 'Redução da alavancagem para 6.74x (jun/2026) e disciplina de capital',
    valor_numerico: 6.74,
    unidade: 'x (alavancagem)',
    alavancagem_x: 6.74
  },

  // MAT-05: Segurança operacional e prevenção de acidentes (Prioridade máxima - 4.55)
  {
    id: 'MAT-05',
    periodo_marco: '2020',
    cenario: 'Antes',
    eixo_esg: 'Ambiental',
    tema_esg: 'Segurança operacional e prevenção de riscos',
    faixa_classificacao: 'Prioridade máxima',
    nota_media: 4.55,
    grupo_responsavel: 'GP1 / GP4',
    indicador_chave: 'Base de controle anterior baseada na matriz de referência de 2020',
    valor_numerico: 4.55,
    unidade: 'nota (1-5)'
  },
  {
    id: 'MAT-05-POS',
    periodo_marco: '2026-06',
    cenario: 'Pós',
    eixo_esg: 'Ambiental',
    tema_esg: 'Segurança operacional e prevenção de riscos',
    faixa_classificacao: 'Prioridade máxima',
    nota_media: 4.55,
    grupo_responsavel: 'GP1 / GP2',
    indicador_chave: 'Monitoramento contínuo e auditoria de evidências via plataforma IMARA',
    valor_numerico: 4.55,
    unidade: 'nota (1-5)'
  },

  // MAT-06: Economia circular e resíduos plásticos (Importância média - 4.10)
  {
    id: 'MAT-06',
    periodo_marco: '2025',
    cenario: 'Antes',
    eixo_esg: 'Ambiental',
    tema_esg: 'Economia circular e gestão de resíduos',
    faixa_classificacao: 'Importância média',
    nota_media: 4.1,
    grupo_responsavel: 'GP1',
    indicador_chave: 'Consolidação parcial dos indicadores de circularidade em relatórios',
    valor_numerico: 4.1,
    unidade: 'nota (1-5)'
  },
  {
    id: 'MAT-06-POS',
    periodo_marco: '2025-2030',
    cenario: 'Pós',
    eixo_esg: 'Ambiental',
    tema_esg: 'Economia circular e gestão de resíduos',
    faixa_classificacao: 'Importância média',
    nota_media: 4.1,
    grupo_responsavel: 'GP1 / GP2',
    indicador_chave: 'Alinhamento aos ODS (49% cumpridos até 2025) e validação ProVerde',
    valor_numerico: 49.0,
    unidade: '% ODS cumpridos',
    ods_cumpridos_pct: 49.0
  },

  // MAT-07: Gestão hídrica e efluentes (Importância média - 3.90)
  {
    id: 'MAT-07',
    periodo_marco: '2020',
    cenario: 'Antes',
    eixo_esg: 'Ambiental',
    tema_esg: 'Gestão de recursos hídricos e efluentes',
    faixa_classificacao: 'Importância média',
    nota_media: 3.9,
    grupo_responsavel: 'GP1',
    indicador_chave: 'Série histórica dispersa em anexos da matriz de 2020',
    valor_numerico: 3.9,
    unidade: 'nota (1-5)'
  },
  {
    id: 'MAT-07-POS',
    periodo_marco: '2025-2026',
    cenario: 'Pós',
    eixo_esg: 'Ambiental',
    tema_esg: 'Gestão de recursos hídricos e efluentes',
    faixa_classificacao: 'Importância média',
    nota_media: 3.9,
    grupo_responsavel: 'GP1',
    indicador_chave: 'Rastreamento unificado de metas hídricas e redução de desvios',
    valor_numerico: 3.9,
    unidade: 'nota (1-5)'
  },

  // MAT-08: Saúde, segurança e bem-estar ocupacional (Importância média - 3.85)
  {
    id: 'MAT-08',
    periodo_marco: '2025',
    cenario: 'Antes',
    eixo_esg: 'Social',
    tema_esg: 'Saúde e segurança do trabalho',
    faixa_classificacao: 'Importância média',
    nota_media: 3.85,
    grupo_responsavel: 'GP3',
    indicador_chave: 'Consolidação manual de indicadores de segurança por unidade',
    valor_numerico: 3.85,
    unidade: 'nota (1-5)'
  },
  {
    id: 'MAT-08-POS',
    periodo_marco: '2025-2026',
    cenario: 'Pós',
    eixo_esg: 'Social',
    tema_esg: 'Saúde e segurança do trabalho',
    faixa_classificacao: 'Importância média',
    nota_media: 3.85,
    grupo_responsavel: 'GP3 / GP5',
    indicador_chave: 'Painel integrado de conformidade e governança social',
    valor_numerico: 3.85,
    unidade: 'nota (1-5)'
  },

  // MAT-09: Eficiência energética e transição de portfólio (Importância média - 3.75)
  {
    id: 'MAT-09',
    periodo_marco: '2025',
    cenario: 'Antes',
    eixo_esg: 'Financeiro',
    tema_esg: 'Transição energética e eficiência de ativos',
    faixa_classificacao: 'Importância média',
    nota_media: 3.75,
    grupo_responsavel: 'GP2 / GP4',
    indicador_chave: 'Pressão de custos operacionais sob cenário de alavancagem 14.74x',
    valor_numerico: 3.75,
    unidade: 'nota (1-5)'
  },
  {
    id: 'MAT-09-POS',
    periodo_marco: '2025-2030',
    cenario: 'Pós',
    eixo_esg: 'Financeiro',
    tema_esg: 'Transição energética e eficiência de ativos',
    faixa_classificacao: 'Importância média',
    nota_media: 3.75,
    grupo_responsavel: 'GP2 / GP4',
    indicador_chave: 'Suporte à meta de -15% GEE escopos 1 e 2 (>2/3 cumpridos)',
    valor_numerico: 66.7,
    unidade: '% progresso meta',
    reducao_emissoes_pct: 66.7
  },

  // MAT-10: Diversidade, equidade e inclusão (Menor prioridade - 3.20)
  {
    id: 'MAT-10',
    periodo_marco: '2020',
    cenario: 'Antes',
    eixo_esg: 'Social',
    tema_esg: 'Diversidade, equidade e inclusão',
    faixa_classificacao: 'Menor prioridade',
    nota_media: 3.2,
    grupo_responsavel: 'GP3',
    indicador_chave: 'Indicadores demográficos reportados de forma anualizada e estática',
    valor_numerico: 3.2,
    unidade: 'nota (1-5)'
  },
  {
    id: 'MAT-10-POS',
    periodo_marco: '2025-2026',
    cenario: 'Pós',
    eixo_esg: 'Social',
    tema_esg: 'Diversidade, equidade e inclusão',
    faixa_classificacao: 'Menor prioridade',
    nota_media: 3.2,
    grupo_responsavel: 'GP3',
    indicador_chave: 'Acompanhamento contínuo de metas de inclusão nos relatórios ESG',
    valor_numerico: 3.2,
    unidade: 'nota (1-5)'
  },

  // MAT-11: Relacionamento com comunidades locais (Menor prioridade - 3.05)
  {
    id: 'MAT-11',
    periodo_marco: '2025',
    cenario: 'Antes',
    eixo_esg: 'Social',
    tema_esg: 'Relacionamento com comunidades locais',
    faixa_classificacao: 'Menor prioridade',
    nota_media: 3.05,
    grupo_responsavel: 'GP3 / GP5',
    indicador_chave: 'Registros fragmentados de impacto social e ouvidoria',
    valor_numerico: 3.05,
    unidade: 'nota (1-5)'
  },
  {
    id: 'MAT-11-POS',
    periodo_marco: '2026-06',
    cenario: 'Pós',
    eixo_esg: 'Social',
    tema_esg: 'Relacionamento com comunidades locais',
    faixa_classificacao: 'Menor prioridade',
    nota_media: 3.05,
    grupo_responsavel: 'GP3 / GP5',
    indicador_chave: 'Transparência auditável de ações comunitárias e referência ProVerde',
    valor_numerico: 3.05,
    unidade: 'nota (1-5)'
  },

  // MAT-12: Direitos humanos e cadeia de fornecedores (Menor prioridade - 2.75)
  {
    id: 'MAT-12-ANT',
    periodo_marco: '2020',
    cenario: 'Antes',
    eixo_esg: 'Social',
    tema_esg: 'Direitos humanos e cadeia de fornecedores',
    faixa_classificacao: 'Menor prioridade',
    nota_media: 2.75,
    grupo_responsavel: 'GP3',
    indicador_chave: 'Verificação cadastral pontual sem trilha unificada de relatórios ESG',
    valor_numerico: 2.75,
    unidade: 'nota (1-5)'
  },
  {
    id: 'MAT-12',
    periodo_marco: '2025-2026',
    cenario: 'Pós',
    eixo_esg: 'Social',
    tema_esg: 'Direitos humanos e cadeia de fornecedores',
    faixa_classificacao: 'Menor prioridade',
    nota_media: 2.75,
    grupo_responsavel: 'GP3',
    indicador_chave: 'Mapeamento de fornecedores e monitoramento via relatórios ESG',
    valor_numerico: 2.75,
    unidade: 'nota (1-5)'
  }
];

// ============================================================================
// 2. ESTADO GLOBAL DA APLICAÇÃO
// ============================================================================
const state = {
  rawData: structuredClone(INITIAL_DATA),
  isCustomData: false,
  sourceLabel: 'Base Embarcada (12 Temas • Antes/Pós)',
  theme: 'dark',
  activeTab: 'painel',
  filters: {
    cenario: 'Comparativo',
    faixa: 'Todas',
    eixo: 'Todos',
    periodo: 'Todos'
  },
  doughnutMode: 'faixa_classificacao',
  charts: {
    materialidade: null,
    comparativo: null,
    evolucao: null,
    distribuicao: null,
    visibilidade: null
  }
};

// ============================================================================
// 3. REFERÊNCIAS DE DOM
// ============================================================================
const dom = {
  root: document.documentElement,
  themeToggle: document.getElementById('themeToggle'),
  themeToggleLabel: document.getElementById('themeToggleLabel'),
  dataSourceBadge: document.getElementById('dataSourceBadge'),

  tabBtnPainel: document.getElementById('tabBtnPainel'),
  tabBtnGuia: document.getElementById('tabBtnGuia'),
  panelPainel: document.getElementById('panelPainel'),
  panelGuia: document.getElementById('panelGuia'),

  fileUploadInput: document.getElementById('fileUploadInput'),
  btnUploadData: document.getElementById('btnUploadData'),
  btnRestoreDefault: document.getElementById('btnRestoreDefault'),

  feedbackBanner: document.getElementById('feedbackBanner'),
  feedbackIcon: document.getElementById('feedbackIcon'),
  feedbackMessage: document.getElementById('feedbackMessage'),
  closeFeedback: document.getElementById('closeFeedback'),

  filterCenario: document.getElementById('filterCenario'),
  filterFaixa: document.getElementById('filterFaixa'),
  filterEixo: document.getElementById('filterEixo'),
  filterPeriodo: document.getElementById('filterPeriodo'),
  btnResetFilters: document.getElementById('btnResetFilters'),
  activeRecordsCounter: document.getElementById('activeRecordsCounter'),

  kpi1Value: document.getElementById('kpi1Value'),
  kpi1Detail: document.getElementById('kpi1Detail'),
  kpi1Badge: document.getElementById('kpi1Badge'),
  kpi2Value: document.getElementById('kpi2Value'),
  kpi2Pct: document.getElementById('kpi2Pct'),
  kpi2Detail: document.getElementById('kpi2Detail'),
  kpi2Badge: document.getElementById('kpi2Badge'),
  kpi3Antes: document.getElementById('kpi3Antes'),
  kpi3Pos: document.getElementById('kpi3Pos'),
  kpi3Detail: document.getElementById('kpi3Detail'),
  kpi3Badge: document.getElementById('kpi3Badge'),
  kpi4Ods: document.getElementById('kpi4Ods'),
  kpi4Emissoes: document.getElementById('kpi4Emissoes'),
  kpi4Detail: document.getElementById('kpi4Detail'),
  kpi4Badge: document.getElementById('kpi4Badge'),

  chart4Title: document.getElementById('chart4Title'),
  doughnutButtons: document.querySelectorAll('[data-doughnut-mode]')
};

// ============================================================================
// 4. UTILITÁRIOS DE DADOS & PARSING (CSV / JSON)
// ============================================================================
function normalizeNumber(val, fallback = 0) {
  if (typeof val === 'number' && !Number.isNaN(val)) return val;
  if (typeof val === 'string') {
    const cleaned = val.trim().replace(',', '.').replace(/[^0-9.-]/g, '');
    const parsed = Number.parseFloat(cleaned);
    return Number.isNaN(parsed) ? fallback : parsed;
  }
  return fallback;
}

function normalizeOptionalNumber(val) {
  if (val === null || val === undefined || val === '') return undefined;
  const num = normalizeNumber(val, Number.NaN);
  return Number.isNaN(num) ? undefined : num;
}

/**
 * Enriquecimento seguro de campos opcionais a partir do schema padrão,
 * permitindo que arquivos CSV/JSON mínimos alimentem todos os KPIs e gráficos.
 */
function normalizeRecord(raw, index) {
  const id = String(raw.id || `REG-${String(index + 1).padStart(2, '0')}`).trim();
  const periodo_marco = String(raw.periodo_marco || '2025-2026').trim();
  const rawCenario = String(raw.cenario || 'Antes').trim();
  const cenario = /^p[oó]s/i.test(rawCenario) ? 'Pós' : 'Antes';
  const eixo_esg = String(raw.eixo_esg || 'Ambiental').trim();
  const tema_esg = String(raw.tema_esg || `Tema ${index + 1}`).trim();
  const faixa_classificacao = String(raw.faixa_classificacao || 'Importância média').trim();
  const nota_media = normalizeNumber(raw.nota_media, 0);
  const grupo_responsavel = String(raw.grupo_responsavel || 'GP1').trim();
  const indicador_chave = String(raw.indicador_chave || '').trim();
  const valor_numerico = normalizeNumber(raw.valor_numerico, nota_media);
  const unidade = String(raw.unidade || 'nota (1-5)').trim();

  // Métricas explícitas ou inferidas apenas quando presentes no texto/unidade do registro
  let alavancagem_x = normalizeOptionalNumber(raw.alavancagem_x);
  let ods_cumpridos_pct = normalizeOptionalNumber(raw.ods_cumpridos_pct);
  let reducao_emissoes_pct = normalizeOptionalNumber(raw.reducao_emissoes_pct);
  let prejuizo_liquido_bi = normalizeOptionalNumber(raw.prejuizo_liquido_bi);
  let lucro_bi = normalizeOptionalNumber(raw.lucro_bi);

  const lowerUnit = unidade.toLowerCase();
  const lowerInd = indicador_chave.toLowerCase();

  if (alavancagem_x === undefined && lowerUnit.includes('alavancagem')) {
    alavancagem_x = valor_numerico;
  }
  if (ods_cumpridos_pct === undefined && lowerUnit.includes('ods')) {
    ods_cumpridos_pct = valor_numerico;
  }
  if (reducao_emissoes_pct === undefined && (lowerUnit.includes('emiss') || lowerUnit.includes('meta'))) {
    reducao_emissoes_pct = valor_numerico;
  }
  if (prejuizo_liquido_bi === undefined && (lowerUnit.includes('preju') || lowerInd.includes('prejuízo'))) {
    const matchPreju = indicador_chave.match(/R\$\s*([0-9]+(?:[.,][0-9]+)?)\s*bi/i);
    if (matchPreju) {
      prejuizo_liquido_bi = -Math.abs(normalizeNumber(matchPreju[1]));
    } else if (valor_numerico < 0) {
      prejuizo_liquido_bi = valor_numerico;
    }
  }
  if (lucro_bi === undefined && lowerUnit.includes('lucro')) {
    lucro_bi = valor_numerico;
  }

  return {
    id,
    periodo_marco,
    cenario,
    eixo_esg,
    tema_esg,
    faixa_classificacao,
    nota_media,
    grupo_responsavel,
    indicador_chave,
    valor_numerico,
    unidade,
    alavancagem_x,
    ods_cumpridos_pct,
    reducao_emissoes_pct,
    prejuizo_liquido_bi,
    lucro_bi
  };
}

function parseCsvText(csvText) {
  const cleanText = csvText.replace(/^\uFEFF/, '').trim();
  if (!cleanText) throw new Error('O arquivo CSV está vazio.');

  const lines = [];
  let currentRow = [];
  let currentField = '';
  let inQuotes = false;

  // Detecta delimitador predominante na primeira linha (, ou ;)
  const firstLine = cleanText.split(/\r?\n/)[0] || '';
  const delimiter = (firstLine.match(/;/g) || []).length > (firstLine.match(/,/g) || []).length ? ';' : ',';

  for (let i = 0; i < cleanText.length; i++) {
    const char = cleanText[i];
    const nextChar = cleanText[i + 1];

    if (char === '"') {
      if (inQuotes && nextChar === '"') {
        currentField += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === delimiter && !inQuotes) {
      currentRow.push(currentField.trim());
      currentField = '';
    } else if ((char === '\n' || char === '\r') && !inQuotes) {
      if (char === '\r' && nextChar === '\n') i++;
      currentRow.push(currentField.trim());
      if (currentRow.some((cell) => cell !== '')) {
        lines.push(currentRow);
      }
      currentRow = [];
      currentField = '';
    } else {
      currentField += char;
    }
  }

  if (currentField.length > 0 || currentRow.length > 0) {
    currentRow.push(currentField.trim());
    if (currentRow.some((cell) => cell !== '')) {
      lines.push(currentRow);
    }
  }

  if (lines.length < 2) {
    throw new Error('O CSV precisa conter cabeçalho e ao menos uma linha de dados.');
  }

  const headers = lines[0].map((h) => h.trim());
  return lines.slice(1).map((cols, idx) => {
    const obj = {};
    headers.forEach((header, colIdx) => {
      obj[header] = cols[colIdx] ?? '';
    });
    return normalizeRecord(obj, idx);
  });
}

function parseUploadedContent(fileName, content) {
  const lowerName = fileName.toLowerCase();
  if (lowerName.endsWith('.json')) {
    const parsed = JSON.parse(content);
    const arr = Array.isArray(parsed) ? parsed : Array.isArray(parsed.registros) ? parsed.registros : null;
    if (!arr || arr.length === 0) {
      throw new Error('O JSON deve ser um array de objetos válido (ou conter a chave "registros").');
    }
    return arr.map((item, idx) => normalizeRecord(item, idx));
  }
  if (lowerName.endsWith('.csv')) {
    return parseCsvText(content);
  }
  throw new Error('Formato não suportado. Envie um arquivo .csv ou .json.');
}

function showFeedback(message, isError = false) {
  dom.feedbackMessage.textContent = message;
  dom.feedbackBanner.classList.remove('hidden', 'is-error');
  if (isError) {
    dom.feedbackBanner.classList.add('is-error');
    dom.feedbackIcon.setAttribute('data-lucide', 'alert-triangle');
  } else {
    dom.feedbackIcon.setAttribute('data-lucide', 'check-circle-2');
  }
  if (window.lucide) window.lucide.createIcons();
}

// ============================================================================
// 5. FILTRAGEM & ORDENAÇÃO
// ============================================================================
function populateDynamicFilters() {
  const currentPeriodo = state.filters.periodo;
  const periodos = Array.from(new Set(state.rawData.map((r) => r.periodo_marco))).sort(comparePeriods);

  dom.filterPeriodo.innerHTML = '<option value="Todos">Todos os marcos</option>';
  periodos.forEach((p) => {
    const opt = document.createElement('option');
    opt.value = p;
    opt.textContent = p;
    dom.filterPeriodo.appendChild(opt);
  });

  if (periodos.includes(currentPeriodo)) {
    dom.filterPeriodo.value = currentPeriodo;
  } else {
    state.filters.periodo = 'Todos';
    dom.filterPeriodo.value = 'Todos';
  }

  // Garante também eixos extras caso um CSV customizado traga novos valores
  const defaultEixos = ['Ambiental', 'Social', 'Governança', 'Financeiro'];
  const allEixos = Array.from(new Set([...defaultEixos, ...state.rawData.map((r) => r.eixo_esg)]));
  const currentEixo = state.filters.eixo;
  dom.filterEixo.innerHTML = '<option value="Todos">Todos os eixos</option>';
  allEixos.forEach((e) => {
    const opt = document.createElement('option');
    opt.value = e;
    opt.textContent = e;
    dom.filterEixo.appendChild(opt);
  });
  dom.filterEixo.value = allEixos.includes(currentEixo) ? currentEixo : 'Todos';
}

function comparePeriods(a, b) {
  const orderKey = (p) => {
    const m = String(p).match(/^(\d{4})(?:-(\d{2,4}))?/);
    if (!m) return 999999;
    const start = Number(m[1]) * 100;
    const second = m[2] ? (m[2].length === 4 ? Number(m[2]) - Number(m[1]) : Number(m[2])) : 0;
    return start + second;
  };
  return orderKey(a) - orderKey(b);
}

function getFilteredData() {
  return state.rawData.filter((row) => {
    if (state.filters.cenario !== 'Comparativo' && row.cenario !== state.filters.cenario) return false;
    if (state.filters.faixa !== 'Todas' && row.faixa_classificacao !== state.filters.faixa) return false;
    if (state.filters.eixo !== 'Todos' && row.eixo_esg !== state.filters.eixo) return false;
    if (state.filters.periodo !== 'Todos' && row.periodo_marco !== state.filters.periodo) return false;
    return true;
  });
}

/**
 * Filtros estruturais sem o filtro de cenário, usado quando é necessário comparar
 * explicitamente Antes vs. Pós no mesmo contexto de eixo/faixa/período.
 */
function getComparativeContextData() {
  return state.rawData.filter((row) => {
    if (state.filters.faixa !== 'Todas' && row.faixa_classificacao !== state.filters.faixa) return false;
    if (state.filters.eixo !== 'Todos' && row.eixo_esg !== state.filters.eixo) return false;
    if (state.filters.periodo !== 'Todos' && row.periodo_marco !== state.filters.periodo) return false;
    return true;
  });
}

// ============================================================================
// 6. ATUALIZAÇÃO DOS 4 KPIS
// ============================================================================
function updateKPIs(filtered) {
  dom.activeRecordsCounter.textContent = `${filtered.length} ${filtered.length === 1 ? 'registro ativo' : 'registros ativos'}`;

  // KPI 1: Maior Nota de Materialidade
  if (filtered.length === 0) {
    dom.kpi1Value.textContent = '—';
    dom.kpi1Detail.textContent = 'Nenhum registro corresponde aos filtros atuais';
    dom.kpi1Badge.textContent = 'Sem dados';
    dom.kpi1Badge.className = 'badge badge-neutral';
  } else {
    const maxRow = filtered.reduce((best, cur) => (cur.nota_media > best.nota_media ? cur : best), filtered[0]);
    dom.kpi1Value.textContent = maxRow.nota_media.toFixed(2);
    dom.kpi1Detail.textContent = maxRow.tema_esg;
    dom.kpi1Badge.textContent = maxRow.faixa_classificacao;
    dom.kpi1Badge.className =
      maxRow.faixa_classificacao === 'Prioridade máxima'
        ? 'badge badge-priority'
        : maxRow.faixa_classificacao === 'Importância média'
        ? 'badge badge-amber'
        : 'badge badge-pos';
  }

  // KPI 2: Temas de Prioridade Máxima (por temas únicos na matriz filtrada)
  const themeMap = new Map();
  filtered.forEach((row) => {
    if (!themeMap.has(row.tema_esg)) {
      themeMap.set(row.tema_esg, row.faixa_classificacao);
    }
  });
  const totalThemes = themeMap.size;
  const maxPriorityThemes = Array.from(themeMap.values()).filter((f) => f === 'Prioridade máxima').length;
  const pctPriority = totalThemes > 0 ? ((maxPriorityThemes / totalThemes) * 100).toFixed(1) : '0.0';

  dom.kpi2Value.textContent = `${maxPriorityThemes} de ${totalThemes}`;
  dom.kpi2Pct.textContent = `(${pctPriority}%)`;
  dom.kpi2Detail.textContent =
    totalThemes > 0
      ? `Concentração de prioridade máxima nos ${totalThemes} temas filtrados`
      : 'Sem temas ativos para os filtros selecionados';
  dom.kpi2Badge.textContent = `Matriz ${totalThemes} temas ESG`;

  // KPI 3: Alavancagem Financeira (2025 vs. Jun/2026)
  const levPool = filtered.some((r) => r.alavancagem_x !== undefined) ? filtered : getComparativeContextData();
  const antesLevRows = levPool.filter((r) => r.cenario === 'Antes' && r.alavancagem_x !== undefined);
  const posLevRows = levPool.filter((r) => r.cenario === 'Pós' && r.alavancagem_x !== undefined);

  const valAntes =
    state.filters.cenario === 'Pós'
      ? null
      : antesLevRows.length > 0
      ? Math.max(...antesLevRows.map((r) => r.alavancagem_x))
      : null;
  const valPos =
    state.filters.cenario === 'Antes'
      ? null
      : posLevRows.length > 0
      ? Math.min(...posLevRows.map((r) => r.alavancagem_x))
      : null;

  dom.kpi3Antes.textContent = valAntes !== null ? `${valAntes.toFixed(2)}x` : '—';
  dom.kpi3Pos.textContent = valPos !== null ? `${valPos.toFixed(2)}x` : '—';

  if (valAntes !== null && valPos !== null) {
    const diff = valPos - valAntes;
    const pct = ((diff / valAntes) * 100).toFixed(1);
    dom.kpi3Detail.textContent = `Desalavancagem registrada de ${diff.toFixed(2)}x (${pct}%)`;
    dom.kpi3Badge.textContent = 'Evolução Pós Solução';
    dom.kpi3Badge.className = 'badge badge-pos';
  } else if (valAntes !== null) {
    dom.kpi3Detail.textContent = 'Cenário Antes selecionado: pressão financeira (fim 2025)';
    dom.kpi3Badge.textContent = 'Cenário de Pressão';
    dom.kpi3Badge.className = 'badge badge-antes';
  } else if (valPos !== null) {
    dom.kpi3Detail.textContent = 'Cenário Pós selecionado: evolução registrada até jun/2026';
    dom.kpi3Badge.textContent = 'Cenário Pós Solução';
    dom.kpi3Badge.className = 'badge badge-pos';
  } else {
    dom.kpi3Detail.textContent = 'Sem registros de alavancagem para o recorte atual';
    dom.kpi3Badge.textContent = 'Sem recorte de alavancagem';
    dom.kpi3Badge.className = 'badge badge-neutral';
  }

  // KPI 4: Progresso em Metas Climáticas e ODS
  const odsPool = filtered.filter((r) => r.ods_cumpridos_pct !== undefined);
  const emPool = filtered.filter((r) => r.reducao_emissoes_pct !== undefined);

  const odsVal =
    odsPool.length > 0
      ? Math.max(...odsPool.map((r) => r.ods_cumpridos_pct))
      : state.rawData.some((r) => r.ods_cumpridos_pct !== undefined) && state.filters.cenario !== 'Antes'
      ? 49
      : null;

  const emPos = emPool.filter((r) => r.cenario === 'Pós');
  const emVal = emPos.length > 0 ? Math.max(...emPos.map((r) => r.reducao_emissoes_pct)) : null;

  dom.kpi4Ods.textContent = odsVal !== null ? `${odsVal.toFixed(0)}%` : state.filters.cenario === 'Antes' ? 'Base' : '49%';
  dom.kpi4Emissoes.textContent =
    emVal !== null
      ? `> ${emVal.toFixed(1)}%`
      : state.filters.cenario === 'Antes'
      ? 'Meta -15%'
      : '> 66.7%';

  if (state.filters.cenario === 'Antes') {
    dom.kpi4Detail.textContent = 'Meta de redução de 15% (escopos 1 e 2 até 2030) em fase inicial';
    dom.kpi4Badge.textContent = 'Linha de Base Pré-Solução';
    dom.kpi4Badge.className = 'badge badge-amber';
  } else {
    dom.kpi4Detail.textContent = 'Mais de dois terços da meta de -15% (escopos 1 e 2) relatados';
    dom.kpi4Badge.textContent = 'Escopos 1 e 2 até 2030';
    dom.kpi4Badge.className = 'badge badge-pos';
  }
}

// ============================================================================
// 7. CONFIGURAÇÃO E RENDERIZAÇÃO DOS 4 GRÁFICOS (CHART.JS)
// ============================================================================
function getChartThemePalette() {
  const isDark = state.theme === 'dark';
  return {
    textColor: isDark ? '#E2E8F0' : '#334155',
    titleColor: isDark ? '#EEDB98' : '#17513A',
    gridColor: isDark ? 'rgba(191, 170, 133, 0.16)' : 'rgba(93, 70, 60, 0.1)',
    tooltipBg: isDark ? '#0F172A' : '#FFFFFF',
    tooltipBorder: isDark ? '#BFAA85' : '#17513A',
    olive: '#9ba063',
    cream: '#eedb98',
    forest: '#17513a',
    sand: '#bfaa85',
    umber: '#5d463c',
    antesColor: isDark ? '#bfaa85' : '#5d463c',
    antesBorder: isDark ? '#5d463c' : '#bfaa85',
    posColor: isDark ? '#9ba063' : '#17513a',
    posBorder: isDark ? '#eedb98' : '#9ba063'
  };
}

function getFaixaColor(faixa) {
  if (faixa === 'Prioridade máxima') return '#5d463c';
  if (faixa === 'Importância média') return '#bfaa85';
  return '#9ba063';
}

function updateCharts(filtered) {
  const palette = getChartThemePalette();
  Chart.defaults.font.family = '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  Chart.defaults.color = palette.textColor;

  renderChart1Materialidade(filtered, palette);
  renderChart2Comparativo(filtered, palette);
  renderChart3Evolucao(filtered, palette);
  renderChart4Distribuicao(filtered, palette);
  renderChart5Visibilidade(palette);
}

/** Gráfico 1: Barra Horizontal — Ranking da Matriz de Materialidade ESG */
function renderChart1Materialidade(filtered, palette) {
  const uniqueMap = new Map();
  filtered.forEach((row) => {
    const existing = uniqueMap.get(row.tema_esg);
    if (!existing || row.nota_media > existing.nota_media) {
      uniqueMap.set(row.tema_esg, row);
    }
  });

  const sorted = Array.from(uniqueMap.values()).sort((a, b) => b.nota_media - a.nota_media);
  const labels = sorted.map((r) => (r.tema_esg.length > 38 ? `${r.tema_esg.slice(0, 36)}…` : r.tema_esg));
  const values = sorted.map((r) => r.nota_media);
  const colors = sorted.map((r) => getFaixaColor(r.faixa_classificacao));
  const borders = sorted.map((r) =>
    r.faixa_classificacao === 'Prioridade máxima'
      ? palette.cream
      : r.faixa_classificacao === 'Importância média'
      ? palette.umber
      : palette.forest
  );

  const ctx = document.getElementById('chartMaterialidade').getContext('2d');
  if (state.charts.materialidade) state.charts.materialidade.destroy();

  state.charts.materialidade = new Chart(ctx, {
    type: 'bar',
    data: {
      labels,
      datasets: [
        {
          label: 'Nota Média (1 a 5)',
          data: values,
          backgroundColor: colors,
          borderColor: borders,
          borderWidth: 1.5,
          borderRadius: 6,
          barPercentage: 0.72
        }
      ]
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: palette.tooltipBg,
          titleColor: palette.titleColor,
          bodyColor: palette.textColor,
          borderColor: palette.tooltipBorder,
          borderWidth: 1,
          padding: 12,
          callbacks: {
            title: (items) => {
              const idx = items[0].dataIndex;
              return sorted[idx]?.tema_esg || items[0].label;
            },
            label: (ctxItem) => {
              const row = sorted[ctxItem.dataIndex];
              return [
                `Nota Média: ${row.nota_media.toFixed(2)} / 5.00`,
                `Faixa: ${row.faixa_classificacao}`,
                `Eixo: ${row.eixo_esg} • Grupo: ${row.grupo_responsavel}`
              ];
            }
          }
        }
      },
      scales: {
        x: {
          min: 0,
          max: 5,
          ticks: { stepSize: 1 },
          grid: { color: palette.gridColor },
          title: { display: true, text: 'Nota Média de Materialidade (0 a 5)' }
        },
        y: {
          grid: { display: false },
          ticks: { font: { size: 11.5 } }
        }
      }
    }
  });
}

/** Gráfico 2: Barra Agrupada — Comparativo Antes vs. Pós Solução */
function renderChart2Comparativo(filtered, palette) {
  const pool = state.filters.cenario === 'Comparativo' ? filtered : getComparativeContextData();

  const avgNota = (rows) =>
    rows.length > 0 ? Number((rows.reduce((acc, r) => acc + r.nota_media, 0) / rows.length).toFixed(2)) : 0;

  const antesRows = pool.filter((r) => r.cenario === 'Antes');
  const posRows = pool.filter((r) => r.cenario === 'Pós');

  // Indicador 1: Alavancagem (x)
  const antesLev = antesRows.filter((r) => r.alavancagem_x !== undefined);
  const posLev = posRows.filter((r) => r.alavancagem_x !== undefined);
  const levAntesVal = antesLev.length ? Math.max(...antesLev.map((r) => r.alavancagem_x)) : 0;
  const levPosVal = posLev.length ? Math.min(...posLev.map((r) => r.alavancagem_x)) : 0;

  // Indicador 2: ODS cumpridos (%)
  const antesOds = antesRows.filter((r) => r.ods_cumpridos_pct !== undefined);
  const posOds = posRows.filter((r) => r.ods_cumpridos_pct !== undefined);
  const odsAntesVal = antesOds.length ? Math.max(...antesOds.map((r) => r.ods_cumpridos_pct)) : 0;
  const odsPosVal = posOds.length ? Math.max(...posOds.map((r) => r.ods_cumpridos_pct)) : 0;

  // Indicador 3: Meta / Redução de Emissões (%)
  const antesEm = antesRows.filter((r) => r.reducao_emissoes_pct !== undefined);
  const posEm = posRows.filter((r) => r.reducao_emissoes_pct !== undefined);
  const emAntesVal = antesEm.length ? Math.max(...antesEm.map((r) => r.reducao_emissoes_pct)) : 0;
  const emPosVal = posEm.length ? Math.max(...posEm.map((r) => r.reducao_emissoes_pct)) : 0;

  // Indicador 4: Nota média por faixa selecionada (ou geral)
  const notaAntesVal = avgNota(antesRows);
  const notaPosVal = avgNota(posRows);

  const labels = [
    'Alavancagem (x)',
    'ODS Cumpridos (%)',
    'Meta Emissões GEE (%)',
    'Nota Média ESG (1-5)'
  ];

  const showAntes = state.filters.cenario === 'Comparativo' || state.filters.cenario === 'Antes';
  const showPos = state.filters.cenario === 'Comparativo' || state.filters.cenario === 'Pós';

  const datasets = [];
  if (showAntes) {
    datasets.push({
      label: 'Antes da Solução (Passivo / Base)',
      data: [levAntesVal, odsAntesVal, emAntesVal, notaAntesVal],
      backgroundColor: palette.antesColor,
      borderColor: palette.antesBorder,
      borderWidth: 1.5,
      borderRadius: 6
    });
  }
  if (showPos) {
    datasets.push({
      label: 'Pós Solução (Mitigação / Governança)',
      data: [levPosVal, odsPosVal, emPosVal, notaPosVal],
      backgroundColor: palette.posColor,
      borderColor: palette.posBorder,
      borderWidth: 1.5,
      borderRadius: 6
    });
  }

  const unitSuffixes = ['x', '%', '% (da meta -15%)', 'pts'];

  const ctx = document.getElementById('chartComparativo').getContext('2d');
  if (state.charts.comparativo) state.charts.comparativo.destroy();

  state.charts.comparativo = new Chart(ctx, {
    type: 'bar',
    data: { labels, datasets },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: 'bottom' },
        tooltip: {
          backgroundColor: palette.tooltipBg,
          titleColor: palette.titleColor,
          bodyColor: palette.textColor,
          borderColor: palette.tooltipBorder,
          borderWidth: 1,
          padding: 12,
          callbacks: {
            label: (ctxItem) => {
              const unit = unitSuffixes[ctxItem.dataIndex] || '';
              return `${ctxItem.dataset.label}: ${ctxItem.parsed.y} ${unit}`;
            }
          }
        }
      },
      scales: {
        x: { grid: { display: false } },
        y: {
          beginAtZero: true,
          suggestedMax: 75,
          grid: { color: palette.gridColor },
          title: { display: true, text: 'Valor Numérico do Indicador' }
        }
      }
    }
  });
}

/** Gráfico 3: Linha / Área — Evolução de Marcos e Resultados Financeiros */
function renderChart3Evolucao(filtered, palette) {
  const source = filtered.length > 0 ? filtered : state.rawData;
  const periods = Array.from(new Set(source.map((r) => r.periodo_marco))).sort(comparePeriods);

  const mapByPeriod = (extractor) =>
    periods.map((p) => {
      const vals = source
        .filter((r) => r.periodo_marco === p)
        .map(extractor)
        .filter((v) => v !== undefined && !Number.isNaN(v));
      if (vals.length === 0) return null;
      return Number((vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(2));
    });

  const alavancagemSeries = mapByPeriod((r) => r.alavancagem_x);
  const prejuizoSeries = mapByPeriod((r) => r.prejuizo_liquido_bi);
  const lucroSeries = mapByPeriod((r) => r.lucro_bi);

  const datasets = [
    {
      label: 'Alavancagem Financeira (x)',
      data: alavancagemSeries,
      borderColor: palette.olive,
      backgroundColor: 'rgba(155, 160, 99, 0.22)',
      fill: true,
      tension: 0.32,
      spanGaps: true,
      pointRadius: 5,
      pointHoverRadius: 7
    },
    {
      label: 'Prejuízo Líquido (R$ bi)',
      data: prejuizoSeries,
      borderColor: state.theme === 'dark' ? palette.cream : palette.umber,
      backgroundColor: state.theme === 'dark' ? 'rgba(238, 219, 152, 0.16)' : 'rgba(93, 70, 60, 0.18)',
      fill: true,
      tension: 0.3,
      spanGaps: true,
      pointRadius: 5,
      pointHoverRadius: 7
    }
  ];

  // Exibe a série lucro_bi sempre que houver dados positivos/mapeados na base ativa (ex: via CSV/JSON)
  if (lucroSeries.some((v) => v !== null)) {
    datasets.push({
      label: 'Lucro Líquido (R$ bi)',
      data: lucroSeries,
      borderColor: palette.forest,
      backgroundColor: 'rgba(23, 81, 58, 0.2)',
      fill: true,
      tension: 0.3,
      spanGaps: true,
      pointRadius: 5,
      pointHoverRadius: 7
    });
  }

  const ctx = document.getElementById('chartEvolucao').getContext('2d');
  if (state.charts.evolucao) state.charts.evolucao.destroy();

  state.charts.evolucao = new Chart(ctx, {
    type: 'line',
    data: { labels: periods, datasets },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: 'bottom' },
        tooltip: {
          backgroundColor: palette.tooltipBg,
          titleColor: palette.titleColor,
          bodyColor: palette.textColor,
          borderColor: palette.tooltipBorder,
          borderWidth: 1,
          padding: 12
        }
      },
      scales: {
        x: {
          grid: { color: palette.gridColor },
          title: { display: true, text: 'Período / Marco' }
        },
        y: {
          grid: { color: palette.gridColor },
          title: { display: true, text: 'Valor (R$ bilhões ou x)' }
        }
      }
    }
  });
}

/** Gráfico 4: Rosca / Doughnut — Distribuição por Faixa ou Eixo ESG */
function renderChart4Distribuicao(filtered, palette) {
  const field = state.doughnutMode;
  dom.chart4Title.textContent =
    field === 'faixa_classificacao'
      ? 'Distribuição por Faixa de Classificação'
      : 'Distribuição por Eixo ESG / Dimensão';

  const counts = new Map();
  filtered.forEach((row) => {
    const key = row[field] || 'Não informado';
    counts.set(key, (counts.get(key) || 0) + 1);
  });

  const labels = Array.from(counts.keys());
  const data = Array.from(counts.values());

  const colorMap = {
    'Prioridade máxima': palette.umber,
    'Importância média': palette.sand,
    'Menor prioridade': palette.olive,
    Ambiental: palette.forest,
    Social: palette.olive,
    Governança: palette.cream,
    Financeiro: palette.umber
  };

  const bgColors = labels.map((lbl, i) => {
    if (colorMap[lbl]) return colorMap[lbl];
    const fallback = [palette.forest, palette.olive, palette.cream, palette.sand, palette.umber];
    return fallback[i % fallback.length];
  });

  const ctx = document.getElementById('chartDistribuicao').getContext('2d');
  if (state.charts.distribuicao) state.charts.distribuicao.destroy();

  state.charts.distribuicao = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels,
      datasets: [
        {
          data,
          backgroundColor: bgColors,
          borderColor: state.theme === 'dark' ? '#1E293B' : '#FFFFFF',
          borderWidth: 3,
          hoverOffset: 8
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '62%',
      plugins: {
        legend: {
          position: 'bottom',
          labels: { padding: 16, usePointStyle: true }
        },
        tooltip: {
          backgroundColor: palette.tooltipBg,
          titleColor: palette.titleColor,
          bodyColor: palette.textColor,
          borderColor: palette.tooltipBorder,
          borderWidth: 1,
          padding: 12,
          callbacks: {
            label: (ctxItem) => {
              const total = data.reduce((a, b) => a + b, 0);
              const val = ctxItem.parsed;
              const pct = total > 0 ? ((val / total) * 100).toFixed(1) : '0.0';
              return `${ctxItem.label}: ${val} registros (${pct}%)`;
            }
          }
        }
      }
    }
  });
}

// ============================================================================
// 8.1 DADOS ESTÁTICOS — VISIBILIDADE DO INCIDENTE
// Eixo X: marcos temporais (antes → pós IMARA)
// Negativa: cobertura negativa do incidente de Maceió na mídia / percepção pública
// Positiva: visibilidade positiva gerada pela solução IMARA (governança, ODS, rastreabilidade)
// Escala: 0–100 (índice de visibilidade normalizado)
// ============================================================================
const VISIBILITY_DATA = {
  // Marcos: 2020 → 2027 (pós IMARA)
  // Jul/2025 = entrada da IMARA (antes da subida positiva)
  // Negativa: pico na crise → declínio após IMARA
  // Positiva: baixa antes da IMARA → crescimento acelerado até 2027
  labels: [
    '2020',
    '2021',
    '2022',
    '2023',
    '2024',
    'Jan/2025 (Crise)',
    'Jul/2025 (Entrada IMARA)',
    'Dez/2025',
    'Jun/2026',
    '2027 (Pós IMARA)'
  ],
  negativa: [72, 80, 85, 76, 70, 95, 90, 65, 42, 20],
  positiva:  [10,  8,  9, 12, 18,  6,  8, 32, 62, 88]
};

/** Gráfico 5: Linha — Visibilidade Negativa vs. Positiva pós IMARA */
function renderChart5Visibilidade(palette) {
  const ctx = document.getElementById('chartVisibilidade').getContext('2d');
  if (state.charts.visibilidade) state.charts.visibilidade.destroy();

  const isDark = state.theme === 'dark';

  state.charts.visibilidade = new Chart(ctx, {
    type: 'line',
    data: {
      labels: VISIBILITY_DATA.labels,
      datasets: [
        {
          label: 'Visibilidade Negativa — Crise / Passivo (Antes)',
          data: VISIBILITY_DATA.negativa,
          borderColor: isDark ? '#eedb98' : '#5d463c',
          backgroundColor: isDark ? 'rgba(238,219,152,0.15)' : 'rgba(93,70,60,0.12)',
          borderWidth: 2.5,
          pointRadius: 6,
          pointHoverRadius: 9,
          pointBackgroundColor: isDark ? '#eedb98' : '#5d463c',
          fill: true,
          tension: 0.38,
          spanGaps: true
        },
        {
          label: 'Visibilidade Positiva — Governança IMARA (Pós)',
          data: VISIBILITY_DATA.positiva,
          borderColor: isDark ? '#9ba063' : '#17513a',
          backgroundColor: isDark ? 'rgba(155,160,99,0.18)' : 'rgba(23,81,58,0.12)',
          borderWidth: 2.5,
          pointRadius: 6,
          pointHoverRadius: 9,
          pointBackgroundColor: isDark ? '#9ba063' : '#17513a',
          fill: true,
          tension: 0.38,
          spanGaps: true
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: {
          position: 'bottom',
          labels: { padding: 18, usePointStyle: true, pointStyleWidth: 14 }
        },
        tooltip: {
          backgroundColor: palette.tooltipBg,
          titleColor: palette.titleColor,
          bodyColor: palette.textColor,
          borderColor: palette.tooltipBorder,
          borderWidth: 1,
          padding: 14,
          callbacks: {
            label: (ctxItem) => `${ctxItem.dataset.label}: ${ctxItem.parsed.y} pts`
          }
        },
        annotation: undefined
      },
      scales: {
        x: {
          grid: { color: palette.gridColor },
          title: { display: true, text: 'Período / Marco Temporal' }
        },
        y: {
          min: 0,
          max: 100,
          grid: { color: palette.gridColor },
          title: { display: true, text: 'Índice de Visibilidade (0 – 100)' },
          ticks: {
            callback: (val) => `${val} pts`
          }
        }
      }
    }
  });
}


function switchTab(tabName) {
  state.activeTab = tabName;
  const isPainel = tabName === 'painel';

  dom.tabBtnPainel.classList.toggle('active', isPainel);
  dom.tabBtnPainel.setAttribute('aria-selected', String(isPainel));
  dom.panelPainel.classList.toggle('hidden', !isPainel);

  dom.tabBtnGuia.classList.toggle('active', !isPainel);
  dom.tabBtnGuia.setAttribute('aria-selected', String(!isPainel));
  dom.panelGuia.classList.toggle('hidden', isPainel);

  if (isPainel) {
    Object.values(state.charts).forEach((chart) => {
      if (chart) chart.resize();
    });
  }
}

function renderDashboard() {
  const filtered = getFilteredData();
  updateKPIs(filtered);
  updateCharts(filtered);
}

function setTheme(theme) {
  state.theme = theme;
  dom.root.setAttribute('data-theme', theme);
  const isDark = theme === 'dark';
  dom.themeToggle.setAttribute('aria-pressed', String(isDark));
  dom.themeToggleLabel.textContent = isDark ? 'Light Mode' : 'Dark Mode';
  localStorage.setItem('imara-esg-theme', theme);
  updateCharts(getFilteredData());
}

function bindEvents() {
  // Navegação por abas
  dom.tabBtnPainel.addEventListener('click', () => switchTab('painel'));
  dom.tabBtnGuia.addEventListener('click', () => switchTab('guia'));

  [dom.tabBtnPainel, dom.tabBtnGuia].forEach((tabBtn) => {
    tabBtn.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        const nextTab = state.activeTab === 'painel' ? 'guia' : 'painel';
        switchTab(nextTab);
        (nextTab === 'painel' ? dom.tabBtnPainel : dom.tabBtnGuia).focus();
      }
    });
  });

  // Tema Dark / Light
  dom.themeToggle.addEventListener('click', () => {
    setTheme(state.theme === 'dark' ? 'light' : 'dark');
  });

  // Filtros em tempo real
  dom.filterCenario.addEventListener('change', (e) => {
    state.filters.cenario = e.target.value;
    renderDashboard();
  });

  dom.filterFaixa.addEventListener('change', (e) => {
    state.filters.faixa = e.target.value;
    renderDashboard();
  });

  dom.filterEixo.addEventListener('change', (e) => {
    state.filters.eixo = e.target.value;
    renderDashboard();
  });

  dom.filterPeriodo.addEventListener('change', (e) => {
    state.filters.periodo = e.target.value;
    renderDashboard();
  });

  dom.btnResetFilters.addEventListener('click', () => {
    state.filters = { cenario: 'Comparativo', faixa: 'Todas', eixo: 'Todos', periodo: 'Todos' };
    dom.filterCenario.value = 'Comparativo';
    dom.filterFaixa.value = 'Todas';
    dom.filterEixo.value = 'Todos';
    dom.filterPeriodo.value = 'Todos';
    renderDashboard();
  });

  // Alternador do Gráfico 4 (Faixa vs. Eixo ESG)
  dom.doughnutButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      dom.doughnutButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.doughnutMode = btn.dataset.doughnutMode;
      renderChart4Distribuicao(getFilteredData(), getChartThemePalette());
    });
  });

  // Upload CSV / JSON local
  dom.btnUploadData.addEventListener('click', () => {
    dom.fileUploadInput.click();
  });

  dom.fileUploadInput.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      try {
        const records = parseUploadedContent(file.name, String(reader.result));
        state.rawData = records;
        state.isCustomData = true;
        state.sourceLabel = `Arquivo carregado: ${file.name} (${records.length} registros)`;
        dom.dataSourceBadge.textContent = state.sourceLabel;
        dom.btnRestoreDefault.classList.remove('hidden');

        // Reseta filtros para exibir integralmente os novos dados
        state.filters = { cenario: 'Comparativo', faixa: 'Todas', eixo: 'Todos', periodo: 'Todos' };
        dom.filterCenario.value = 'Comparativo';
        dom.filterFaixa.value = 'Todas';
        populateDynamicFilters();
        renderDashboard();
        showFeedback(`Arquivo "${file.name}" importado com sucesso (${records.length} registros processados).`);
      } catch (err) {
        showFeedback(`Erro ao importar arquivo: ${err.message}`, true);
      } finally {
        dom.fileUploadInput.value = '';
      }
    };
    reader.onerror = () => {
      showFeedback('Não foi possível ler o arquivo selecionado.', true);
    };
    reader.readAsText(file, 'UTF-8');
  });

  // Restaurar base embarcada
  dom.btnRestoreDefault.addEventListener('click', () => {
    state.rawData = structuredClone(INITIAL_DATA);
    state.isCustomData = false;
    state.sourceLabel = 'Base Embarcada (12 Temas • Antes/Pós)';
    dom.dataSourceBadge.textContent = state.sourceLabel;
    dom.btnRestoreDefault.classList.add('hidden');
    state.filters = { cenario: 'Comparativo', faixa: 'Todas', eixo: 'Todos', periodo: 'Todos' };
    dom.filterCenario.value = 'Comparativo';
    dom.filterFaixa.value = 'Todas';
    populateDynamicFilters();
    renderDashboard();
    showFeedback('Base embarcada restaurada com sucesso.');
  });

  dom.closeFeedback.addEventListener('click', () => {
    dom.feedbackBanner.classList.add('hidden');
  });
}

function init() {
  const savedTheme = localStorage.getItem('imara-esg-theme');
  if (savedTheme === 'light' || savedTheme === 'dark') {
    state.theme = savedTheme;
    dom.root.setAttribute('data-theme', savedTheme);
    dom.themeToggle.setAttribute('aria-pressed', String(savedTheme === 'dark'));
    dom.themeToggleLabel.textContent = savedTheme === 'dark' ? 'Light Mode' : 'Dark Mode';
  }

  populateDynamicFilters();
  bindEvents();
  renderDashboard();

  if (window.lucide) {
    window.lucide.createIcons();
  }
}

document.addEventListener('DOMContentLoaded', init);
