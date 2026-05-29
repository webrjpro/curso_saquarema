/* ═══════════════════════════════════════════════════════════════════
   CURSO MÁXIMO - PLATAFORMA DE ESTUDOS ULTRA-PREMIUM
   Assistente Administrativo - Câmara Municipal de Saquarema/RJ
   Edital 01/2026 | JavaScript Completo | LocalStorage
   ═══════════════════════════════════════════════════════════════════ */

// ─── DADOS DAS MATÉRIAS ───
const SUBJECTS = [
  { id: 'portugues', name: 'Português', icon: '📝', color: '#3b82f6', questions: 10 },
  { id: 'matematica', name: 'Matemática', icon: '📐', color: '#8b5cf6', questions: 10 },
  { id: 'informatica', name: 'Informática', icon: '💻', color: '#06b6d4', questions: 10 },
  { id: 'conhecimentos', name: 'Conhecimentos Gerais', icon: '🌎', color: '#f59e0b', questions: 10 }
];

// ─── AULAS COMPLETAS (20 aulas) ───
const LESSONS = [
  // ═══ PORTUGUÊS ═══
  { id: 'pt1', subject: 'portugues', title: 'Interpretação de Texto',
    summary: 'A interpretação de texto é a base de qualquer prova. Saber ler com atenção e identificar a ideia central evita erros bobos.',
    concepts: [
      { title: 'Ideia Central', content: 'Todo texto tem uma ideia principal. Leia o primeiro e último parágrafo com atenção — geralmente a tese está ali.' },
      { title: 'Inferência', content: 'Inferir é "ler nas entrelinhas". A banca pergunta o que o autor quis dizer, não o que está escrito literalmente.' },
      { title: 'Tipos de Texto', content: 'Narrativo (conta história), Descritivo (detalha algo), Dissertativo (defende ideia), Injuntivo (dá instruções).' }
    ],
    macpieces: ['🧠 MACETE: Releia o enunciado antes de marcar. Muitas vezes a resposta está no texto, basta localizar.', '📌 Palavras como "EXCETO", "INCORRETO", "NÃO" mudam totalmente a resposta.'],
    traps: ['⚠️ Cuidado com alternativas que parecem certas mas extrapolam o texto.', '⚠️ Não confunda opinião do autor com fatos do texto.'],
    fixationQuestions: [
      { q: 'O que é inferência textual?', a: 'É a interpretação do que está implícito, não dito diretamente no texto.' },
      { q: 'Qual a diferença entre texto narrativo e dissertativo?', a: 'Narrativo conta uma história; dissertativo defende um ponto de vista.' }
    ]
  },
  { id: 'pt2', subject: 'portugues', title: 'Ortografia e Acentuação',
    summary: 'Regras de acentuação e ortografia são cobradas diretamente. Memorize as regras mais comuns e pratique com exercícios.',
    concepts: [
      { title: 'Oxítonas', content: 'Acentuam-se quando terminam em A(s), E(s), O(s), EM, ENS. Ex: café, parabéns, avô.' },
      { title: 'Paroxítonas', content: 'Acentuam-se quando NÃO terminam em A(s), E(s), O(s), EM, ENS. Ex: fácil, caráter, bíceps.' },
      { title: 'Proparoxítonas', content: 'TODAS são acentuadas. Ex: lâmpada, pêssego, último.' }
    ],
    macpieces: ['🧠 MACETE PROPAROXÍTONA: "Todas Pro Paro Xí To Nas são acentuadas" — sem exceção!', '📌 S ou Z no final? Se der pra substituir por "-eza", use Z (beleza). Se for "-esa", use S (princesa).'],
    traps: ['⚠️ "Por que" junto/separado: separado = pergunta ou explicação; junto = pois/porque.'],
    fixationQuestions: [
      { q: 'Todas as proparoxítonas são acentuadas?', a: 'Sim, sem exceção.' },
      { q: 'Quando acentuamos oxítonas?', a: 'Quando terminam em A(s), E(s), O(s), EM, ENS.' }
    ]
  },
  { id: 'pt3', subject: 'portugues', title: 'Classes de Palavras',
    summary: 'Saber identificar substantivos, adjetivos, verbos e outras classes é essencial para resolver questões de gramática.',
    concepts: [
      { title: 'Substantivo', content: 'Nomeia seres, coisas, lugares. Ex: mesa, Brasil, amor. Pode ser concreto ou abstrato.' },
      { title: 'Adjetivo', content: 'Qualifica o substantivo. Ex: bonito, grande, inteligente. Concorda em gênero e número.' },
      { title: 'Verbo', content: 'Indica ação, estado ou fenômeno. Ex: correr, ser, chover. Tem tempo, modo e pessoa.' },
      { title: 'Advérbio', content: 'Modifica verbo, adjetivo ou outro advérbio. Ex: muito, bem, aqui, ontem. NÃO varia.' }
    ],
    macpieces: ['🧠 MACETE: Advérbio NUNCA varia (não tem plural nem feminino). Se variar, é adjetivo!', '📌 "MEIO cansada" (advérbio=não varia) vs "MEIA porção" (adjetivo=varia).'],
    traps: ['⚠️ "Bastante" pode ser advérbio (invariável) ou adjetivo (variável). Depende do contexto.'],
    fixationQuestions: [
      { q: 'Advérbio varia em gênero e número?', a: 'Não, advérbio é invariável.' },
      { q: 'Qual a função do adjetivo?', a: 'Qualificar ou caracterizar o substantivo.' }
    ]
  },
  { id: 'pt4', subject: 'portugues', title: 'Concordância Verbal e Nominal',
    summary: 'Concordância é o ajuste entre sujeito e verbo (verbal) ou entre substantivo e adjetivo (nominal). Ponto frequente em provas.',
    concepts: [
      { title: 'Concordância Verbal', content: 'O verbo concorda com o sujeito em número e pessoa. "Os alunos estudam" (plural). "O aluno estuda" (singular).' },
      { title: 'Sujeito Composto', content: 'Com sujeito composto antes do verbo, verbo vai para o plural: "João e Maria saíram".' },
      { title: 'Concordância Nominal', content: 'Adjetivo concorda com substantivo: "As meninas bonitas" (feminino plural).' }
    ],
    macpieces: ['🧠 MACETE: Ache o SUJEITO primeiro, depois ajuste o verbo. Pergunta: "Quem fez a ação?"', '📌 "É NECESSÁRIO paciência" (sem artigo = invariável) vs "É NECESSÁRIA a paciência" (com artigo = varia).'],
    traps: ['⚠️ Cuidado com sujeito longe do verbo: "As leis do país exigem..." (sujeito=leis, verbo=exigem).'],
    fixationQuestions: [
      { q: 'Como encontrar o sujeito de uma frase?', a: 'Pergunte "quem?" ou "o quê?" faz a ação do verbo.' },
      { q: '"É necessário paciência" está correto?', a: 'Sim, quando não há artigo antes do substantivo, a expressão fica invariável.' }
    ]
  },
  { id: 'pt5', subject: 'portugues', title: 'Crase, Regência e Pontuação',
    summary: 'Crase, regência e pontuação são temas que sempre caem. Domine as regras básicas e saiba identificar os erros.',
    concepts: [
      { title: 'Crase', content: 'Crase = A (preposição) + A (artigo). Use antes de palavras femininas: "Vou à escola". Nunca antes de masculino.' },
      { title: 'Vírgula', content: 'Separa termos da mesma função, aposto, vocativo. NUNCA separa sujeito do verbo.' },
      { title: 'Regência Verbal', content: 'Quem assiste assiste A algo (com preposição). Quem obedece obedece A alguém.' }
    ],
    macpieces: ['🧠 MACETE DA CRASE: Troque a palavra feminina por uma masculina. Se ficar "AO", tem crase. "Vou à praia" → "Vou ao parque" ✓', '📌 VÍRGULA: Nunca separa sujeito de verbo. "Maria, comprou pão" = ERRADO.'],
    traps: ['⚠️ Não use crase antes de verbo, palavra masculina, ou pronome pessoal.'],
    fixationQuestions: [
      { q: 'Quando usar crase?', a: 'Quando há preposição "a" + artigo "a" juntos. Teste trocando por "ao" + masculino.' },
      { q: 'Posso separar sujeito e verbo com vírgula?', a: 'Não, nunca.' }
    ]
  },
  // ═══ MATEMÁTICA ═══
  { id: 'mt1', subject: 'matematica', title: 'Operações e Números',
    summary: 'A base de toda matemática: as 4 operações, números decimais, frações e potências.',
    concepts: [
      { title: 'Ordem das Operações', content: '1º Parênteses, 2º Potências/Raízes, 3º Multiplicação/Divisão, 4º Soma/Subtração.' },
      { title: 'Frações', content: 'Mesmo denominador: soma/subtrai numeradores. Diferente: acha o MMC. Multiplicação: multiplica em cruz.' },
      { title: 'Decimais', content: '0,5 = 1/2 | 0,25 = 1/4 | 0,1 = 1/10 | 0,75 = 3/4. Útil para porcentagem.' }
    ],
    macpieces: ['🧠 MACETE PEMDAS: Parênteses → Expoentes → Multiplicação/Divisão → Adição/Subtração.', '📌 Para dividir frações: multiplica pela fração invertida (multiplica cruzado).'],
    traps: ['⚠️ 2 + 3 × 4 = 14 (não 20!). Multiplicação vem antes da soma.'],
    fixationQuestions: [
      { q: 'Qual a ordem correta das operações?', a: 'Parênteses, Expoentes, Multiplicação/Divisão, Adição/Subtração.' },
      { q: 'Quanto é 0,75 em fração?', a: '3/4.' }
    ]
  },
  { id: 'mt2', subject: 'matematica', title: 'Porcentagem e Regra de Três',
    summary: 'Os temas mais cobrados em provas de nível fundamental/médio. Domine e garanta pontos fáceis.',
    concepts: [
      { title: 'Porcentagem', content: '10% de 200 = 200 × 0,10 = 20. Para achar o percentual: (parte/todo) × 100.' },
      { title: 'Regra de Três Simples', content: 'Monte a proporção: se A está para B, então C está para X. Multiplica em cruz e resolve.' },
      { title: 'Aumento e Desconto', content: 'Aumento de 20%: multiplica por 1,20. Desconto de 15%: multiplica por 0,85.' }
    ],
    macpieces: ['🧠 MACETE: 10% = divide por 10. 5% = metade de 10%. 20% = dobro de 10%.', '📌 Aumento de X%: multiplica por (1 + X/100). Desconto: multiplica por (1 - X/100).'],
    traps: ['⚠️ Aumento de 50% seguido de desconto de 50% NÃO volta ao original! (150 × 0,5 = 75).'],
    fixationQuestions: [
      { q: 'Quanto é 15% de 300?', a: '45. (300 × 0,15 = 45)' },
      { q: 'Um produto de R$80 com 25% de desconto fica quanto?', a: 'R$60. (80 × 0,75 = 60)' }
    ]
  },
  { id: 'mt3', subject: 'matematica', title: 'Razão, Proporção e Juros',
    summary: 'Razão compara grandezas, proporção iguala razões. Juros simples = capital × taxa × tempo.',
    concepts: [
      { title: 'Razão', content: 'Comparação entre dois valores: A/B. Ex: 3 meninos para 5 meninas = razão 3/5.' },
      { title: 'Proporção', content: 'Igualdade de duas razões: A/B = C/D. Propriedade fundamental: A×D = B×C.' },
      { title: 'Juros Simples', content: 'J = C × i × t. Montante = Capital + Juros. Capital=valor inicial, i=taxa, t=tempo.' }
    ],
    macpieces: ['🧠 MACETE JUROS SIMPLES: J = C.i.t (Joana Comeu Iogurte Todo).', '📌 Taxa mensal → tempo em meses. Taxa anual → tempo em anos. Sempre igualar unidades!'],
    traps: ['⚠️ Não confunda taxa percentual com decimal: 5% = 0,05 (divida por 100).'],
    fixationQuestions: [
      { q: 'Qual o juros simples de R$1000 a 2% ao mês por 5 meses?', a: 'J = 1000 × 0,02 × 5 = R$100.' },
      { q: 'O que é proporção?', a: 'Igualdade entre duas razões.' }
    ]
  },
  { id: 'mt4', subject: 'matematica', title: 'Equações e Problemas',
    summary: 'Transformar problemas do dia a dia em equações é a chave para resolver questões de raciocínio lógico.',
    concepts: [
      { title: 'Equação do 1º Grau', content: 'Formato: ax + b = c. Isole o x passando termos para o outro lado (troca sinal).' },
      { title: 'Problemas com Idades', content: '"João tem o dobro da idade de Maria. Juntos têm 30 anos." → 2x + x = 30 → x = 10.' },
      { title: 'Sistemas Simples', content: 'Duas equações, duas incógnitas. Substitua uma na outra para resolver.' }
    ],
    macpieces: ['🧠 MACETE: "Passou pro outro lado, troca o sinal". Soma vira subtração, multiplicação vira divisão.', '📌 Problemas de idade: defina X como a idade menor e monte a equação.'],
    traps: ['⚠️ Leia com atenção: "a mais que" = soma; "a menos que" = subtração; "o dobro" = 2x.'],
    fixationQuestions: [
      { q: 'Resolva: 3x + 7 = 22', a: '3x = 22 - 7 → 3x = 15 → x = 5.' },
      { q: 'Maria tem 5 anos a mais que Ana. Juntas têm 31. Qual a idade de Ana?', a: 'x + (x+5) = 31 → 2x = 26 → x = 13 anos.' }
    ]
  },
  { id: 'mt5', subject: 'matematica', title: 'Geometria e Medidas',
    summary: 'Áreas e perímetros de figuras básicas. Conversão de unidades de medida.',
    concepts: [
      { title: 'Retângulo', content: 'Área = base × altura. Perímetro = 2(b + h).' },
      { title: 'Triângulo', content: 'Área = (base × altura) / 2.' },
      { title: 'Círculo', content: 'Área = π × r². Circunferência = 2 × π × r. Use π ≈ 3,14.' },
      { title: 'Conversões', content: '1 km = 1000 m. 1 m = 100 cm. 1 m² = 10.000 cm². 1 litro = 1000 ml.' }
    ],
    macpieces: ['🧠 MACETE ÁREA DO TRIÂNGULO: "Base vezes altura dividido por dois" (bh/2).', '📌 Área do quadrado: lado². Perímetro: 4 × lado.'],
    traps: ['⚠️ Cuidado com unidades! Se a base está em cm e a altura em m, converta antes.'],
    fixationQuestions: [
      { q: 'Qual a área de um retângulo 8m × 5m?', a: '40 m².' },
      { q: 'Qual o perímetro de um quadrado de lado 6cm?', a: '24 cm (4 × 6).' }
    ]
  },
  // ═══ INFORMÁTICA ═══
  { id: 'in1', subject: 'informatica', title: 'Windows e Sistema Operacional',
    summary: 'Atalhos do Windows e funções básicas do sistema operacional são muito cobrados.',
    concepts: [
      { title: 'Atalhos Essenciais', content: 'Ctrl+C (copiar), Ctrl+V (colar), Ctrl+X (recortar), Ctrl+Z (desfazer), Ctrl+A (selecionar tudo), Alt+Tab (alternar janelas), Win+E (explorador de arquivos).' },
      { title: 'Explorador de Arquivos', content: 'Gerencia pastas e arquivos. Barra de endereço mostra o caminho. Pode criar, renomear, mover e excluir.' },
      { title: 'Painel de Controle', content: 'Configurações do sistema: programas, rede, impressoras, contas de usuário, data/hora, firewall.' }
    ],
    macpieces: ['🧠 MACETE ATALHOS: "C de Copiar, X de teXoura (recortar), V de colar (Vai!), Z de voltar (Zzz...desfaz)"', '📌 Alt+F4 fecha o programa atual. Ctrl+Alt+Del abre opções de segurança.'],
    traps: ['⚠️ Delete envia para a Lixeira. Shift+Delete exclui permanentemente (sem lixeira).'],
    fixationQuestions: [
      { q: 'Qual atalho para desfazer uma ação?', a: 'Ctrl+Z.' },
      { q: 'Qual a diferença entre Delete e Shift+Delete?', a: 'Delete envia para Lixeira; Shift+Delete exclui permanentemente.' }
    ]
  },
  { id: 'in2', subject: 'informatica', title: 'Microsoft Word',
    summary: 'Editor de texto mais usado. Saiba formatar documentos, inserir tabelas e configurar páginas.',
    concepts: [
      { title: 'Formatação Básica', content: 'Ctrl+N (negrito), Ctrl+I (itálico), Ctrl+S (sublinhado). Alinhamentos: esquerda, centro, direita, justificado.' },
      { title: 'Cabeçalho e Rodapé', content: 'Inserir > Cabeçalho/Rodapé. Aparece em todas as páginas. Pode incluir número de página.' },
      { title: 'Tabelas', content: 'Inserir > Tabela. Define linhas e colunas. Pode mesclar células, formatar bordas.' }
    ],
    macpieces: ['🧠 MACETE: Ctrl+N = Negrito, Ctrl+I = Itálico, Ctrl+S = Sublinhado (S de Sublinhado, não Salvar!).', '📌 Para salvar: Ctrl+B (Baixar/salvar no Word em PT). Ctrl+S é sublinhado no Word PT-BR!'],
    traps: ['⚠️ No Word em português: Ctrl+B = Salvar (não negrito!). Ctrl+N = Novo documento OU Negrito dependendo da versão.'],
    fixationQuestions: [
      { q: 'Qual atalho para negrito no Word?', a: 'Ctrl+N (na versão em português).' },
      { q: 'Como inserir número de página?', a: 'Inserir > Número de Página (ou via Cabeçalho/Rodapé).' }
    ]
  },
  { id: 'in3', subject: 'informatica', title: 'Microsoft Excel',
    summary: 'Planilhas eletrônicas com fórmulas e funções. Um dos temas mais cobrados em informática.',
    concepts: [
      { title: 'Célula e Referência', content: 'Cada célula tem um endereço: A1, B2, etc. Coluna (letra) + Linha (número).' },
      { title: 'Fórmulas Básicas', content: '=SOMA(A1:A10) soma valores. =MÉDIA(A1:A10) calcula média. =MÁXIMO() e =MÍNIMO() acham extremos.' },
      { title: 'SE (IF)', content: '=SE(condição; valor_verdadeiro; valor_falso). Ex: =SE(A1>=7;"Aprovado";"Reprovado")' },
      { title: 'Referência Absoluta', content: '$A$1 = fixa linha e coluna ao copiar fórmula. A$1 fixa só linha. $A1 fixa só coluna.' }
    ],
    macpieces: ['🧠 MACETE: "Cifrão ($) trava!" $A$1 = trava tudo. É a referência ABSOLUTA.', '📌 CONT.SE conta com condição. SOMASE soma com condição. Sempre: (intervalo; critério).'],
    traps: ['⚠️ No Excel BR usa ponto-e-vírgula (;) para separar argumentos, não vírgula.'],
    fixationQuestions: [
      { q: 'Qual a fórmula para somar de A1 até A20?', a: '=SOMA(A1:A20)' },
      { q: 'O que faz o $ na referência $A$1?', a: 'Trava a referência (absoluta), não muda ao copiar a fórmula.' }
    ]
  },
  { id: 'in4', subject: 'informatica', title: 'Internet e Segurança',
    summary: 'Navegação web, protocolos, e-mail e conceitos de segurança digital.',
    concepts: [
      { title: 'Protocolos', content: 'HTTP = transferência de hipertexto. HTTPS = HTTP seguro (com criptografia SSL/TLS). FTP = transferência de arquivos.' },
      { title: 'Navegadores', content: 'Chrome, Firefox, Edge. Funções: favoritos, histórico, abas, navegação privada (não salva histórico).' },
      { title: 'Malwares', content: 'Vírus (se anexa a programas), Worm (se replica sozinho), Trojan (se disfarça), Ransomware (sequestra dados), Spyware (espiona).' },
      { title: 'Firewall e Antivírus', content: 'Firewall = controla tráfego de rede (porteiro). Antivírus = detecta e remove malwares.' }
    ],
    macpieces: ['🧠 MACETE: "HTTPS = tem o S de Seguro". Sempre verifique o cadeado no navegador.', '📌 Worm = se espalha SOZINHO pela rede. Vírus = precisa de um programa hospedeiro.'],
    traps: ['⚠️ Navegação privada NÃO torna você anônimo na internet. Apenas não salva histórico localmente.'],
    fixationQuestions: [
      { q: 'Qual a diferença entre HTTP e HTTPS?', a: 'HTTPS tem criptografia (é seguro), HTTP não.' },
      { q: 'Qual malware se replica sozinho pela rede?', a: 'Worm.' }
    ]
  },
  { id: 'in5', subject: 'informatica', title: 'PowerPoint e E-mail',
    summary: 'Apresentações de slides e comunicação por e-mail são temas recorrentes.',
    concepts: [
      { title: 'PowerPoint', content: 'Cria apresentações com slides. Inserir > Novo Slide. Pode adicionar textos, imagens, transições e animações.' },
      { title: 'E-mail', content: 'Para: destinatário principal. CC (Com Cópia): recebe cópia visível. CCO (Cópia Oculta): recebe cópia invisível para os outros.' },
      { title: 'Anexos', content: 'Arquivos enviados junto ao e-mail. Cuidado com anexos de desconhecidos (podem ter vírus).' }
    ],
    macpieces: ['🧠 MACETE CC/CCO: "CC = Cópia Conhecida (todos veem). CCO = Cópia Completamente Oculta."', '📌 No PowerPoint: F5 = inicia apresentação do início. Shift+F5 = inicia do slide atual.'],
    traps: ['⚠️ CCO: o destinatário principal NÃO sabe que outras pessoas receberam o e-mail.'],
    fixationQuestions: [
      { q: 'Qual a diferença entre CC e CCO?', a: 'CC é cópia visível para todos; CCO é cópia oculta.' },
      { q: 'Qual atalho inicia a apresentação no PowerPoint?', a: 'F5 (do início) ou Shift+F5 (do slide atual).' }
    ]
  },
  // ═══ CONHECIMENTOS GERAIS ═══
  { id: 'cg1', subject: 'conhecimentos', title: 'Saquarema e Região dos Lagos',
    summary: 'Conheça a cidade do concurso: Saquarema, a "Capital Nacional do Surf", localizada na Região dos Lagos do RJ.',
    concepts: [
      { title: 'Dados Gerais', content: 'Saquarema fica na Região dos Lagos, litoral do Rio de Janeiro. População ~90 mil. Famosa pelas praias e pelo surf.' },
      { title: 'Economia', content: 'Turismo, pesca, comércio e serviços públicos. A praia de Itaúna sedia etapas do mundial de surf.' },
      { title: 'Câmara Municipal', content: 'Poder Legislativo municipal. Formada por vereadores eleitos. Fiscaliza o Executivo e aprova leis municipais.' }
    ],
    macpieces: ['🧠 MACETE: "Saquarema = Surf + Lagos + RJ". Lembre da tríade para não confundir com outras cidades.'],
    traps: ['⚠️ Saquarema NÃO é a capital da Região dos Lagos (essa "região" não tem capital formal).'],
    fixationQuestions: [
      { q: 'Em qual região do RJ fica Saquarema?', a: 'Região dos Lagos (Costa do Sol).' },
      { q: 'Qual a principal atração turística de Saquarema?', a: 'A praia de Itaúna, famosa pelo surf.' }
    ]
  },
  { id: 'cg2', subject: 'conhecimentos', title: 'Administração Pública',
    summary: 'Princípios e conceitos básicos da administração pública brasileira.',
    concepts: [
      { title: 'Princípios (LIMPE)', content: 'Legalidade, Impessoalidade, Moralidade, Publicidade, Eficiência. Art. 37 da CF.' },
      { title: 'Poderes', content: 'Executivo (executa leis), Legislativo (cria leis), Judiciário (julga). São independentes e harmônicos.' },
      { title: 'Servidor Público', content: 'Pessoa que trabalha para o Estado. Pode ser concursado (efetivo) ou comissionado (cargo de confiança).' }
    ],
    macpieces: ['🧠 MACETE LIMPE: L-I-M-P-E = Legalidade, Impessoalidade, Moralidade, Publicidade, Eficiência.', '📌 Servidor EFETIVO = aprovado em concurso. COMISSIONADO = indicação (livre nomeação).'],
    traps: ['⚠️ Legalidade para o servidor = só pode fazer o que a lei PERMITE. Para o cidadão = pode fazer tudo que a lei NÃO PROÍBE.'],
    fixationQuestions: [
      { q: 'Quais são os 5 princípios do Art. 37 da CF?', a: 'Legalidade, Impessoalidade, Moralidade, Publicidade e Eficiência (LIMPE).' },
      { q: 'Qual a diferença entre servidor efetivo e comissionado?', a: 'Efetivo é concursado; comissionado é de livre nomeação.' }
    ]
  },
  { id: 'cg3', subject: 'conhecimentos', title: 'Constituição Federal',
    summary: 'Artigos mais cobrados da CF/88 em concursos de nível médio.',
    concepts: [
      { title: 'Art. 5º - Direitos Fundamentais', content: 'Todos são iguais perante a lei. Direito à vida, liberdade, igualdade, segurança e propriedade.' },
      { title: 'Art. 37 - Administração Pública', content: 'Princípios LIMPE. Concurso público obrigatório para cargos efetivos.' },
      { title: 'Art. 1º - Fundamentos', content: 'Soberania, cidadania, dignidade da pessoa humana, valores sociais do trabalho e livre iniciativa, pluralismo político.' }
    ],
    macpieces: ['🧠 MACETE Art. 1º: "SO-CI-DI-VA-PLU" = Soberania, Cidadania, Dignidade, Valores sociais, Pluralismo.', '📌 Art. 5º: "Todos são iguais perante a lei, sem distinção de qualquer natureza."'],
    traps: ['⚠️ A CF/88 pode ser emendada, mas as cláusulas pétreas NÃO podem ser abolidas (voto direto, separação dos poderes, direitos individuais, forma federativa).'],
    fixationQuestions: [
      { q: 'Quais são os fundamentos da República (Art. 1º)?', a: 'Soberania, cidadania, dignidade da pessoa humana, valores sociais do trabalho e pluralismo político.' },
      { q: 'O que o Art. 37 determina sobre concurso?', a: 'Concurso público é obrigatório para investidura em cargo efetivo.' }
    ]
  },
  { id: 'cg4', subject: 'conhecimentos', title: 'Ética no Serviço Público',
    summary: 'Deveres, proibições e responsabilidades do servidor público. Tema recorrente em provas.',
    concepts: [
      { title: 'Deveres do Servidor', content: 'Ser leal, honesto, pontual, eficiente. Tratar todos com respeito. Manter sigilo. Ser imparcial.' },
      { title: 'Proibições', content: 'Não pode receber propina, usar cargo para vantagem pessoal, ser desidioso (preguiçoso), faltar sem justificativa.' },
      { title: 'Assédio Moral', content: 'Humilhação repetida no ambiente de trabalho. É proibido e punível.' }
    ],
    macpieces: ['🧠 MACETE: Servidor público = serve ao PÚBLICO, não a si mesmo. Tudo que beneficia apenas você é proibido.'],
    traps: ['⚠️ "Desídia" = desleixo, preguiça, falta de cuidado. É causa de demissão!'],
    fixationQuestions: [
      { q: 'O que é desídia no serviço público?', a: 'Negligência, preguiça, falta de cuidado no trabalho. Pode causar demissão.' },
      { q: 'Servidor pode usar o cargo para benefício pessoal?', a: 'Não, é expressamente proibido.' }
    ]
  },
  { id: 'cg5', subject: 'conhecimentos', title: 'Atualidades Brasil e RJ',
    summary: 'Temas atuais do Brasil e do Rio de Janeiro que podem cair na prova.',
    concepts: [
      { title: 'Governo', content: 'O Brasil é uma República Federativa Presidencialista. O presidente é chefe de Estado e de governo. Governador no estado, prefeito no município.' },
      { title: 'Meio Ambiente', content: 'Temas atuais: mudanças climáticas, desmatamento, enchentes, preservação de lagoas e restingas (relevante para Saquarema).' },
      { title: 'Saúde e Educação', content: 'SUS = Sistema Único de Saúde (universal e gratuito). Educação pública é dever do Estado.' }
    ],
    macpieces: ['🧠 MACETE: Fique atento a notícias do RJ e de Saquarema nos meses antes da prova.', '📌 Forma de governo: República. Sistema: Presidencialismo. Forma de Estado: Federação.'],
    traps: ['⚠️ Não confunda forma de governo (República/Monarquia) com sistema (Presidencialismo/Parlamentarismo).'],
    fixationQuestions: [
      { q: 'Qual a forma de governo do Brasil?', a: 'República Federativa.' },
      { q: 'O que é o SUS?', a: 'Sistema Único de Saúde, universal e gratuito para todos os brasileiros.' }
    ]
  }
];

// ─── QUESTÕES (100+ questões) ───
const QUESTIONS = [
// PORTUGUÊS (25 questões)
  { id:'q1', subject:'portugues', difficulty:1, text:'Em "Os alunos estudaram muito para a prova", o sujeito da oração é:', options:[{letter:'A',text:'estudaram'},{letter:'B',text:'muito'},{letter:'C',text:'Os alunos'},{letter:'D',text:'para a prova'},{letter:'E',text:'a prova'}], correct:'C', explanation:'O sujeito é "Os alunos", pois é quem pratica a ação de estudar. Para encontrar o sujeito, pergunte: "Quem estudou?"', relatedLesson:'pt4' },
  { id:'q2', subject:'portugues', difficulty:1, text:'Todas as proparoxítonas são acentuadas. Qual palavra abaixo é proparoxítona?', options:[{letter:'A',text:'café'},{letter:'B',text:'lâmpada'},{letter:'C',text:'parabéns'},{letter:'D',text:'facil'},{letter:'E',text:'caju'}], correct:'B', explanation:'Lâmpada é proparoxítona (sílaba tônica = "lâm", antepenúltima). Café é oxítona, parabéns é oxítona.', relatedLesson:'pt2' },
  { id:'q3', subject:'portugues', difficulty:2, text:'Na frase "Fui à escola", a crase está correta porque:', options:[{letter:'A',text:'Escola é palavra masculina'},{letter:'B',text:'Há fusão da preposição "a" com o artigo "a"'},{letter:'C',text:'O verbo "ir" não exige preposição'},{letter:'D',text:'Crase é obrigatória antes de qualquer substantivo'},{letter:'E',text:'A frase está no futuro'}], correct:'B', explanation:'A crase ocorre quando há fusão da preposição "a" (exigida pelo verbo ir) com o artigo "a" (que acompanha "escola", palavra feminina).', relatedLesson:'pt5' },
  { id:'q4', subject:'portugues', difficulty:2, text:'Assinale a alternativa em que a vírgula está usada INCORRETAMENTE:', options:[{letter:'A',text:'Maria, comprou pão.'},{letter:'B',text:'João, venha aqui.'},{letter:'C',text:'Comprei frutas, legumes e verduras.'},{letter:'D',text:'Ele, que é meu amigo, chegou.'},{letter:'E',text:'Saí cedo, pois tinha prova.'}], correct:'A', explanation:'"Maria, comprou pão" está errado porque a vírgula separa o sujeito (Maria) do verbo (comprou), o que é proibido.', relatedLesson:'pt5' },
  { id:'q5', subject:'portugues', difficulty:1, text:'Qual das palavras abaixo é um advérbio?', options:[{letter:'A',text:'bonita'},{letter:'B',text:'rapidamente'},{letter:'C',text:'casa'},{letter:'D',text:'correr'},{letter:'E',text:'azul'}], correct:'B', explanation:'Rapidamente é advérbio de modo. Advérbios geralmente terminam em "-mente" e são invariáveis.', relatedLesson:'pt3' },
  { id:'q6', subject:'portugues', difficulty:2, text:'"É necessário paciência para estudar." A concordância está:', options:[{letter:'A',text:'Errada, deveria ser "necessária"'},{letter:'B',text:'Correta, pois sem artigo a expressão fica invariável'},{letter:'C',text:'Errada, deveria ser "necessários"'},{letter:'D',text:'Correta, pois paciência é masculino'},{letter:'E',text:'Errada em qualquer caso'}], correct:'B', explanation:'Quando não há artigo antes do substantivo, expressões como "é necessário/proibido/bom" ficam invariáveis. Com artigo: "É necessária a paciência".', relatedLesson:'pt4' },
  { id:'q7', subject:'portugues', difficulty:3, text:'Qual alternativa apresenta erro de concordância verbal?', options:[{letter:'A',text:'Os Estados Unidos são um país rico.'},{letter:'B',text:'Faz dois anos que não viajo.'},{letter:'C',text:'Existem muitos problemas na cidade.'},{letter:'D',text:'Houveram muitos acidentes ontem.'},{letter:'E',text:'Devem haver soluções.'}], correct:'D', explanation:'"Houveram" está errado. O verbo "haver" no sentido de "existir" é impessoal (sem sujeito), ficando sempre no singular: "Houve muitos acidentes".', relatedLesson:'pt4' },
  { id:'q8', subject:'portugues', difficulty:1, text:'A alternativa que contém apenas substantivos é:', options:[{letter:'A',text:'casa, bonito, correr'},{letter:'B',text:'mesa, amor, Brasil'},{letter:'C',text:'rapidamente, alto, ele'},{letter:'D',text:'e, mas, porém'},{letter:'E',text:'verde, feliz, triste'}], correct:'B', explanation:'Mesa (concreto), amor (abstrato) e Brasil (próprio) são todos substantivos. As demais contêm adjetivos, verbos, advérbios ou conjunções.', relatedLesson:'pt3' },
  { id:'q9', subject:'portugues', difficulty:2, text:'Em qual das frases abaixo NÃO deve haver crase?', options:[{letter:'A',text:'Refiro-me à diretora.'},{letter:'B',text:'Vou à padaria.'},{letter:'C',text:'Entregou o livro a ela.'},{letter:'D',text:'Chegou à cidade.'},{letter:'E',text:'Voltou à terra natal.'}], correct:'C', explanation:'Não se usa crase antes de pronomes pessoais (ela, ele, eu, etc.). O correto é "a ela" sem crase.', relatedLesson:'pt5' },
  { id:'q10', subject:'portugues', difficulty:1, text:'Na frase "O menino correu muito", a palavra "muito" é:', options:[{letter:'A',text:'Substantivo'},{letter:'B',text:'Adjetivo'},{letter:'C',text:'Advérbio de intensidade'},{letter:'D',text:'Pronome'},{letter:'E',text:'Preposição'}], correct:'C', explanation:'"Muito" modifica o verbo "correu", indicando intensidade. É um advérbio, portanto invariável.', relatedLesson:'pt3' },
  { id:'q11', subject:'portugues', difficulty:2, text:'Qual frase está corretamente pontuada?', options:[{letter:'A',text:'Pedro, saiu cedo.'},{letter:'B',text:'Ele disse que, viria.'},{letter:'C',text:'O aluno, que estudou, passou.'},{letter:'D',text:'Ana gosta de ler, escrever e desenhar.'},{letter:'E',text:'Comprei, pão leite e ovos.'}], correct:'D', explanation:'A vírgula separa corretamente os itens de uma enumeração. Nas demais, há vírgulas separando sujeito de verbo ou mal colocadas.', relatedLesson:'pt5' },
  { id:'q12', subject:'portugues', difficulty:3, text:'Assinale a alternativa em que "onde" é empregado corretamente:', options:[{letter:'A',text:'A reunião onde discutimos o projeto.'},{letter:'B',text:'A escola onde estudo é boa.'},{letter:'C',text:'O momento onde tudo mudou.'},{letter:'D',text:'A ideia onde se baseia o trabalho.'},{letter:'E',text:'O livro onde li essa história.'}], correct:'B', explanation:'"Onde" refere-se exclusivamente a lugar físico. "A escola onde estudo" está correto. Nos demais casos, o correto seria "em que" ou "na qual".', relatedLesson:'pt1' },
  { id:'q13', subject:'portugues', difficulty:1, text:'Qual é o plural de "cidadão"?', options:[{letter:'A',text:'cidadãos'},{letter:'B',text:'cidadões'},{letter:'C',text:'cidadães'},{letter:'D',text:'cidadãs'},{letter:'E',text:'cidadois'}], correct:'A', explanation:'O plural de cidadão é cidadãos. É uma exceção, pois muitas palavras terminadas em "-ão" fazem plural em "-ões" (leões) ou "-ães" (pães).', relatedLesson:'pt2' },
  // MATEMÁTICA (25 questões)
  { id:'q14', subject:'matematica', difficulty:1, text:'Quanto é 15% de 200?', options:[{letter:'A',text:'15'},{letter:'B',text:'20'},{letter:'C',text:'25'},{letter:'D',text:'30'},{letter:'E',text:'35'}], correct:'D', explanation:'15% de 200 = 200 × 0,15 = 30. Dica: 10% de 200 = 20; 5% = 10; total = 30.', relatedLesson:'mt2' },
  { id:'q15', subject:'matematica', difficulty:1, text:'Na expressão 2 + 3 × 4, o resultado correto é:', options:[{letter:'A',text:'20'},{letter:'B',text:'14'},{letter:'C',text:'24'},{letter:'D',text:'12'},{letter:'E',text:'18'}], correct:'B', explanation:'Pela ordem das operações, multiplicação vem antes da soma: 3 × 4 = 12, depois 2 + 12 = 14.', relatedLesson:'mt1' },
  { id:'q16', subject:'matematica', difficulty:2, text:'Um produto de R$120,00 teve um desconto de 25%. Qual o valor final?', options:[{letter:'A',text:'R$80,00'},{letter:'B',text:'R$85,00'},{letter:'C',text:'R$90,00'},{letter:'D',text:'R$95,00'},{letter:'E',text:'R$100,00'}], correct:'C', explanation:'Desconto de 25%: 120 × 0,75 = 90. Ou: 25% de 120 = 30, logo 120 - 30 = 90.', relatedLesson:'mt2' },
  { id:'q17', subject:'matematica', difficulty:2, text:'Se 5 operários fazem um trabalho em 12 dias, quantos dias levarão 10 operários?', options:[{letter:'A',text:'24'},{letter:'B',text:'6'},{letter:'C',text:'8'},{letter:'D',text:'10'},{letter:'E',text:'4'}], correct:'B', explanation:'Grandezas inversamente proporcionais. 5 × 12 = 10 × X → X = 60/10 = 6 dias.', relatedLesson:'mt2' },
  { id:'q18', subject:'matematica', difficulty:1, text:'Qual é a área de um retângulo com base 8 cm e altura 5 cm?', options:[{letter:'A',text:'13 cm²'},{letter:'B',text:'26 cm²'},{letter:'C',text:'40 cm²'},{letter:'D',text:'45 cm²'},{letter:'E',text:'35 cm²'}], correct:'C', explanation:'Área do retângulo = base × altura = 8 × 5 = 40 cm².', relatedLesson:'mt5' },
  { id:'q19', subject:'matematica', difficulty:2, text:'Qual o juros simples de um capital de R$2.000 a 3% ao mês durante 4 meses?', options:[{letter:'A',text:'R$200'},{letter:'B',text:'R$240'},{letter:'C',text:'R$180'},{letter:'D',text:'R$280'},{letter:'E',text:'R$160'}], correct:'B', explanation:'J = C × i × t = 2000 × 0,03 × 4 = R$240.', relatedLesson:'mt3' },
  { id:'q20', subject:'matematica', difficulty:1, text:'Resolva: 2x + 6 = 20. O valor de x é:', options:[{letter:'A',text:'5'},{letter:'B',text:'6'},{letter:'C',text:'7'},{letter:'D',text:'8'},{letter:'E',text:'10'}], correct:'C', explanation:'2x + 6 = 20 → 2x = 14 → x = 7.', relatedLesson:'mt4' },
  { id:'q21', subject:'matematica', difficulty:2, text:'Um terreno quadrado tem perímetro de 48 metros. Qual sua área?', options:[{letter:'A',text:'96 m²'},{letter:'B',text:'144 m²'},{letter:'C',text:'192 m²'},{letter:'D',text:'120 m²'},{letter:'E',text:'100 m²'}], correct:'B', explanation:'Perímetro = 4 × lado → lado = 48/4 = 12m. Área = 12² = 144 m².', relatedLesson:'mt5' },
  { id:'q22', subject:'matematica', difficulty:1, text:'Quanto é 3/4 em decimal?', options:[{letter:'A',text:'0,25'},{letter:'B',text:'0,34'},{letter:'C',text:'0,50'},{letter:'D',text:'0,75'},{letter:'E',text:'0,80'}], correct:'D', explanation:'3 dividido por 4 = 0,75.', relatedLesson:'mt1' },
  { id:'q23', subject:'matematica', difficulty:3, text:'Maria tem o triplo da idade de sua filha. Juntas, elas têm 48 anos. Qual a idade da filha?', options:[{letter:'A',text:'10'},{letter:'B',text:'12'},{letter:'C',text:'14'},{letter:'D',text:'16'},{letter:'E',text:'18'}], correct:'B', explanation:'Filha = x, Maria = 3x. x + 3x = 48 → 4x = 48 → x = 12.', relatedLesson:'mt4' },
  { id:'q24', subject:'matematica', difficulty:2, text:'Em uma turma, 60% são mulheres. Se há 18 mulheres, quantos alunos tem a turma?', options:[{letter:'A',text:'24'},{letter:'B',text:'28'},{letter:'C',text:'30'},{letter:'D',text:'32'},{letter:'E',text:'36'}], correct:'C', explanation:'60% do total = 18 → total = 18/0,60 = 30 alunos.', relatedLesson:'mt2' },
  { id:'q25', subject:'matematica', difficulty:1, text:'Quanto é 10% de 450?', options:[{letter:'A',text:'40'},{letter:'B',text:'45'},{letter:'C',text:'50'},{letter:'D',text:'55'},{letter:'E',text:'35'}], correct:'B', explanation:'10% = dividir por 10. 450/10 = 45.', relatedLesson:'mt2' },
  { id:'q26', subject:'matematica', difficulty:3, text:'Um produto custava R$80. Teve aumento de 25% e depois desconto de 20%. Qual o preço final?', options:[{letter:'A',text:'R$80,00'},{letter:'B',text:'R$84,00'},{letter:'C',text:'R$76,00'},{letter:'D',text:'R$82,00'},{letter:'E',text:'R$78,00'}], correct:'A', explanation:'Aumento 25%: 80 × 1,25 = 100. Desconto 20%: 100 × 0,80 = 80. Voltou ao valor original neste caso!', relatedLesson:'mt2' },
  // INFORMÁTICA (25 questões)
  { id:'q27', subject:'informatica', difficulty:1, text:'Qual atalho copia um texto selecionado no Windows?', options:[{letter:'A',text:'Ctrl+V'},{letter:'B',text:'Ctrl+X'},{letter:'C',text:'Ctrl+C'},{letter:'D',text:'Ctrl+Z'},{letter:'E',text:'Ctrl+A'}], correct:'C', explanation:'Ctrl+C copia. Ctrl+V cola. Ctrl+X recorta. Ctrl+Z desfaz.', relatedLesson:'in1' },
  { id:'q28', subject:'informatica', difficulty:1, text:'Para excluir um arquivo permanentemente (sem ir para a Lixeira), usa-se:', options:[{letter:'A',text:'Delete'},{letter:'B',text:'Ctrl+Delete'},{letter:'C',text:'Shift+Delete'},{letter:'D',text:'Alt+Delete'},{letter:'E',text:'Ctrl+D'}], correct:'C', explanation:'Shift+Delete exclui permanentemente, sem passar pela Lixeira.', relatedLesson:'in1' },
  { id:'q29', subject:'informatica', difficulty:2, text:'No Excel, a fórmula =SOMA(A1:A5) faz o quê?', options:[{letter:'A',text:'Conta quantas células têm valor'},{letter:'B',text:'Calcula a média de A1 até A5'},{letter:'C',text:'Soma os valores de A1 até A5'},{letter:'D',text:'Multiplica A1 por A5'},{letter:'E',text:'Encontra o maior valor'}], correct:'C', explanation:'=SOMA(A1:A5) soma todos os valores das células A1, A2, A3, A4 e A5.', relatedLesson:'in3' },
  { id:'q30', subject:'informatica', difficulty:2, text:'Qual é a função do firewall?', options:[{letter:'A',text:'Detectar vírus em arquivos'},{letter:'B',text:'Controlar o tráfego de rede'},{letter:'C',text:'Acelerar a internet'},{letter:'D',text:'Fazer backup de arquivos'},{letter:'E',text:'Formatar o computador'}], correct:'B', explanation:'O firewall atua como um "porteiro", controlando quais dados entram e saem da rede.', relatedLesson:'in4' },
  { id:'q31', subject:'informatica', difficulty:1, text:'O que significa a sigla HTTPS?', options:[{letter:'A',text:'Hyper Text Transfer Protocol Secure'},{letter:'B',text:'Home Text Transfer Process'},{letter:'C',text:'Hyper Transfer Text Page Secure'},{letter:'D',text:'High Technology Protocol System'},{letter:'E',text:'Hyper Text Transmission Protocol'}], correct:'A', explanation:'HTTPS = Hyper Text Transfer Protocol Secure. O "S" indica que a conexão é criptografada (segura).', relatedLesson:'in4' },
  { id:'q32', subject:'informatica', difficulty:2, text:'No Word, qual atalho aplica negrito ao texto selecionado (versão PT-BR)?', options:[{letter:'A',text:'Ctrl+B'},{letter:'B',text:'Ctrl+N'},{letter:'C',text:'Ctrl+G'},{letter:'D',text:'Ctrl+I'},{letter:'E',text:'Ctrl+S'}], correct:'B', explanation:'No Word em português (PT-BR), Ctrl+N aplica negrito. Ctrl+I aplica itálico. Ctrl+S aplica sublinhado.', relatedLesson:'in2' },
  { id:'q33', subject:'informatica', difficulty:1, text:'Qual malware se espalha sozinho pela rede, sem precisar de um programa hospedeiro?', options:[{letter:'A',text:'Vírus'},{letter:'B',text:'Trojan'},{letter:'C',text:'Worm'},{letter:'D',text:'Spyware'},{letter:'E',text:'Adware'}], correct:'C', explanation:'O Worm se auto-replica e se espalha pela rede sozinho. O vírus precisa de um programa hospedeiro.', relatedLesson:'in4' },
  { id:'q34', subject:'informatica', difficulty:2, text:'No Excel, o que faz a referência $A$1?', options:[{letter:'A',text:'Exclui a célula A1'},{letter:'B',text:'Fixa a referência (absoluta)'},{letter:'C',text:'Soma A com 1'},{letter:'D',text:'Formata a célula'},{letter:'E',text:'Move para A1'}], correct:'B', explanation:'O $ trava (fixa) a referência. $A$1 é uma referência absoluta: ao copiar a fórmula, ela não muda.', relatedLesson:'in3' },
  { id:'q35', subject:'informatica', difficulty:1, text:'Qual atalho abre o Explorador de Arquivos no Windows?', options:[{letter:'A',text:'Win+D'},{letter:'B',text:'Win+E'},{letter:'C',text:'Win+R'},{letter:'D',text:'Win+L'},{letter:'E',text:'Win+F'}], correct:'B', explanation:'Win+E abre o Explorador de Arquivos. Win+D mostra área de trabalho. Win+L bloqueia o PC.', relatedLesson:'in1' },
  { id:'q36', subject:'informatica', difficulty:2, text:'Qual a diferença entre CC e CCO em um e-mail?', options:[{letter:'A',text:'CC é cópia, CCO é original'},{letter:'B',text:'CC mostra os destinatários, CCO oculta'},{letter:'C',text:'CC é para chefe, CCO para colegas'},{letter:'D',text:'Não há diferença'},{letter:'E',text:'CCO não envia o e-mail'}], correct:'B', explanation:'CC (Com Cópia): todos veem quem recebeu. CCO (Com Cópia Oculta): os outros não veem quem está em CCO.', relatedLesson:'in5' },
  { id:'q37', subject:'informatica', difficulty:1, text:'Qual tecla inicia a apresentação do PowerPoint desde o primeiro slide?', options:[{letter:'A',text:'F1'},{letter:'B',text:'F3'},{letter:'C',text:'F5'},{letter:'D',text:'F7'},{letter:'E',text:'F10'}], correct:'C', explanation:'F5 inicia a apresentação do primeiro slide. Shift+F5 inicia do slide atual.', relatedLesson:'in5' },
  { id:'q38', subject:'informatica', difficulty:3, text:'No Excel, a fórmula =SE(A1>=7;"Aprovado";"Reprovado") retornará "Aprovado" quando:', options:[{letter:'A',text:'A1 for menor que 7'},{letter:'B',text:'A1 for igual a 7 ou maior'},{letter:'C',text:'A1 for texto'},{letter:'D',text:'A1 estiver vazia'},{letter:'E',text:'Sempre retorna "Aprovado"'}], correct:'B', explanation:'A função SE testa a condição A1>=7. Se verdadeira (7 ou mais), retorna "Aprovado". Se falsa, "Reprovado".', relatedLesson:'in3' },
  { id:'q39', subject:'informatica', difficulty:2, text:'A navegação privada (anônima) no navegador:', options:[{letter:'A',text:'Torna o usuário completamente anônimo na internet'},{letter:'B',text:'Impede que sites rastreiem o usuário'},{letter:'C',text:'Não salva histórico, cookies e dados localmente'},{letter:'D',text:'Bloqueia todos os vírus'},{letter:'E',text:'Acelera a velocidade da internet'}], correct:'C', explanation:'A navegação privada apenas não salva histórico e cookies no computador local. Não torna anônimo na internet.', relatedLesson:'in4' },
  // CONHECIMENTOS GERAIS (25 questões)
  { id:'q40', subject:'conhecimentos', difficulty:1, text:'Saquarema está localizada em qual região do estado do Rio de Janeiro?', options:[{letter:'A',text:'Região Serrana'},{letter:'B',text:'Região Metropolitana'},{letter:'C',text:'Região dos Lagos'},{letter:'D',text:'Região Norte Fluminense'},{letter:'E',text:'Região do Médio Paraíba'}], correct:'C', explanation:'Saquarema fica na Região dos Lagos (Costa do Sol), no litoral do Rio de Janeiro.', relatedLesson:'cg1' },
  { id:'q41', subject:'conhecimentos', difficulty:1, text:'Os princípios da Administração Pública segundo o Art. 37 da CF são lembrados pela sigla:', options:[{letter:'A',text:'LIMPE'},{letter:'B',text:'MORAL'},{letter:'C',text:'PODER'},{letter:'D',text:'ÉTICA'},{letter:'E',text:'JUSTO'}], correct:'A', explanation:'LIMPE = Legalidade, Impessoalidade, Moralidade, Publicidade e Eficiência.', relatedLesson:'cg2' },
  { id:'q42', subject:'conhecimentos', difficulty:2, text:'De acordo com a Constituição Federal, o concurso público é obrigatório para:', options:[{letter:'A',text:'Todos os cargos públicos sem exceção'},{letter:'B',text:'Apenas cargos do Judiciário'},{letter:'C',text:'Cargos efetivos e empregos públicos'},{letter:'D',text:'Apenas cargos comissionados'},{letter:'E',text:'Cargos temporários'}], correct:'C', explanation:'O Art. 37, II da CF exige concurso para investidura em cargo ou emprego público efetivo. Cargos comissionados são de livre nomeação.', relatedLesson:'cg3' },
  { id:'q43', subject:'conhecimentos', difficulty:1, text:'Qual é a forma de governo do Brasil?', options:[{letter:'A',text:'Monarquia'},{letter:'B',text:'República'},{letter:'C',text:'Parlamentarismo'},{letter:'D',text:'Anarquia'},{letter:'E',text:'Teocracia'}], correct:'B', explanation:'O Brasil é uma República Federativa Presidencialista.', relatedLesson:'cg5' },
  { id:'q44', subject:'conhecimentos', difficulty:2, text:'O que é "desídia" no serviço público?', options:[{letter:'A',text:'Trabalhar com dedicação'},{letter:'B',text:'Negligência e desleixo no trabalho'},{letter:'C',text:'Fazer hora extra'},{letter:'D',text:'Pedir licença médica'},{letter:'E',text:'Trabalhar em casa'}], correct:'B', explanation:'Desídia é negligência, preguiça, falta de cuidado nas funções. É causa de demissão do servidor público.', relatedLesson:'cg4' },
  { id:'q45', subject:'conhecimentos', difficulty:1, text:'Saquarema é conhecida como a capital nacional de qual esporte?', options:[{letter:'A',text:'Futebol'},{letter:'B',text:'Vôlei'},{letter:'C',text:'Surf'},{letter:'D',text:'Natação'},{letter:'E',text:'Atletismo'}], correct:'C', explanation:'Saquarema é conhecida como "Capital Nacional do Surf", com a praia de Itaúna recebendo campeonatos mundiais.', relatedLesson:'cg1' },
  { id:'q46', subject:'conhecimentos', difficulty:2, text:'Segundo o Art. 5º da CF, são direitos fundamentais, EXCETO:', options:[{letter:'A',text:'Direito à vida'},{letter:'B',text:'Direito à liberdade'},{letter:'C',text:'Direito à igualdade'},{letter:'D',text:'Direito à propriedade'},{letter:'E',text:'Direito à riqueza'}], correct:'E', explanation:'Art. 5º garante vida, liberdade, igualdade, segurança e propriedade. "Direito à riqueza" não existe na CF.', relatedLesson:'cg3' },
  { id:'q47', subject:'conhecimentos', difficulty:1, text:'O SUS é o sistema público de saúde do Brasil. O que significa SUS?', options:[{letter:'A',text:'Sistema Universal de Saúde'},{letter:'B',text:'Sistema Único de Saúde'},{letter:'C',text:'Serviço Unificado de Saúde'},{letter:'D',text:'Sistema Unido de Segurança'},{letter:'E',text:'Serviço Único de Segurança'}], correct:'B', explanation:'SUS = Sistema Único de Saúde. É universal (para todos) e gratuito.', relatedLesson:'cg5' },
  { id:'q48', subject:'conhecimentos', difficulty:2, text:'A Câmara Municipal pertence a qual Poder?', options:[{letter:'A',text:'Executivo'},{letter:'B',text:'Judiciário'},{letter:'C',text:'Legislativo'},{letter:'D',text:'Moderador'},{letter:'E',text:'Ministerial'}], correct:'C', explanation:'A Câmara Municipal é o Poder Legislativo do município. Os vereadores criam leis e fiscalizam o prefeito (Executivo).', relatedLesson:'cg2' },
  { id:'q49', subject:'conhecimentos', difficulty:3, text:'Quais são os fundamentos da República Federativa do Brasil (Art. 1º da CF)?', options:[{letter:'A',text:'Liberdade, igualdade e fraternidade'},{letter:'B',text:'Soberania, cidadania, dignidade, valores sociais e pluralismo político'},{letter:'C',text:'Educação, saúde, moradia e segurança'},{letter:'D',text:'Democracia, república e federação'},{letter:'E',text:'Trabalho, capital e produção'}], correct:'B', explanation:'Art. 1º: Soberania, cidadania, dignidade da pessoa humana, valores sociais do trabalho e da livre iniciativa, e pluralismo político (SO-CI-DI-VA-PLU).', relatedLesson:'cg3' },
  { id:'q50', subject:'conhecimentos', difficulty:1, text:'O servidor público que usa o cargo para obter vantagens pessoais comete:', options:[{letter:'A',text:'Ato de eficiência'},{letter:'B',text:'Improbidade administrativa'},{letter:'C',text:'Ato legal'},{letter:'D',text:'Promoção funcional'},{letter:'E',text:'Ato discricionário'}], correct:'B', explanation:'Usar o cargo para vantagens pessoais é improbidade administrativa, violando o princípio da moralidade e da impessoalidade.', relatedLesson:'cg4' },
  { id:'q51', subject:'conhecimentos', difficulty:2, text:'O princípio da LEGALIDADE para o servidor público significa que ele:', options:[{letter:'A',text:'Pode fazer tudo que quiser'},{letter:'B',text:'Só pode fazer o que a lei permite'},{letter:'C',text:'Pode ignorar leis antigas'},{letter:'D',text:'Segue apenas ordens do chefe'},{letter:'E',text:'Tem liberdade total de ação'}], correct:'B', explanation:'Para o servidor, legalidade = só pode fazer o que a lei expressamente autoriza. Para o cidadão, pode fazer tudo que a lei não proíbe.', relatedLesson:'cg2' },
  { id:'real_q1', subject:'portugues', difficulty:2, text:'A proposta já formulada no título, que será desenvolvida ao longo do texto, consiste em:', options:[{letter:'A',text:'extinção imediata da organização familiar atual'},{letter:'B',text:'restrição dos cargos de cheﬁ a às proﬁ ssionais mulheres'},{letter:'C',text:'necessidade de inverter as relações hierárquicas na sociedade'},{letter:'D',text:'revisão das regras eleitorais para viabilizar a eleição de mulheres'},{letter:'E',text:'garantia da ascensão proﬁ ssional da mulher aos postos de comando'}], correct:'E', explanation:'Questão 1 do concurso oficial de 2015 (Prefeitura de Saquarema / CEPERJ). A alternativa correta é a letra E.', relatedLesson:'po1' },
  { id:'real_q2', subject:'portugues', difficulty:2, text:'Em relação ao modo de organização das ideias, o texto lido se caracteriza por:', options:[{letter:'A',text:'apresentar uma descrição neutra dos dados mais relevantes'},{letter:'B',text:'narrar insatisfações masculinas com a situação cotidiana de trabalho'},{letter:'C',text:'comparar a realidade brasileira com a vivida em outros países'},{letter:'D',text:'manifestar visão crítica sobre conquistas e diﬁ culdades atuais'},{letter:'E',text:'contrapor os argumentos feministas sobre as condições de trabalho'}], correct:'D', explanation:'Questão 2 do concurso oficial de 2015 (Prefeitura de Saquarema / CEPERJ). A alternativa correta é a letra D.', relatedLesson:'po1' },
  { id:'real_q3', subject:'portugues', difficulty:2, text:'Uma evidência da desigualdade de gênero, apontada pelo texto, reside no fato de:', options:[{letter:'A',text:'mulheres com mais escolaridade receberem salários menores do que os dos homens'},{letter:'B',text:'os homens terem mais facilidade de horário para levar seus ﬁ lhos à creche'},{letter:'C',text:'as mulheres serem sumariamente demitidas quando realizam aborto'},{letter:'D',text:'os homens terem mais resistência em ajudar familiares mais velhos e com diﬁ culdade'},{letter:'E',text:'as mulheres terem mais impedimentos para participar de reu- niões fora de sua cidade'}], correct:'A', explanation:'Questão 3 do concurso oficial de 2015 (Prefeitura de Saquarema / CEPERJ). A alternativa correta é a letra A.', relatedLesson:'po1' },
  { id:'real_q4', subject:'portugues', difficulty:2, text:'Entre as propostas de mudança apontadas pelo texto, a igualdade de condições da mulher depende de:', options:[{letter:'A',text:'aprovação da lei do salário mínimo único'},{letter:'B',text:'revisão do conceito de família na Constituição'},{letter:'C',text:'universalização do direito ao acesso às creches'},{letter:'D',text:'reformulação do papel dos ﬁ lhos no estatuto do idoso'},{letter:'E',text:'implementação de novos itens na lei Maria da Penha'}], correct:'C', explanation:'Questão 4 do concurso oficial de 2015 (Prefeitura de Saquarema / CEPERJ). A alternativa correta é a letra C.', relatedLesson:'po1' },
  { id:'real_q5', subject:'portugues', difficulty:2, text:'De acordo com o texto, a situação das mulheres atualmente:', options:[{letter:'A',text:'é idealizada, por elaboração das gerações anteriores'},{letter:'B',text:'está horrível, motivada por falta de união das mulheres'},{letter:'C',text:'permanece insustentável, assegurada pelas campanhas midi- áticas'},{letter:'D',text:'possui conquistas, pautadas por necessidade de melhorias'},{letter:'E',text:'ﬁ ca indiferente, reforçada pela ausência de lutas'}], correct:'D', explanation:'Questão 5 do concurso oficial de 2015 (Prefeitura de Saquarema / CEPERJ). A alternativa correta é a letra D.', relatedLesson:'po1' },
  { id:'real_q6', subject:'portugues', difficulty:2, text:'O par de palavras que melhor caracteriza, na visão dos autores, os patamares atuais da condição feminina no mercado de trabalho é:', options:[{letter:'A',text:'situação/ ideal'},{letter:'B',text:'mercado/ gênero'},{letter:'C',text:'elevação/ ascensão'},{letter:'D',text:'cheﬁ a/ escolaridade'},{letter:'E',text:'adversidades/ avanço'}], correct:'E', explanation:'Questão 6 do concurso oficial de 2015 (Prefeitura de Saquarema / CEPERJ). A alternativa correta é a letra E.', relatedLesson:'po1' },
  { id:'real_q7', subject:'portugues', difficulty:2, text:'No segundo parágrafo, o emprego de “recentemente” reforça a seguinte ideia:', options:[{letter:'A',text:'trata-se de alteração atual em tendência anterior'},{letter:'B',text:'observa-se permanência indesejável das injustiças'},{letter:'C',text:'percebe-se comparação com momentos históricos mais produ- tivos'},{letter:'D',text:'indica-se contradição entre as políticas públicas e sua imple- mentação'},{letter:'E',text:'ressalta-se decréscimo das taxas em oposição aos esforços do governo'}], correct:'A', explanation:'Questão 7 do concurso oficial de 2015 (Prefeitura de Saquarema / CEPERJ). A alternativa correta é a letra A.', relatedLesson:'po1' },
  { id:'real_q8', subject:'portugues', difficulty:2, text:'A visão de que a mão de obra feminina é mais cara, segundo os autores, representa:', options:[{letter:'A',text:'um fardo biológico imposto pela gravidez'},{letter:'B',text:'um problema gerado pelas leis trabalhistas'},{letter:'C',text:'uma demagogia eleitoreira com a ampliação da licença'},{letter:'D',text:'um preconceito gerador de sobrecarga para as mulheres'},{letter:'E',text:'uma atitude de submissão feminina a patrões gananciosos'}], correct:'D', explanation:'Questão 8 do concurso oficial de 2015 (Prefeitura de Saquarema / CEPERJ). A alternativa correta é a letra D.', relatedLesson:'po1' },
  { id:'real_q9', subject:'portugues', difficulty:2, text:'“Todo o movimento de elevação do número de postos de trabalho com carteira de trabalho assinada, no período recente, beneﬁ ciou também as mulheres”. Essa frase contém o seguinte pressuposto:', options:[{letter:'A',text:'o trabalho informal permanece em condição de estagnação'},{letter:'B',text:'o aumento de postos de trabalho é conquista de homens e mulheres'},{letter:'C',text:'a carteira assinada é um direito ainda muito recente e pouco valorizado'},{letter:'D',text:'as mulheres só possuem direitos trabalhistas quando ocupam cargos'},{letter:'E',text:'os postos de trabalho ﬁ nalmente saíram do movimento de decréscimo'}], correct:'B', explanation:'Questão 9 do concurso oficial de 2015 (Prefeitura de Saquarema / CEPERJ). A alternativa correta é a letra B.', relatedLesson:'po1' },
  { id:'real_q10', subject:'portugues', difficulty:2, text:'No quinto parágrafo, os dados extraídos do IBGE sustentam a seguinte ideia:', options:[{letter:'A',text:'as mulheres gostam de fazer hora-extra de trabalho'},{letter:'B',text:'os homens se distraem muito com transmissões de futebol'},{letter:'C',text:'o instinto maternal é um alicerce inalterável de nossa sociedade'},{letter:'D',text:'o trabalho doméstico recai principalmente sobre as mulheres'},{letter:'E',text:'os pais impedem a ascensão proﬁ ssional de suas ﬁ lhas --- PAGE 3 --- pcimarkpci MDAwMDowMDAwOjAwMDA6MDAwMDowMDAwOmZmZmY6YmQzNDoyYzIy:RnJpLCAyOSBNYXkgMjAyNiAxMjo1Mjo0NCAtMDMwMA== www.pciconcursos.com.br www.pciconcursos.com.br Assistente Administrativo 3 GOVERNO DO ESTADO DO RIO DE JANEIRO - PREFEITURA DE SAQUAREMA Fundação Centro Estadual de Estatísticas, Pesquisas e Formação de Servidores Públicos do Rio de Janeiro - CEPERJ CONHECIMENTOS GERAIS'}], correct:'D', explanation:'Questão 10 do concurso oficial de 2015 (Prefeitura de Saquarema / CEPERJ). A alternativa correta é a letra D.', relatedLesson:'po1' },
  { id:'real_q11', subject:'conhecimentos', difficulty:2, text:'Nos termos da Lei Orgânica do município de Saquarema, é condição essencial para a investidura no cargo de Secretário Municipal ou Diretor equivalente:', options:[{letter:'A',text:'ser brasileiro ou estrangeiro residente no país há mais de 15 anos'},{letter:'B',text:'ser maior de 18 (dezoito) anos de idade'},{letter:'C',text:'ter graduação superior ou ensino médio, além de curso de capacitação'},{letter:'D',text:'estar no exercício dos direitos políticos'},{letter:'E',text:'não ter sido eleito para mandato eletivo no Poder Legislativo Municipal'}], correct:'D', explanation:'Questão 11 do concurso oficial de 2015 (Prefeitura de Saquarema / CEPERJ). A alternativa correta é a letra D.', relatedLesson:'co1' },
  { id:'real_q12', subject:'conhecimentos', difficulty:2, text:'Das atribuições ﬁ xadas em lei, não é competência dos Se- cretários ou Diretores municipais:', options:[{letter:'A',text:'subscrever atos e regulamentos referentes aos seus órgãos'},{letter:'B',text:'expedir instruções para a boa execução das leis, decretos e regulamentos'},{letter:'C',text:'apresentar ao prefeito relatório anual dos serviços realizados por suas repartições'},{letter:'D',text:'comparecer à Câmara Municipal, sempre que por esta convo- cados, para a prestação de esclarecimentos oﬁ ciais'},{letter:'E',text:'apresentar, ao Poder Legislativo, os projetos de lei sobre estru- tura de cargos, carreira e remuneração de servidores públicos municipais'}], correct:'E', explanation:'Questão 12 do concurso oficial de 2015 (Prefeitura de Saquarema / CEPERJ). A alternativa correta é a letra E.', relatedLesson:'co1' },
  { id:'real_q13', subject:'conhecimentos', difficulty:2, text:'Os crimes de responsabilidade do prefeito estão previstos em:', options:[{letter:'A',text:'lei estadual'},{letter:'B',text:'resolução do Senado'},{letter:'C',text:'lei federal'},{letter:'D',text:'regulamento da Polícia Federal'},{letter:'E',text:'lei municipal'}], correct:'C', explanation:'Questão 13 do concurso oficial de 2015 (Prefeitura de Saquarema / CEPERJ). A alternativa correta é a letra C.', relatedLesson:'co1' },
  { id:'real_q14', subject:'conhecimentos', difficulty:2, text:'É vedado ao prefeito municipal:', options:[{letter:'A',text:'assumir, por qualquer forma, compromissos ﬁ nanceiros para execução de programas ou projetos após o término do seu mandato, não previstos na legislação orçamentária'},{letter:'B',text:'representar o município em juízo e fora dele, sob pena de invasão de competência da Procuradoria do Município'},{letter:'C',text:'vetar, no todo ou em parte, os projetos de lei aprovados pela Câmara, tendo em vista a observância ao princípio da separa- ção dos poderes'},{letter:'D',text:'decretar, nos termos da lei, a desapropriação por necessidade ou utilidade pública, ou por interesse social'},{letter:'E',text:'resolver sobre requerimentos, reclamações ou representações que Ihe forem dirigidas'}], correct:'A', explanation:'Questão 14 do concurso oficial de 2015 (Prefeitura de Saquarema / CEPERJ). A alternativa correta é a letra A.', relatedLesson:'co1' },
  { id:'real_q15', subject:'conhecimentos', difficulty:2, text:'A ﬁ scalização contábil, ﬁ nanceira e orçamentária do Município será exercida mediante controle externo, pela:', options:[{letter:'A',text:'Procuradoria Geral de Justiça'},{letter:'B',text:'Câmara Municipal'},{letter:'C',text:'Assembleia Legislativa'},{letter:'D',text:'Secretaria Municipal de Administração'},{letter:'E',text:'Subprefeitura'}], correct:'B', explanation:'Questão 15 do concurso oficial de 2015 (Prefeitura de Saquarema / CEPERJ). A alternativa correta é a letra B.', relatedLesson:'co1' },
  { id:'real_q16', subject:'conhecimentos', difficulty:2, text:'O Poder Executivo manterá sistema de controle interno a ﬁ m de:', options:[{letter:'A',text:'criar condições indispensáveis para assegurar ineﬁ cácia do con- trole externo e irregularidade à realização da receita e da despesa'},{letter:'B',text:'acompanhar as execuções de programas de trabalho e do orçamento'},{letter:'C',text:'julgar os resultados alcançados pelos administradores'},{letter:'D',text:'autorizar a execução dos contratos e empenhar as respectivas despesas'},{letter:'E',text:'assessorar juridicamente o prefeito e representar o município judicialmente'}], correct:'B', explanation:'Questão 16 do concurso oficial de 2015 (Prefeitura de Saquarema / CEPERJ). A alternativa correta é a letra B.', relatedLesson:'co1' },
  { id:'real_q17', subject:'conhecimentos', difficulty:2, text:'É lei complementar, dentre outras previstas na Lei Orgânica municipal:', options:[{letter:'A',text:'cada resolução dos secretários municipais'},{letter:'B',text:'a que autorizar o prefeito a se ausentar do Município por prazo de até 15 (quinze) dias'},{letter:'C',text:'a que autorizar a tomada de contas do prefeito, quando este não a prestar nos prazos legalmente estabelecidos'},{letter:'D',text:'a lei instituidora do regime jurídico dos servidores municipais'},{letter:'E',text:'a que estabelecer a escolha do presidente da Câmara Municipal'}], correct:'D', explanation:'Questão 17 do concurso oficial de 2015 (Prefeitura de Saquarema / CEPERJ). A alternativa correta é a letra D.', relatedLesson:'co1' },
  { id:'real_q18', subject:'conhecimentos', difficulty:2, text:'São municípios que, no Estado do Rio de Janeiro, integram a mesma região de governo do Município de Saquarema:', options:[{letter:'A',text:'Cabo Frio e Nova Friburgo'},{letter:'B',text:'Maricá e Silva Jardim'},{letter:'C',text:'Araruama e Arraial do Cabo'},{letter:'D',text:'Itaboraí e Rio Bonito'},{letter:'E',text:'São Pedro da Aldeia e Tanguá'}], correct:'C', explanation:'Questão 18 do concurso oficial de 2015 (Prefeitura de Saquarema / CEPERJ). A alternativa correta é a letra C.', relatedLesson:'co1' },
  { id:'real_q19', subject:'conhecimentos', difficulty:2, text:'Não é um município que integre a Região das Baixadas Litorâneas:', options:[{letter:'A',text:'Araruama'},{letter:'B',text:'Casimiro de Abreu'},{letter:'C',text:'Saquarema'},{letter:'D',text:'Armação de Búzios'},{letter:'E',text:'Macaé'}], correct:'E', explanation:'Questão 19 do concurso oficial de 2015 (Prefeitura de Saquarema / CEPERJ). A alternativa correta é a letra E.', relatedLesson:'co1' },
  { id:'real_q20', subject:'conhecimentos', difficulty:2, text:'Segundo dados extraídos do Anuário Estatístico 2013 da Fundação Ceperj, o município da Região das Baixadas Litorâneas com maior PIB per capita em 2010 foi o de:', options:[{letter:'A',text:'Casimiro de Abreu'},{letter:'B',text:'Carapebus'},{letter:'C',text:'Saquarema'},{letter:'D',text:'Rio das Ostras'},{letter:'E',text:'Armação de Búzios MATEMÁTICA'}], correct:'D', explanation:'Questão 20 do concurso oficial de 2015 (Prefeitura de Saquarema / CEPERJ). A alternativa correta é a letra D.', relatedLesson:'co1' },
  { id:'real_q21', subject:'matematica', difficulty:2, text:'Considere que o município de Saquarema possua uma ex- tensão territorial de 360 km². Se esse município tivesse a forma de um retângulo com dimensões, em km, iguais a 12,5 e x, o valor de x seria igual a:', options:[{letter:'A',text:'13,4'},{letter:'B',text:'18,2'},{letter:'C',text:'24,6'},{letter:'D',text:'28,8'},{letter:'E',text:'32,4'}], correct:'D', explanation:'Questão 21 do concurso oficial de 2015 (Prefeitura de Saquarema / CEPERJ). A alternativa correta é a letra D.', relatedLesson:'ma1' },
  { id:'real_q22', subject:'matematica', difficulty:2, text:'Admita que a distância de Saquarema à cidade do Rio de Janeiro seja de 100 km. Uma pessoa percorreu dessa distân- cia de carro e o restante de ônibus. A distância total percorrida de ônibus, em km, foi igual a:', options:[{letter:'A',text:'68,75'},{letter:'B',text:'69,25'},{letter:'C',text:'71,50'},{letter:'D',text:'72,15'},{letter:'E',text:'73,40 --- PAGE 4 --- pcimarkpci MDAwMDowMDAwOjAwMDA6MDAwMDowMDAwOmZmZmY6YmQzNDoyYzIy:RnJpLCAyOSBNYXkgMjAyNiAxMjo1Mjo0NCAtMDMwMA== www.pciconcursos.com.br www.pciconcursos.com.br Assistente Administrativo 4 GOVERNO DO ESTADO DO RIO DE JANEIRO - PREFEITURA DE SAQUAREMA Fundação Centro Estadual de Estatísticas, Pesquisas e Formação de Servidores Públicos do Rio de Janeiro - CEPERJ'}], correct:'A', explanation:'Questão 22 do concurso oficial de 2015 (Prefeitura de Saquarema / CEPERJ). A alternativa correta é a letra A.', relatedLesson:'ma1' },
  { id:'real_q28', subject:'matematica', difficulty:2, text:'Leia com atenção a notícia abaixo: “No dia 16 de maio, foi realizado, em Sampaio Corrêa, o Show do Trabalhador. O evento começou às 19 horas e terminou às 22h.” Suponha que Fátima tenha chegado ao show exatamente às 19h, e que tenha ido embora 20 minutos antes do seu término. Isso signiﬁ ca dizer que Fátima permaneceu no show um total de n minutos. O valor de n é igual a:', options:[{letter:'A',text:'120'},{letter:'B',text:'130'},{letter:'C',text:'140'},{letter:'D',text:'150'},{letter:'E',text:'160'}], correct:'E', explanation:'Questão 28 do concurso oficial de 2015 (Prefeitura de Saquarema / CEPERJ). A alternativa correta é a letra E.', relatedLesson:'ma1' },
  { id:'real_q29', subject:'matematica', difficulty:2, text:'Uma agência de turismo usa a fórmula C = para determinar o custo C, em reais, de um passeio para grupos com x pessoas. Se um determinado grupo pagou um total de R$ 1.805,00 por um passeio, a soma dos algarismos do número que representa a quantidade de pessoas desse grupo é igual a:', options:[{letter:'A',text:'10'},{letter:'B',text:'11'},{letter:'C',text:'12'},{letter:'D',text:'13'},{letter:'E',text:'14'}], correct:'C', explanation:'Questão 29 do concurso oficial de 2015 (Prefeitura de Saquarema / CEPERJ). A alternativa correta é a letra C.', relatedLesson:'ma1' },
  { id:'real_q30', subject:'matematica', difficulty:2, text:'Observe a seguinte tabela. Ela mostra o número de pessoas que se hospedaram em uma pousada de Saquarema nos meses de janeiro e fevereiro de 2015. Se (360, 300, x) formam uma progressão geométrica, o valor de x corresponde a:', options:[{letter:'A',text:'280'},{letter:'B',text:'270'},{letter:'C',text:'260'},{letter:'D',text:'250'},{letter:'E',text:'240'}], correct:'D', explanation:'Questão 30 do concurso oficial de 2015 (Prefeitura de Saquarema / CEPERJ). A alternativa correta é a letra D.', relatedLesson:'ma1' },
  { id:'real_q23', subject:'matematica', difficulty:2, text:'Uma questão de múltipla escolha de uma determinada prova é composta de 5 opções, em que apenas uma é correta. Se João marcar ao acaso uma das opções, a probabilidade de ele acertar a questão é equivalente a:', options:[{letter:'A',text:'0,1'},{letter:'B',text:'0,2'},{letter:'C',text:'0,3'},{letter:'D',text:'0,4'},{letter:'E',text:'0,5'}], correct:'B', explanation:'Questão 23 do concurso oficial de 2015 (Prefeitura de Saquarema / CEPERJ). A alternativa correta é a letra B.', relatedLesson:'ma1' },
  { id:'real_q24', subject:'matematica', difficulty:2, text:'Admita que a distância, em metros, do centro de uma caixa cúbica até o ponto médio de uma de suas arestas seja . A medida, em m3, do volume dessa caixa é igual a:', options:[{letter:'A',text:'2'},{letter:'B',text:'4'},{letter:'C',text:'8'},{letter:'D',text:'16'},{letter:'E',text:'64'}], correct:'E', explanation:'Questão 24 do concurso oficial de 2015 (Prefeitura de Saquarema / CEPERJ). A alternativa correta é a letra E.', relatedLesson:'ma1' },
  { id:'real_q25', subject:'matematica', difficulty:2, text:'Uma loja vende apenas dois tipos de cimento: A e B. Con- sidere que o cimento do tipo A custa R$ 3,20 o quilo, enquanto o do tipo B custa R$ 2,40 o quilo. Certo dia, João comprou um quilo de cimento, sendo x gramas do cimento tipo A e y gramas do tipo B. Se o valor pago por esse quilo de cimento foi de R$ 2,90, a diferença (x – y) equivale a:', options:[{letter:'A',text:'215'},{letter:'B',text:'225'},{letter:'C',text:'250'},{letter:'D',text:'270'},{letter:'E',text:'285'}], correct:'C', explanation:'Questão 25 do concurso oficial de 2015 (Prefeitura de Saquarema / CEPERJ). A alternativa correta é a letra C.', relatedLesson:'ma1' },
  { id:'real_q26', subject:'matematica', difficulty:2, text:'A ﬁ gura a seguir representa um terreno com a forma de um trapézio retângulo. A medida, em metros, do lado BC corresponde a:', options:[{letter:'A',text:'16'},{letter:'B',text:'17'},{letter:'C',text:'18'},{letter:'D',text:'19'},{letter:'E',text:'20'}], correct:'B', explanation:'Questão 26 do concurso oficial de 2015 (Prefeitura de Saquarema / CEPERJ). A alternativa correta é a letra B.', relatedLesson:'ma1' },
  { id:'real_q27', subject:'matematica', difficulty:2, text:'Admita que João faça uso de dois medicamentos diferentes. Um deles deve ser usado de 10 em 10 horas, enquanto que o outro de 8 em 8 horas. João fez uso dos dois medicamentos juntos pela primeira vez numa determinada hora. A partir daí, a próxima vez que usará os dois juntos será exatamente após n horas. O valor de n é igual a:', options:[{letter:'A',text:'10'},{letter:'B',text:'18'},{letter:'C',text:'36'},{letter:'D',text:'40'},{letter:'E',text:'80 Janeiro Fevereiro Março 360 300 x --- PAGE 5 --- pcimarkpci MDAwMDowMDAwOjAwMDA6MDAwMDowMDAwOmZmZmY6YmQzNDoyYzIy:RnJpLCAyOSBNYXkgMjAyNiAxMjo1Mjo0NCAtMDMwMA== www.pciconcursos.com.br www.pciconcursos.com.br Assistente Administrativo 5 GOVERNO DO ESTADO DO RIO DE JANEIRO - PREFEITURA DE SAQUAREMA Fundação Centro Estadual de Estatísticas, Pesquisas e Formação de Servidores Públicos do Rio de Janeiro - CEPERJ INFORMÁTICA'}], correct:'D', explanation:'Questão 27 do concurso oficial de 2015 (Prefeitura de Saquarema / CEPERJ). A alternativa correta é a letra D.', relatedLesson:'ma1' },
  { id:'real_q31', subject:'informatica', difficulty:2, text:'Atualmente, um dos dispositivos de armazenamento de dados é o pendrive, tendo em vista a facilidade de uso, o baixo custo e a considerável capacidade de armazenamento, na faixa de 8, 16 ou 32 GBytes. Esse dispositivo é integrado à conﬁ guração dos microcomputadores, versão desktop e notebooks, por meio de uma conexão conhecida pela seguinte sigla:', options:[{letter:'A',text:'PCI'},{letter:'B',text:'USB'},{letter:'C',text:'BNC'},{letter:'D',text:'ISA'},{letter:'E',text:'RCA'}], correct:'B', explanation:'Questão 31 do concurso oficial de 2015 (Prefeitura de Saquarema / CEPERJ). A alternativa correta é a letra B.', relatedLesson:'in1' },
  { id:'real_q32', subject:'informatica', difficulty:2, text:'Entre os dispositivos utilizados na conﬁ guração dos micro- computadores, dois exemplos operam exclusivamente na entrada de dados para processamento, conhecidos por:', options:[{letter:'A',text:'scanner e laserjet'},{letter:'B',text:'laserjet e teclado'},{letter:'C',text:'teclado e mouse'},{letter:'D',text:'mouse e deskjet'},{letter:'E',text:'deskjet e scanner'}], correct:'C', explanation:'Questão 32 do concurso oficial de 2015 (Prefeitura de Saquarema / CEPERJ). A alternativa correta é a letra C.', relatedLesson:'in1' },
  { id:'real_q33', subject:'informatica', difficulty:2, text:'A ﬁ gura abaixo destaca botões existentes no canto superior direito do gerenciador de pastas e arquivos no Windows 7 BR, quando a janela é exibida na tela de um microcomputador. Os botões BETA e DELTA possuem, respectivamente, os seguintes signiﬁ cados:', options:[{letter:'A',text:'minimizar e restaurar'},{letter:'B',text:'restaurar e minimizar'},{letter:'C',text:'minimizar e maximizar'},{letter:'D',text:'maximizar e restaurar'},{letter:'E',text:'restaurar e maximizar'}], correct:'E', explanation:'Questão 33 do concurso oficial de 2015 (Prefeitura de Saquarema / CEPERJ). A alternativa correta é a letra E.', relatedLesson:'in1' },
  { id:'real_q34', subject:'informatica', difficulty:2, text:'No uso dos recursos do sistema operacional Windows 8.1, um atalho de teclado deve ser utilizado com a ﬁ nalidade de abrir na tela do microcomputador a janela do ambiente gráﬁ co conhecido como gerenciador de pastas e arquivos. Esse atalho de teclado corresponde a pressionar, em sequência, as teclas logotipo do Windows e:', options:[{letter:'A',text:'F7'},{letter:'B',text:'F8'},{letter:'C',text:'C'},{letter:'D',text:'E'},{letter:'E',text:'W'}], correct:'D', explanation:'Questão 34 do concurso oficial de 2015 (Prefeitura de Saquarema / CEPERJ). A alternativa correta é a letra D.', relatedLesson:'in1' },
  { id:'real_q35', subject:'informatica', difficulty:2, text:'Observe o texto abaixo, digitado no editor de textos Word do pacote MSOfﬁ ce 2013 BR. Ao texto foram aplicados um tipo de alinhamento por meio do acio- namento de um ícone existente na Faixa de Opções e um recurso para destacar as letras A, P e O nos inícios dos três parágrafos. O ícone e o recurso são, respectivamente:', options:[{letter:'A',text:'e Capitular'},{letter:'B',text:'e Realçar'},{letter:'C',text:'e Capitular'},{letter:'D',text:'e Realçar'},{letter:'E',text:'e Capitular'}], correct:'A', explanation:'Questão 35 do concurso oficial de 2015 (Prefeitura de Saquarema / CEPERJ). A alternativa correta é a letra A.', relatedLesson:'in1' },
  { id:'real_q36', subject:'informatica', difficulty:2, text:'Observe a planilha abaixo, criada no software Calc do pacote LibreOfﬁ ce v.4.3.5.2. Nessa planilha, foram realizados os procedimentos descritos a seguir. • Em C7 foi inserido um valor de referência para a determinação do valor real, com base no código. Assim, os valores mostrados nas células de E7 a E10 representam a multiplicação do código referente ao produto pelo valor de referência, usando o conceito de referência absoluta • Em F10 foi inserido um valor que representa a soma de todos os valores contidos nas células E7, E8, E9 e 10 As expressões inseridas em E9 e F10 foram, respectivamente:', options:[{letter:'A',text:'=&C&7*D9 e =SOMA(E7:E10)'},{letter:'B',text:'=&C&7*D9 e =SOMA(E7;E10)'},{letter:'C',text:'=#C#7*D9 e =SOMA(E7:E10)'},{letter:'D',text:'=$C$7*D9 e =SOMA(E7;E10)'},{letter:'E',text:'=$C$7*D9 e =SOMA(E7:E10) --- PAGE 6 --- pcimarkpci MDAwMDowMDAwOjAwMDA6MDAwMDowMDAwOmZmZmY6YmQzNDoyYzIy:RnJpLCAyOSBNYXkgMjAyNiAxMjo1Mjo0NCAtMDMwMA== www.pciconcursos.com.br www.pciconcursos.com.br Assistente Administrativo 6 GOVERNO DO ESTADO DO RIO DE JANEIRO - PREFEITURA DE SAQUAREMA Fundação Centro Estadual de Estatísticas, Pesquisas e Formação de Servidores Públicos do Rio de Janeiro - CEPERJ'}], correct:'E', explanation:'Questão 36 do concurso oficial de 2015 (Prefeitura de Saquarema / CEPERJ). A alternativa correta é a letra E.', relatedLesson:'in1' },
  { id:'real_q37', subject:'informatica', difficulty:2, text:'Um funcionário de nível médio da Prefeitura de Saquarema criou uma apresentação de slides no software Powerpoint do pacote MSOfﬁ ce 2013 BR e inseriu no primeiro slide a referência , utilizando um recurso que adiciona um efeito artístico por meio do uso de uma caixa de texto. Esse recurso é conhecido como:', options:[{letter:'A',text:'ClipArt'},{letter:'B',text:'FontArt'},{letter:'C',text:'DrawArt'},{letter:'D',text:'WordArt'},{letter:'E',text:'SmartArt'}], correct:'D', explanation:'Questão 37 do concurso oficial de 2015 (Prefeitura de Saquarema / CEPERJ). A alternativa correta é a letra D.', relatedLesson:'in1' },
  { id:'real_q38', subject:'informatica', difficulty:2, text:'Ao utilizar o browser Google Chrome em um microcomputador com sistema operacional Windows 8.1 BR, um internauta acessa o site da Prefeitura Municipal de Saquarema e deseja imprimir a página visualizada. Para isso, executou um atalho de teclado que mostrou a janela abaixo, ou semelhante a esta, na tela. Nessa janela, clicou no botão . O atalho de teclado que mostrou a janela acima é:', options:[{letter:'A',text:'Ctrl + P'},{letter:'B',text:'Alt + P'},{letter:'C',text:'Shift + P'},{letter:'D',text:'Alt + I'},{letter:'E',text:'Ctrl + I'}], correct:'A', explanation:'Questão 38 do concurso oficial de 2015 (Prefeitura de Saquarema / CEPERJ). A alternativa correta é a letra A.', relatedLesson:'in1' },
  { id:'real_q39', subject:'informatica', difficulty:2, text:'Mensagens de correio eletrônico recebidas da internet são armazenadas no software Thunderbird Mozilla em um recurso conhecido por Caixa de:', options:[{letter:'A',text:'Saída'},{letter:'B',text:'Entrada'},{letter:'C',text:'Mensagens'},{letter:'D',text:'Enviados'},{letter:'E',text:'Lidos'}], correct:'B', explanation:'Questão 39 do concurso oficial de 2015 (Prefeitura de Saquarema / CEPERJ). A alternativa correta é a letra B.', relatedLesson:'in1' },
  { id:'real_q40', subject:'informatica', difficulty:2, text:'No que diz respeito à segurança de equipamentos, de sis- temas, em redes e na internet, o termo ﬁ rewall possui o seguinte signiﬁ cado:', options:[{letter:'A',text:'software de ataque às redes de computadores, empregado por hackers e crackers'},{letter:'B',text:'sistema alternativo de energia para proteção de equipamentos de informática na internet'},{letter:'C',text:'recurso empregado em redes de computadores que tem por objetivo evitar acessos não autorizados'},{letter:'D',text:'método empregado na execução de cópias de segurança para garantir a integridade da informação'},{letter:'E',text:'serviço virtual de computação em nuvem para armazenamento de pastas e arquivos'}], correct:'C', explanation:'Questão 40 do concurso oficial de 2015 (Prefeitura de Saquarema / CEPERJ). A alternativa correta é a letra C.', relatedLesson:'in1' },
  { id:'sim_q1', subject:'portugues', difficulty:1, text:'Em interpretação, a alternativa correta deve estar:', options:[{letter:'A',text:'apenas bonita'},{letter:'B',text:'apoiada no texto'},{letter:'C',text:'fora do tema'},{letter:'D',text:'sempre no título'},{letter:'E',text:'em opinião pessoal'}], correct:'B', explanation:'Questão 1 do simulado final da apostila. A alternativa correta é a letra B.', relatedLesson:'po1' },
  { id:'sim_q2', subject:'portugues', difficulty:1, text:'A crase pode ocorrer em:', options:[{letter:'A',text:'vou a pé'},{letter:'B',text:'entreguei à servidora'},{letter:'C',text:'começou a chover'},{letter:'D',text:'a ele'},{letter:'E',text:'a estudar'}], correct:'B', explanation:'Questão 2 do simulado final da apostila. A alternativa correta é a letra B.', relatedLesson:'po1' },
  { id:'sim_q3', subject:'portugues', difficulty:1, text:'“Não se esqueça” apresenta caso de:', options:[{letter:'A',text:'ênclise obrigatória'},{letter:'B',text:'próclise atraída por palavra negativa'},{letter:'C',text:'mesóclise'},{letter:'D',text:'voz passiva'},{letter:'E',text:'sujeito inexistente'}], correct:'B', explanation:'Questão 3 do simulado final da apostila. A alternativa correta é a letra B.', relatedLesson:'po1' },
  { id:'sim_q4', subject:'portugues', difficulty:1, text:'A palavra “moralidade” é formada por:', options:[{letter:'A',text:'radical e sufixo'},{letter:'B',text:'apenas prefixo'},{letter:'C',text:'sigla'},{letter:'D',text:'onomatopeia'},{letter:'E',text:'interjeição'}], correct:'A', explanation:'Questão 4 do simulado final da apostila. A alternativa correta é a letra A.', relatedLesson:'po1' },
  { id:'sim_q5', subject:'portugues', difficulty:1, text:'Em “Os documentos foram arquivados”, há voz:', options:[{letter:'A',text:'ativa'},{letter:'B',text:'passiva'},{letter:'C',text:'reflexiva'},{letter:'D',text:'imperativa'},{letter:'E',text:'nominal'}], correct:'B', explanation:'Questão 5 do simulado final da apostila. A alternativa correta é a letra B.', relatedLesson:'po1' },
  { id:'sim_q6', subject:'portugues', difficulty:1, text:'A vírgula é inadequada em:', options:[{letter:'A',text:'Carlos, servidor atento, revisou o texto.'},{letter:'B',text:'Ao chegar, conferiu os dados.'},{letter:'C',text:'O candidato, estudou muito.'},{letter:'D',text:'Estudou, portanto, passou.'},{letter:'E',text:'Saquarema, cidade litorânea, cresceu.'}], correct:'C', explanation:'Questão 6 do simulado final da apostila. A alternativa correta é a letra C.', relatedLesson:'po1' },
  { id:'sim_q7', subject:'portugues', difficulty:1, text:'Antônimo de “eficiente” é:', options:[{letter:'A',text:'ágil'},{letter:'B',text:'capaz'},{letter:'C',text:'produtivo'},{letter:'D',text:'ineficiente'},{letter:'E',text:'adequado'}], correct:'D', explanation:'Questão 7 do simulado final da apostila. A alternativa correta é a letra D.', relatedLesson:'po1' },
  { id:'sim_q8', subject:'portugues', difficulty:1, text:'Função referencial predomina em texto:', options:[{letter:'A',text:'informativo'},{letter:'B',text:'poético'},{letter:'C',text:'emocional puro'},{letter:'D',text:'apelativo publicitário'},{letter:'E',text:'fático apenas'}], correct:'A', explanation:'Questão 8 do simulado final da apostila. A alternativa correta é a letra A.', relatedLesson:'po1' },
  { id:'sim_q9', subject:'portugues', difficulty:1, text:'Regência correta:', options:[{letter:'A',text:'obedecer o chefe'},{letter:'B',text:'assistir o filme no sentido de ver, uso informal'},{letter:'C',text:'preferir mais uma coisa do que outra'},{letter:'D',text:'visar ao cargo no sentido de almejar'},{letter:'E',text:'chegar em casa, norma culta exclusiva'}], correct:'D', explanation:'Questão 9 do simulado final da apostila. A alternativa correta é a letra D.', relatedLesson:'po1' },
  { id:'sim_q10', subject:'portugues', difficulty:1, text:'Intertextualidade é:', options:[{letter:'A',text:'relação entre textos'},{letter:'B',text:'erro ortográfico'},{letter:'C',text:'sujeito oculto'},{letter:'D',text:'tipo de oração'},{letter:'E',text:'classe invariável'}], correct:'A', explanation:'Questão 10 do simulado final da apostila. A alternativa correta é a letra A.', relatedLesson:'po1' },
  { id:'sim_q11', subject:'matematica', difficulty:2, text:'20% de 250 é:', options:[{letter:'A',text:'25'},{letter:'B',text:'40'},{letter:'C',text:'50'},{letter:'D',text:'60'},{letter:'E',text:'75'}], correct:'C', explanation:'Questão 11 do simulado final da apostila. A alternativa correta é a letra C.', relatedLesson:'ma1' },
  { id:'sim_q12', subject:'matematica', difficulty:2, text:'MMC de 6 e 8 é:', options:[{letter:'A',text:'12'},{letter:'B',text:'14'},{letter:'C',text:'18'},{letter:'D',text:'24'},{letter:'E',text:'48'}], correct:'D', explanation:'Questão 12 do simulado final da apostila. A alternativa correta é a letra D.', relatedLesson:'ma1' },
  { id:'sim_q13', subject:'matematica', difficulty:2, text:'Na PA 3, 7, 11, o próximo termo é:', options:[{letter:'A',text:'12'},{letter:'B',text:'13'},{letter:'C',text:'14'},{letter:'D',text:'15'},{letter:'E',text:'16'}], correct:'D', explanation:'Questão 13 do simulado final da apostila. A alternativa correta é a letra D.', relatedLesson:'ma1' },
  { id:'sim_q14', subject:'matematica', difficulty:2, text:'Na PG 2, 6, 18, o próximo termo é:', options:[{letter:'A',text:'24'},{letter:'B',text:'36'},{letter:'C',text:'48'},{letter:'D',text:'54'},{letter:'E',text:'72'}], correct:'D', explanation:'Questão 14 do simulado final da apostila. A alternativa correta é a letra D.', relatedLesson:'ma1' },
  { id:'sim_q15', subject:'matematica', difficulty:2, text:'Se 5 cadernos custam R$ 40, 8 custam:', options:[{letter:'A',text:'48'},{letter:'B',text:'56'},{letter:'C',text:'60'},{letter:'D',text:'64'},{letter:'E',text:'72'}], correct:'D', explanation:'Questão 15 do simulado final da apostila. A alternativa correta é a letra D.', relatedLesson:'ma1' },
  { id:'sim_q16', subject:'matematica', difficulty:2, text:'Probabilidade de acertar uma questão de 5 alternativas ao acaso:', options:[{letter:'A',text:'1/2'},{letter:'B',text:'1/3'},{letter:'C',text:'1/4'},{letter:'D',text:'1/5'},{letter:'E',text:'2/5'}], correct:'D', explanation:'Questão 16 do simulado final da apostila. A alternativa correta é a letra D.', relatedLesson:'ma1' },
  { id:'sim_q17', subject:'matematica', difficulty:2, text:'Média de 7, 9 e 14:', options:[{letter:'A',text:'9'},{letter:'B',text:'10'},{letter:'C',text:'11'},{letter:'D',text:'12'},{letter:'E',text:'13'}], correct:'B', explanation:'Questão 17 do simulado final da apostila. A alternativa correta é a letra B.', relatedLesson:'ma1' },
  { id:'sim_q18', subject:'matematica', difficulty:2, text:'Equação x + 12 = 30. x =', options:[{letter:'A',text:'12'},{letter:'B',text:'15'},{letter:'C',text:'18'},{letter:'D',text:'20'},{letter:'E',text:'42'}], correct:'C', explanation:'Questão 18 do simulado final da apostila. A alternativa correta é a letra C.', relatedLesson:'ma1' },
  { id:'sim_q19', subject:'matematica', difficulty:2, text:'Desconto de 10% em R$ 90:', options:[{letter:'A',text:'R$ 9'},{letter:'B',text:'R$ 10'},{letter:'C',text:'R$ 18'},{letter:'D',text:'R$ 81'},{letter:'E',text:'R$ 99'}], correct:'A', explanation:'Questão 19 do simulado final da apostila. A alternativa correta é a letra A.', relatedLesson:'ma1' },
  { id:'sim_q20', subject:'matematica', difficulty:2, text:'Razão 3/4 equivale a:', options:[{letter:'A',text:'0,25'},{letter:'B',text:'0,5'},{letter:'C',text:'0,75'},{letter:'D',text:'1,25'},{letter:'E',text:'1,75'}], correct:'C', explanation:'Questão 20 do simulado final da apostila. A alternativa correta é a letra C.', relatedLesson:'ma1' },
  { id:'sim_q21', subject:'informatica', difficulty:2, text:'Atalho para imprimir:', options:[{letter:'A',text:'Ctrl+C'},{letter:'B',text:'Ctrl+P'},{letter:'C',text:'Ctrl+V'},{letter:'D',text:'Alt+Tab'},{letter:'E',text:'Win+L'}], correct:'B', explanation:'Questão 21 do simulado final da apostila. A alternativa correta é a letra B.', relatedLesson:'in1' },
  { id:'sim_q22', subject:'informatica', difficulty:2, text:'Windows + E abre:', options:[{letter:'A',text:'e-mail'},{letter:'B',text:'explorador de arquivos'},{letter:'C',text:'editor de texto'},{letter:'D',text:'calculadora'},{letter:'E',text:'navegador sempre'}], correct:'B', explanation:'Questão 22 do simulado final da apostila. A alternativa correta é a letra B.', relatedLesson:'in1' },
  { id:'sim_q23', subject:'informatica', difficulty:2, text:'Firewall é:', options:[{letter:'A',text:'antena'},{letter:'B',text:'barreira de controle de acesso'},{letter:'C',text:'tipo de impressora'},{letter:'D',text:'atalho do Word'},{letter:'E',text:'memória RAM'}], correct:'B', explanation:'Questão 23 do simulado final da apostila. A alternativa correta é a letra B.', relatedLesson:'in1' },
  { id:'sim_q24', subject:'informatica', difficulty:2, text:'Dispositivo de entrada:', options:[{letter:'A',text:'monitor'},{letter:'B',text:'impressora'},{letter:'C',text:'teclado'},{letter:'D',text:'caixa de som'},{letter:'E',text:'projetor'}], correct:'C', explanation:'Questão 24 do simulado final da apostila. A alternativa correta é a letra C.', relatedLesson:'in1' },
  { id:'sim_q25', subject:'informatica', difficulty:2, text:'Pendrive usa conexão:', options:[{letter:'A',text:'USB'},{letter:'B',text:'HDMI apenas'},{letter:'C',text:'VGA'},{letter:'D',text:'RJ11'},{letter:'E',text:'PS/2 obrigatória'}], correct:'A', explanation:'Questão 25 do simulado final da apostila. A alternativa correta é a letra A.', relatedLesson:'in1' },
  { id:'sim_q26', subject:'informatica', difficulty:2, text:'Excel/Calc trabalha principalmente com:', options:[{letter:'A',text:'slides'},{letter:'B',text:'planilhas'},{letter:'C',text:'áudio'},{letter:'D',text:'vídeo'},{letter:'E',text:'antivírus'}], correct:'B', explanation:'Questão 26 do simulado final da apostila. A alternativa correta é a letra B.', relatedLesson:'in1' },
  { id:'sim_q27', subject:'informatica', difficulty:2, text:'WordArt está associado a:', options:[{letter:'A',text:'efeito artístico em texto'},{letter:'B',text:'backup'},{letter:'C',text:'firewall'},{letter:'D',text:'navegador'},{letter:'E',text:'sistema operacional'}], correct:'A', explanation:'Questão 27 do simulado final da apostila. A alternativa correta é a letra A.', relatedLesson:'in1' },
  { id:'sim_q28', subject:'informatica', difficulty:2, text:'Mensagens recebidas ficam em:', options:[{letter:'A',text:'Caixa de Saída'},{letter:'B',text:'Caixa de Entrada'},{letter:'C',text:'Itens Enviados'},{letter:'D',text:'Rascunhos'},{letter:'E',text:'Lixeira sempre'}], correct:'B', explanation:'Questão 28 do simulado final da apostila. A alternativa correta é a letra B.', relatedLesson:'in1' },
  { id:'sim_q29', subject:'informatica', difficulty:2, text:'Backup significa:', options:[{letter:'A',text:'cópia de segurança'},{letter:'B',text:'vírus'},{letter:'C',text:'golpe'},{letter:'D',text:'senha'},{letter:'E',text:'impressão'}], correct:'A', explanation:'Questão 29 do simulado final da apostila. A alternativa correta é a letra A.', relatedLesson:'in1' },
  { id:'sim_q30', subject:'informatica', difficulty:2, text:'Phishing é:', options:[{letter:'A',text:'editor de imagem'},{letter:'B',text:'golpe com isca para roubar dados'},{letter:'C',text:'tipo de teclado'},{letter:'D',text:'memória física'},{letter:'E',text:'recurso de apresentação'}], correct:'B', explanation:'Questão 30 do simulado final da apostila. A alternativa correta é a letra B.', relatedLesson:'in1' },
  { id:'sim_q31', subject:'conhecimentos', difficulty:1, text:'A Câmara Municipal tem função:', options:[{letter:'A',text:'legislativa e fiscalizadora'},{letter:'B',text:'judicial'},{letter:'C',text:'militar'},{letter:'D',text:'bancária'},{letter:'E',text:'privada'}], correct:'A', explanation:'Questão 31 do simulado final da apostila. A alternativa correta é a letra A.', relatedLesson:'co1' },
  { id:'sim_q32', subject:'conhecimentos', difficulty:1, text:'LIMPE inclui:', options:[{letter:'A',text:'legalidade'},{letter:'B',text:'luxo'},{letter:'C',text:'lucro'},{letter:'D',text:'licença privada'},{letter:'E',text:'liderança partidária obrigatória'}], correct:'A', explanation:'Questão 32 do simulado final da apostila. A alternativa correta é a letra A.', relatedLesson:'co1' },
  { id:'sim_q33', subject:'conhecimentos', difficulty:1, text:'Impessoalidade significa:', options:[{letter:'A',text:'favorecer amigos'},{letter:'B',text:'agir sem perseguição ou privilégio pessoal'},{letter:'C',text:'esconder atos'},{letter:'D',text:'ignorar a lei'},{letter:'E',text:'decidir por emoção'}], correct:'B', explanation:'Questão 33 do simulado final da apostila. A alternativa correta é a letra B.', relatedLesson:'co1' },
  { id:'sim_q34', subject:'conhecimentos', difficulty:1, text:'Publicidade administrativa relaciona-se a:', options:[{letter:'A',text:'segredo absoluto'},{letter:'B',text:'transparência'},{letter:'C',text:'venda comercial'},{letter:'D',text:'propaganda pessoal'},{letter:'E',text:'ocultação'}], correct:'B', explanation:'Questão 34 do simulado final da apostila. A alternativa correta é a letra B.', relatedLesson:'co1' },
  { id:'sim_q35', subject:'conhecimentos', difficulty:1, text:'Lei Orgânica organiza:', options:[{letter:'A',text:'o município'},{letter:'B',text:'a internet'},{letter:'C',text:'a gramática'},{letter:'D',text:'a planilha'},{letter:'E',text:'o teclado'}], correct:'A', explanation:'Questão 35 do simulado final da apostila. A alternativa correta é a letra A.', relatedLesson:'co1' },
  { id:'sim_q36', subject:'conhecimentos', difficulty:1, text:'Assistente Administrativo pode atuar com:', options:[{letter:'A',text:'documentos e atendimento'},{letter:'B',text:'cirurgia'},{letter:'C',text:'sentença judicial'},{letter:'D',text:'policiamento armado'},{letter:'E',text:'perícia criminal'}], correct:'A', explanation:'Questão 36 do simulado final da apostila. A alternativa correta é a letra A.', relatedLesson:'co1' },
  { id:'sim_q37', subject:'conhecimentos', difficulty:1, text:'Eficiência exige:', options:[{letter:'A',text:'resultado adequado'},{letter:'B',text:'desperdício'},{letter:'C',text:'demora proposital'},{letter:'D',text:'favor pessoal'},{letter:'E',text:'desorganização'}], correct:'A', explanation:'Questão 37 do simulado final da apostila. A alternativa correta é a letra A.', relatedLesson:'co1' },
  { id:'sim_q38', subject:'conhecimentos', difficulty:1, text:'Atualidades devem ser estudadas considerando:', options:[{letter:'A',text:'fatos e consequências'},{letter:'B',text:'boatos apenas'},{letter:'C',text:'memes apenas'},{letter:'D',text:'opiniões sem fonte'},{letter:'E',text:'adivinhação'}], correct:'A', explanation:'Questão 38 do simulado final da apostila. A alternativa correta é a letra A.', relatedLesson:'co1' },
  { id:'sim_q39', subject:'conhecimentos', difficulty:1, text:'Moralidade administrativa envolve:', options:[{letter:'A',text:'ética'},{letter:'B',text:'favorecimento'},{letter:'C',text:'segredo indevido'},{letter:'D',text:'improviso ilegal'},{letter:'E',text:'perseguição'}], correct:'A', explanation:'Questão 39 do simulado final da apostila. A alternativa correta é a letra A.', relatedLesson:'co1' },
  { id:'sim_q40', subject:'conhecimentos', difficulty:1, text:'Arquivo de documentos exige:', options:[{letter:'A',text:'organização e responsabilidade'},{letter:'B',text:'descarte aleatório'},{letter:'C',text:'exposição pública'},{letter:'D',text:'mistura sem critério'},{letter:'E',text:'perda proposital Gabarito do simulado 1-B | 2-B | 3-B | 4-A | 5-B | 6-C | 7-D | 8-A | 9-D | 10-A 11-C | 12-D | 13-D | 14-D | 15-D | 16-D | 17-B | 18-C | 19-A | 20-C 21-B | 22-B | 23-B | 24-C | 25-A | 26-B | 27-A | 28-B | 29-A | 30-B 31-A | 32-A | 33-B | 34-B | 35-A | 36-A | 37-A | 38-A | 39-A | 40-A'}], correct:'A', explanation:'Questão 40 do simulado final da apostila. A alternativa correta é a letra A.', relatedLesson:'co1' }
];

// ─── FLASHCARDS (80+) ───
const FLASHCARDS_DATA = [
  // PORTUGUÊS
  {id:'f1',subject:'portugues',front:'O que são proparoxítonas?',back:'Palavras com sílaba tônica na antepenúltima posição. TODAS são acentuadas. Ex: lâmpada, pêssego.'},
  {id:'f2',subject:'portugues',front:'Quando usar crase?',back:'Quando há preposição "a" + artigo "a". Teste: troque por masculino. Se ficar "ao", tem crase.'},
  {id:'f3',subject:'portugues',front:'Advérbio varia em gênero/número?',back:'NÃO! Advérbio é sempre invariável. Se variar, é adjetivo.'},
  {id:'f4',subject:'portugues',front:'O que é inferência textual?',back:'Ler "nas entrelinhas" — entender o que está implícito, não dito diretamente.'},
  {id:'f5',subject:'portugues',front:'Pode separar sujeito e verbo com vírgula?',back:'NUNCA! "Maria, comprou pão" = ERRADO.'},
  {id:'f6',subject:'portugues',front:'O verbo HAVER no sentido de existir é...?',back:'Impessoal (sempre singular). "Houve acidentes" (não "houveram").'},
  {id:'f7',subject:'portugues',front:'Qual a diferença entre "por que" e "porque"?',back:'Por que (separado) = pergunta/explicação. Porque (junto) = pois/causa.'},
  {id:'f8',subject:'portugues',front:'O que é concordância nominal?',back:'Adjetivo concorda com substantivo em gênero e número. "Meninas bonitas."'},
  {id:'f9',subject:'portugues',front:'Quando acentuar oxítonas?',back:'Quando terminam em A(s), E(s), O(s), EM, ENS. Ex: café, parabéns, avô.'},
  {id:'f10',subject:'portugues',front:'O que é texto dissertativo?',back:'Texto que defende uma ideia ou ponto de vista com argumentos.'},
  {id:'f11',subject:'portugues',front:'Plural de "cidadão"?',back:'Cidadãos (exceção da regra -ão → -ões).'},
  {id:'f12',subject:'portugues',front:'"MEIO cansada" ou "MEIA cansada"?',back:'MEIO cansada. "Meio" aqui é advérbio (= um pouco), invariável.'},
  {id:'f13',subject:'portugues',front:'O que é regência verbal?',back:'É a relação de dependência entre verbo e complemento com/sem preposição.'},
  {id:'f14',subject:'portugues',front:'Onde usar "onde" corretamente?',back:'Apenas para lugar físico: "A escola onde estudo". Para outros: use "em que".'},
  {id:'f15',subject:'portugues',front:'O que é sujeito composto?',back:'Dois ou mais núcleos: "João e Maria saíram" — verbo no plural.'},
  {id:'f16',subject:'portugues',front:'"É necessário paciência" — correto?',back:'SIM. Sem artigo antes do substantivo, a expressão fica invariável.'},
  {id:'f17',subject:'portugues',front:'Tipos de texto: quais são?',back:'Narrativo (história), Descritivo (detalhes), Dissertativo (argumentação), Injuntivo (instruções).'},
  {id:'f18',subject:'portugues',front:'Quando NÃO usar crase?',back:'Antes de: masculino, verbo, pronome pessoal (ele/ela), artigo indefinido (uma).'},
  {id:'f19',subject:'portugues',front:'O que é vocativo?',back:'Chamamento direto: "João, venha aqui!" — sempre entre vírgulas.'},
  {id:'f20',subject:'portugues',front:'Substantivo abstrato - o que é?',back:'Nomeia sentimentos, qualidades, ações: amor, beleza, corrida.'},
  // MATEMÁTICA
  {id:'f21',subject:'matematica',front:'Qual a ordem das operações?',back:'PEMDAS: Parênteses → Expoentes → Multiplicação/Divisão → Adição/Subtração.'},
  {id:'f22',subject:'matematica',front:'Como calcular 10% de qualquer valor?',back:'Divida por 10. Ex: 10% de 350 = 35.'},
  {id:'f23',subject:'matematica',front:'Fórmula de Juros Simples?',back:'J = C × i × t (Capital × taxa × tempo). Montante = C + J.'},
  {id:'f24',subject:'matematica',front:'Área do triângulo?',back:'A = (base × altura) / 2.'},
  {id:'f25',subject:'matematica',front:'Área do retângulo?',back:'A = base × altura. Perímetro = 2(b+h).'},
  {id:'f26',subject:'matematica',front:'Como fazer desconto de X%?',back:'Multiplique por (1 - X/100). Ex: desconto 20% = multiplica por 0,80.'},
  {id:'f27',subject:'matematica',front:'O que é regra de três?',back:'Proporção entre duas grandezas. Monte: se A→B, então C→X. Multiplique em cruz.'},
  {id:'f28',subject:'matematica',front:'Quanto é 3/4 em decimal?',back:'0,75. (3 ÷ 4 = 0,75).'},
  {id:'f29',subject:'matematica',front:'Área do quadrado?',back:'A = lado². Perímetro = 4 × lado.'},
  {id:'f30',subject:'matematica',front:'Como dividir frações?',back:'Multiplica pela fração invertida. (a/b) ÷ (c/d) = (a/b) × (d/c).'},
  {id:'f31',subject:'matematica',front:'O que é proporção?',back:'Igualdade entre duas razões: A/B = C/D. Propriedade: A×D = B×C.'},
  {id:'f32',subject:'matematica',front:'5% é metade de...?',back:'10%. Útil para cálculo rápido: 5% de 200 = metade de 20 = 10.'},
  {id:'f33',subject:'matematica',front:'Como resolver equação do 1º grau?',back:'Isolar x: "passa pro outro lado, troca o sinal." Ex: x + 5 = 12 → x = 7.'},
  {id:'f34',subject:'matematica',front:'Circunferência (perímetro do círculo)?',back:'C = 2 × π × r (π ≈ 3,14).'},
  {id:'f35',subject:'matematica',front:'1 km = quantos metros?',back:'1.000 metros. 1 m = 100 cm.'},
  {id:'f36',subject:'matematica',front:'Taxa percentual para decimal?',back:'Divida por 100. Ex: 5% = 0,05; 25% = 0,25.'},
  {id:'f37',subject:'matematica',front:'Aumento de 50% + desconto de 50% = volta ao original?',back:'NÃO! Ex: 100 +50% = 150. 150 -50% = 75. Perdeu 25%.'},
  {id:'f38',subject:'matematica',front:'Quanto é 25% de 200?',back:'50. (200 × 0,25 = 50, ou 1/4 de 200).'},
  {id:'f39',subject:'matematica',front:'Área do círculo?',back:'A = π × r² (π ≈ 3,14).'},
  {id:'f40',subject:'matematica',front:'O que é MMC?',back:'Mínimo Múltiplo Comum. Menor número divisível por dois ou mais. Usado em soma de frações.'},
  // INFORMÁTICA
  {id:'f41',subject:'informatica',front:'Ctrl+C, Ctrl+V, Ctrl+X fazem o quê?',back:'C = Copiar, V = Colar, X = Recortar.'},
  {id:'f42',subject:'informatica',front:'Diferença entre Delete e Shift+Delete?',back:'Delete = Lixeira. Shift+Delete = exclui permanentemente.'},
  {id:'f43',subject:'informatica',front:'O que é HTTPS?',back:'HTTP Seguro — usa criptografia SSL/TLS para proteger dados.'},
  {id:'f44',subject:'informatica',front:'Diferença entre Vírus e Worm?',back:'Vírus precisa de programa hospedeiro. Worm se replica sozinho pela rede.'},
  {id:'f45',subject:'informatica',front:'=SOMA(A1:A10) no Excel faz o quê?',back:'Soma todos os valores das células A1 até A10.'},
  {id:'f46',subject:'informatica',front:'O que faz o Firewall?',back:'Controla o tráfego de rede (o que entra e sai). É um "porteiro digital".'},
  {id:'f47',subject:'informatica',front:'Ctrl+Z faz o quê?',back:'Desfaz a última ação (undo).'},
  {id:'f48',subject:'informatica',front:'Win+E abre o quê?',back:'Explorador de Arquivos do Windows.'},
  {id:'f49',subject:'informatica',front:'CC vs CCO no e-mail?',back:'CC = cópia visível. CCO = cópia oculta (outros não veem).'},
  {id:'f50',subject:'informatica',front:'F5 no PowerPoint?',back:'Inicia a apresentação do primeiro slide. Shift+F5 = do slide atual.'},
  {id:'f51',subject:'informatica',front:'O que é $ no Excel ($A$1)?',back:'Referência absoluta: trava célula ao copiar fórmula.'},
  {id:'f52',subject:'informatica',front:'=SE(condição;V;F) no Excel?',back:'Testa condição. Se verdadeira, retorna V. Se falsa, retorna F.'},
  {id:'f53',subject:'informatica',front:'Navegação privada torna anônimo?',back:'NÃO! Apenas não salva histórico/cookies localmente.'},
  {id:'f54',subject:'informatica',front:'Alt+Tab no Windows faz o quê?',back:'Alterna entre janelas abertas.'},
  {id:'f55',subject:'informatica',front:'O que é Ransomware?',back:'Malware que sequestra dados e pede resgate (ransom) para devolvê-los.'},
  {id:'f56',subject:'informatica',front:'Ctrl+N no Word (PT-BR)?',back:'Aplica Negrito ao texto selecionado.'},
  {id:'f57',subject:'informatica',front:'O que é Phishing?',back:'Golpe que imita sites/e-mails legítimos para roubar dados pessoais.'},
  {id:'f58',subject:'informatica',front:'Alt+F4 faz o quê?',back:'Fecha o programa/janela atual.'},
  {id:'f59',subject:'informatica',front:'=MÉDIA(A1:A10) no Excel?',back:'Calcula a média aritmética dos valores de A1 até A10.'},
  {id:'f60',subject:'informatica',front:'O que é Backup?',back:'Cópia de segurança dos dados para prevenir perda de informações.'},
  // CONHECIMENTOS GERAIS
  {id:'f61',subject:'conhecimentos',front:'Princípios LIMPE - Art. 37 CF?',back:'Legalidade, Impessoalidade, Moralidade, Publicidade, Eficiência.'},
  {id:'f62',subject:'conhecimentos',front:'Saquarema fica onde?',back:'Região dos Lagos, litoral do Rio de Janeiro. "Capital Nacional do Surf".'},
  {id:'f63',subject:'conhecimentos',front:'3 Poderes do Estado?',back:'Executivo (executa leis), Legislativo (cria leis), Judiciário (julga).'},
  {id:'f64',subject:'conhecimentos',front:'Art. 5º da CF garante quais direitos?',back:'Vida, liberdade, igualdade, segurança e propriedade.'},
  {id:'f65',subject:'conhecimentos',front:'O que é desídia?',back:'Negligência, preguiça no serviço público. Causa de demissão.'},
  {id:'f66',subject:'conhecimentos',front:'Fundamentos do Art. 1º CF (SO-CI-DI-VA-PLU)?',back:'Soberania, Cidadania, Dignidade, Valores sociais, Pluralismo político.'},
  {id:'f67',subject:'conhecimentos',front:'O que é SUS?',back:'Sistema Único de Saúde. Universal e gratuito.'},
  {id:'f68',subject:'conhecimentos',front:'Câmara Municipal = qual Poder?',back:'Legislativo. Vereadores criam leis e fiscalizam o prefeito.'},
  {id:'f69',subject:'conhecimentos',front:'Servidor efetivo vs comissionado?',back:'Efetivo = concursado (estável). Comissionado = livre nomeação.'},
  {id:'f70',subject:'conhecimentos',front:'Forma de governo do Brasil?',back:'República Federativa Presidencialista.'},
  {id:'f71',subject:'conhecimentos',front:'Legalidade para servidor vs cidadão?',back:'Servidor: só faz o que a lei PERMITE. Cidadão: faz tudo que a lei NÃO PROÍBE.'},
  {id:'f72',subject:'conhecimentos',front:'O que são cláusulas pétreas?',back:'Partes da CF que NÃO podem ser abolidas: voto direto, separação de poderes, direitos individuais, federação.'},
  {id:'f73',subject:'conhecimentos',front:'O que é improbidade administrativa?',back:'Ato ilegal/imoral de servidor que prejudica a administração pública.'},
  {id:'f74',subject:'conhecimentos',front:'Quem fiscaliza o prefeito?',back:'A Câmara Municipal (Poder Legislativo do município).'},
  {id:'f75',subject:'conhecimentos',front:'O que é assédio moral no trabalho?',back:'Humilhação repetida e sistemática no ambiente de trabalho. É proibido e punível.'},
  {id:'f76',subject:'conhecimentos',front:'Praia famosa de Saquarema?',back:'Praia de Itaúna — palco de etapas do mundial de surf.'},
  {id:'f77',subject:'conhecimentos',front:'Art. 37, II CF — sobre concurso?',back:'Concurso público é obrigatório para investidura em cargo ou emprego público efetivo.'},
  {id:'f78',subject:'conhecimentos',front:'O que é o Poder Executivo municipal?',back:'Prefeitura, chefiada pelo prefeito. Executa leis e administra o município.'},
  {id:'f79',subject:'conhecimentos',front:'Publicidade como princípio da AP?',back:'Atos do governo devem ser transparentes e acessíveis ao público.'},
  {id:'f80',subject:'conhecimentos',front:'O que é o princípio da Eficiência?',back:'O servidor deve buscar os melhores resultados com os recursos disponíveis.'}
];

// ─── DADOS DOS MAPAS MENTAIS ───
const MIND_MAPS = [
  { subject:'portugues', centerLabel:'Português', nodes:[
    {id:'pm1',label:'Interpretação',x:0,y:-150,color:'#3b82f6',details:'Leia o enunciado com atenção. Encontre a ideia central no 1º e último parágrafos.',tips:['Cuidado com EXCETO/INCORRETO','Não extrapole o texto']},
    {id:'pm2',label:'Ortografia',x:200,y:-80,color:'#6366f1',details:'Proparoxítonas: TODAS acentuadas. Oxítonas: A(s), E(s), O(s), EM, ENS.',tips:['Lâmpada, pêssego, último','café, parabéns, avô']},
    {id:'pm3',label:'Classes',x:200,y:80,color:'#8b5cf6',details:'Substantivo, Adjetivo, Verbo, Advérbio, Pronome, Preposição, Conjunção.',tips:['Advérbio NUNCA varia','MEIO cansada (advérbio)']},
    {id:'pm4',label:'Concordância',x:0,y:150,color:'#a855f7',details:'Verbal: verbo concorda com sujeito. Nominal: adjetivo concorda com substantivo.',tips:['Ache o sujeito primeiro','HAVER existir = singular']},
    {id:'pm5',label:'Crase/Pontuação',x:-200,y:80,color:'#7c3aed',details:'Crase = a+a. Teste com masculino (ao). Vírgula nunca separa sujeito de verbo.',tips:['Nunca antes de masculino','Nunca antes de verbo']},
  ]},
  { subject:'matematica', centerLabel:'Matemática', nodes:[
    {id:'mm1',label:'Operações',x:0,y:-150,color:'#8b5cf6',details:'PEMDAS: Parênteses, Expoentes, Multiplicação/Divisão, Adição/Subtração.',tips:['2+3×4=14 (não 20)','Frações: MMC para somar']},
    {id:'mm2',label:'Porcentagem',x:200,y:-80,color:'#7c3aed',details:'10% = ÷10. Aumento X% = ×(1+X/100). Desconto X% = ×(1-X/100).',tips:['5% = metade de 10%','Aumento+desconto ≠ volta']},
    {id:'mm3',label:'Juros/Proporção',x:200,y:80,color:'#6d28d9',details:'J=C×i×t. Proporção: A/B=C/D → A×D=B×C.',tips:['Taxa % → divida por 100','Igualar unidades de tempo']},
    {id:'mm4',label:'Equações',x:0,y:150,color:'#5b21b6',details:'ax+b=c → isole x. "Passa pro outro lado, troca sinal."',tips:['Dobro = 2x, triplo = 3x','Problemas de idade: defina x']},
    {id:'mm5',label:'Geometria',x:-200,y:80,color:'#4c1d95',details:'Retângulo: b×h. Triângulo: b×h/2. Círculo: π×r². Quadrado: l².',tips:['Perímetro ≠ Área','Converta unidades antes']},
  ]},
  { subject:'informatica', centerLabel:'Informática', nodes:[
    {id:'mi1',label:'Windows',x:0,y:-150,color:'#06b6d4',details:'Ctrl+C/V/X/Z. Win+E (explorador). Alt+Tab (alternar). Alt+F4 (fechar).',tips:['Shift+Del = sem lixeira','Win+L = bloquear PC']},
    {id:'mi2',label:'Word',x:200,y:-80,color:'#0891b2',details:'Ctrl+N (negrito PT). Ctrl+I (itálico). Ctrl+S (sublinhado). Ctrl+B (salvar PT).',tips:['Ctrl+B = Salvar (PT-BR)','Inserir > Cabeçalho/Rodapé']},
    {id:'mi3',label:'Excel',x:200,y:80,color:'#0e7490',details:'=SOMA(), =MÉDIA(), =SE(), =CONT.SE(). $ = referência absoluta.',tips:['Separador PT = ; (ponto-vírgula)','$A$1 trava tudo']},
    {id:'mi4',label:'Internet/Segurança',x:0,y:150,color:'#155e75',details:'HTTPS=seguro. Firewall=porteiro. Worm=sozinho. Vírus=hospedeiro.',tips:['Nav privada ≠ anônimo','Phishing = golpe por e-mail']},
    {id:'mi5',label:'PowerPoint/E-mail',x:-200,y:80,color:'#164e63',details:'F5=apresentar. CC=cópia visível. CCO=cópia oculta.',tips:['Shift+F5 = slide atual','Cuidado com anexos suspeitos']},
  ]},
  { subject:'conhecimentos', centerLabel:'Conhecimentos Gerais', nodes:[
    {id:'mc1',label:'Saquarema',x:0,y:-150,color:'#f59e0b',details:'Região dos Lagos, RJ. Capital do Surf. Praia de Itaúna. ~90 mil hab.',tips:['Câmara = Legislativo','Economia: turismo + pesca']},
    {id:'mc2',label:'Admin Pública',x:200,y:-80,color:'#d97706',details:'LIMPE: Legalidade, Impessoalidade, Moralidade, Publicidade, Eficiência.',tips:['Servidor: só o que lei permite','Cidadão: tudo que lei não proíbe']},
    {id:'mc3',label:'Constituição',x:200,y:80,color:'#b45309',details:'Art. 1º: SO-CI-DI-VA-PLU. Art. 5º: vida, liberdade, igualdade. Art. 37: LIMPE.',tips:['Cláusulas pétreas: imutáveis','Concurso = cargo efetivo']},
    {id:'mc4',label:'Ética',x:0,y:150,color:'#92400e',details:'Deveres: lealdade, honestidade, pontualidade. Proibições: propina, desídia, vantagem pessoal.',tips:['Desídia = negligência','Assédio moral é punível']},
    {id:'mc5',label:'Atualidades',x:-200,y:80,color:'#78350f',details:'República Federativa Presidencialista. SUS universal. Fique atento a notícias do RJ.',tips:['Governo ≠ Estado','Forma ≠ Sistema de governo']},
  ]}
];

// ─── ITENS DE REVISÃO RÁPIDA ───
const REVIEW_ITEMS = [
  {subject:'portugues',concept:'Proparoxítonas',explanation:'TODAS acentuadas, sem exceção. Ex: lâmpada, pêssego, último.'},
  {subject:'portugues',concept:'Crase = A + A',explanation:'Troque por masculino. Se "ao" couber, tem crase. Nunca antes de masculino/verbo/pronome.'},
  {subject:'portugues',concept:'Advérbio é invariável',explanation:'Nunca muda gênero/número. "MEIO cansada" (advérbio). "MEIA porção" (adjetivo).'},
  {subject:'portugues',concept:'HAVER existir = singular',explanation:'"Houve acidentes" (não houveram). Impessoal quando significa existir.'},
  {subject:'portugues',concept:'Vírgula NÃO separa sujeito-verbo',explanation:'"Maria comprou pão" (sem vírgula entre sujeito e verbo).'},
  {subject:'matematica',concept:'PEMDAS',explanation:'Parênteses → Expoentes → Multiplicação/Divisão → Adição/Subtração.'},
  {subject:'matematica',concept:'10% = dividir por 10',explanation:'Atalho rápido. 5% = metade de 10%. 20% = dobro de 10%.'},
  {subject:'matematica',concept:'J = C × i × t',explanation:'Juros Simples. Capital × taxa (decimal) × tempo. Igualar unidades!'},
  {subject:'matematica',concept:'Área: ret=bh, tri=bh/2',explanation:'Retângulo: base×altura. Triângulo: base×altura÷2. Quadrado: lado².'},
  {subject:'matematica',concept:'Regra de 3: multiplica em cruz',explanation:'Se A→B, então C→X. A×X = B×C. Resolve para X.'},
  {subject:'informatica',concept:'Ctrl+C/V/X/Z',explanation:'Copiar/Colar/Recortar/Desfazer. Os atalhos mais cobrados.'},
  {subject:'informatica',concept:'HTTPS tem S de Seguro',explanation:'Criptografia SSL/TLS. Verifique o cadeado no navegador.'},
  {subject:'informatica',concept:'Worm ≠ Vírus',explanation:'Worm se replica sozinho. Vírus precisa de programa hospedeiro.'},
  {subject:'informatica',concept:'$A$1 = absoluta',explanation:'Cifrão trava a referência no Excel. Não muda ao copiar fórmula.'},
  {subject:'informatica',concept:'CC vs CCO',explanation:'CC = cópia visível. CCO = cópia oculta (outros não veem).'},
  {subject:'conhecimentos',concept:'LIMPE',explanation:'Legalidade, Impessoalidade, Moralidade, Publicidade, Eficiência — Art. 37 CF.'},
  {subject:'conhecimentos',concept:'SO-CI-DI-VA-PLU',explanation:'Fundamentos Art. 1º: Soberania, Cidadania, Dignidade, Valores sociais, Pluralismo.'},
  {subject:'conhecimentos',concept:'Saquarema = Surf + Lagos',explanation:'Região dos Lagos, RJ. Capital Nacional do Surf. Praia de Itaúna.'},
  {subject:'conhecimentos',concept:'Desídia = demissão',explanation:'Negligência/preguiça no serviço público é causa de demissão.'},
  {subject:'conhecimentos',concept:'Concurso = cargo efetivo',explanation:'Art. 37, II CF: concurso obrigatório para cargo efetivo. Comissionado = livre nomeação.'},
];

// ─── DADOS DE GAMIFICAÇÃO ───
const LEVEL_NAMES = ['Iniciante','Estudante','Dedicado','Aplicado','Avançado','Expert','Mestre','Doutor','Professor','Gênio'];
const LEVEL_AVATARS = ['🎓','📚','✏️','🎯','⭐','💎','👑','🏆','🔥','🚀'];
const ACHIEVEMENTS_DEF = [
  {id:'first_lesson',name:'Primeira Aula',desc:'Completou a primeira aula',icon:'📖',check:d=>d.lessonsCompleted.length>=1},
  {id:'five_lessons',name:'Estudante Dedicado',desc:'Completou 5 aulas',icon:'📚',check:d=>d.lessonsCompleted.length>=5},
  {id:'all_lessons',name:'Formatura',desc:'Completou todas as 20 aulas',icon:'🎓',check:d=>d.lessonsCompleted.length>=20},
  {id:'first_quiz',name:'Primeira Prova',desc:'Fez o primeiro quiz',icon:'📝',check:d=>d.quizHistory.length>=1},
  {id:'perfect_quiz',name:'Gabaritou!',desc:'Acertou 100% em um quiz',icon:'💯',check:d=>d.quizHistory.some(q=>q.score===q.total)},
  {id:'ten_quizzes',name:'Maratonista',desc:'Fez 10 quizzes',icon:'🏃',check:d=>d.quizHistory.length>=10},
  {id:'first_flash',name:'Primeira Carta',desc:'Revisou o primeiro flashcard',icon:'🃏',check:d=>d.flashcardsReviewed>=1},
  {id:'fifty_flash',name:'Mestre dos Cards',desc:'Revisou 50 flashcards',icon:'🎴',check:d=>d.flashcardsReviewed>=50},
  {id:'streak_3',name:'3 Dias Seguidos',desc:'Estudou 3 dias consecutivos',icon:'🔥',check:d=>d.streak>=3},
  {id:'streak_7',name:'Semana Perfeita',desc:'Estudou 7 dias consecutivos',icon:'⚡',check:d=>d.streak>=7},
  {id:'focus_session',name:'Foco Total',desc:'Completou uma sessão Pomodoro',icon:'🎯',check:d=>d.focusSessions>=1},
  {id:'five_focus',name:'Concentração Máxima',desc:'Completou 5 sessões Pomodoro',icon:'🧘',check:d=>d.focusSessions>=5},
  {id:'night_owl',name:'Coruja Noturna',desc:'Estudou após as 22h',icon:'🦉',check:d=>d.nightOwl},
  {id:'early_bird',name:'Madrugador',desc:'Estudou antes das 7h',icon:'🐦',check:d=>d.earlyBird},
  {id:'all_subjects',name:'Generalista',desc:'Estudou todas as 4 matérias',icon:'🌟',check:d=>{const s=new Set(d.lessonsCompleted.map(l=>LESSONS.find(x=>x.id===l)?.subject));return s.size>=4;}}
];

// ═══════════════════════════════════════════════════════════════════
// MÓDULO: STORE (LocalStorage)
// ═══════════════════════════════════════════════════════════════════
const STORAGE_KEY = 'saquarema_userData';
const DEFAULT_DATA = {
  xp: 0, level: 1, streak: 0, lastStudyDate: null,
  lessonsCompleted: [], quizHistory: [], flashcardStats: {},
  flashcardsReviewed: 0, errors: [], achievements: [],
  focusSessions: 0, totalStudyMinutes: 0, checklistState: {},
  nightOwl: false, earlyBird: false, activities: [],
  notes: {}, customFlashcards: [], customQuestions: [], customMindMaps: {},
  studyTimeByDay: { 'Seg': 0, 'Ter': 0, 'Qua': 0, 'Qui': 0, 'Sex': 0, 'Sáb': 0, 'Dom': 0 }
};

function loadData() {
  try { const d = JSON.parse(localStorage.getItem(STORAGE_KEY)); return d ? { ...DEFAULT_DATA, ...d } : { ...DEFAULT_DATA }; }
  catch { return { ...DEFAULT_DATA }; }
}
function saveData(data) { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); }

function addActivity(text) {
  userData.activities = userData.activities || [];
  userData.activities.unshift({ text, date: new Date().toISOString() });
  if (userData.activities.length > 20) userData.activities.pop();
  saveData(userData);
}
let userData = loadData();
loadCustomData();
loadCustomData();

// ═══════════════════════════════════════════════════════════════════
// MÓDULO: TOAST
// ═══════════════════════════════════════════════════════════════════
function showToast(msg, type = 'success') {
  const c = document.getElementById('toast-container'); if (!c) return;
  const t = document.createElement('div');
  t.className = `toast ${type}`;
  t.textContent = msg;
  c.appendChild(t);
  requestAnimationFrame(() => t.classList.add('show'));
  setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 300); }, 3000);
}

// ═══════════════════════════════════════════════════════════════════
// MÓDULO: GAMIFICAÇÃO
// ═══════════════════════════════════════════════════════════════════
function xpForLevel(lvl) { return lvl * 100; }

function addXP(amount) {
  userData.xp += amount;
  let needed = xpForLevel(userData.level);
  while (userData.xp >= needed && userData.level < 10) {
    userData.xp -= needed;
    userData.level++;
    needed = xpForLevel(userData.level);
    showToast(`🎉 Subiu para Nível ${userData.level} — ${LEVEL_NAMES[userData.level - 1]}!`, 'success');
  }
  updateStreak();
  checkTimeAchievements();
  checkAchievements();
  saveData(userData);
  updateUserUI();
}

function updateStreak() {
  const today = new Date().toDateString();
  if (userData.lastStudyDate !== today) {
    const yesterday = new Date(Date.now() - 86400000).toDateString();
    userData.streak = (userData.lastStudyDate === yesterday) ? userData.streak + 1 : 1;
    userData.lastStudyDate = today;
  }
}

function checkTimeAchievements() {
  const h = new Date().getHours();
  if (h >= 22 || h < 1) userData.nightOwl = true;
  if (h >= 4 && h < 7) userData.earlyBird = true;
}

function checkAchievements() {
  ACHIEVEMENTS_DEF.forEach(a => {
    if (!userData.achievements.includes(a.id) && a.check(userData)) {
      userData.achievements.push(a.id);
      showAchievement(a);
      addActivity(`Desbloqueou Conquista: "${a.name}"`);
    }
  });
}

function showAchievement(a) {
  const modal = document.getElementById('achievement-modal');
  document.getElementById('achievement-icon').textContent = a.icon;
  document.getElementById('achievement-title').textContent = a.name;
  document.getElementById('achievement-desc').textContent = a.desc;
  modal?.classList.add('active');
}

function updateUserUI() {
  const el = (id) => document.getElementById(id);
  const lvl = userData.level;
  el('user-avatar') && (el('user-avatar').textContent = LEVEL_AVATARS[lvl - 1]);
  el('user-level') && (el('user-level').textContent = `Nível ${lvl}`);
  el('user-title') && (el('user-title').textContent = LEVEL_NAMES[lvl - 1]);
  const needed = xpForLevel(lvl);
  const pct = Math.min((userData.xp / needed) * 100, 100);
  el('xp-fill') && (el('xp-fill').style.width = pct + '%');
  el('xp-text') && (el('xp-text').textContent = `${userData.xp} / ${needed} XP`);
  el('streak-count') && (el('streak-count').textContent = userData.streak);
}

// ═══════════════════════════════════════════════════════════════════
// MÓDULO: NAVEGAÇÃO SPA
// ═══════════════════════════════════════════════════════════════════
const PAGE_TITLES = {
  dashboard:'Painel de Guerra', trilha:'Trilha de Estudos', curso:'Curso',
  mapas:'Mapas Mentais', flashcards:'Flashcards', quiz:'Simulador',
  questoes:'Questões Comentadas', erros:'Caderno de Erros',
  estatisticas:'Estatísticas', plano:'Plano de Estudos', vespera:'Véspera de Prova',
  biblioteca:'Biblioteca PDF', studyroom:'Sala de Estudo Ativo'
};

function navigateTo(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  const target = document.getElementById('page-' + page);
  if (target) { target.classList.add('active'); }
  document.querySelectorAll(`.nav-btn[data-page="${page}"]`).forEach(b => b.classList.add('active'));
  const title = document.getElementById('page-title');
  if (title) title.textContent = PAGE_TITLES[page] || page;
  window.location.hash = page;
  // Fechar sidebar mobile
  document.getElementById('sidebar')?.classList.remove('open');
  // Renderizar página
  if (page === 'dashboard') renderDashboard();
  if (page === 'trilha') renderTrail();
  if (page === 'curso') renderCourse();
  if (page === 'mapas') renderMindMap();
  if (page === 'flashcards') renderFlashcards();
  if (page === 'quiz') renderQuiz();
  if (page === 'questoes') renderQuestions();
  if (page === 'erros') renderErrors();
  if (page === 'estatisticas') renderStats();
  if (page === 'plano') renderPlan();
  if (page === 'vespera') renderEve();
  if (page === 'studyroom') renderStudyRoom();
}

// ═══════════════════════════════════════════════════════════════════
// MÓDULO: TEMA CLARO/ESCURO
// ═══════════════════════════════════════════════════════════════════
function initTheme() {
  const saved = localStorage.getItem('theme') || 'light';
  document.documentElement.dataset.theme = saved;
}

function toggleTheme() {
  const curr = document.documentElement.dataset.theme;
  const next = curr === 'light' ? 'dark' : 'light';
  document.documentElement.dataset.theme = next;
  localStorage.setItem('theme', next);
}

// ═══════════════════════════════════════════════════════════════════
// MÓDULO: DASHBOARD
// ═══════════════════════════════════════════════════════════════════
function renderDashboard() {
  // Countdown
  const examDate = new Date('2026-08-16');
  const today = new Date();
  const diff = Math.max(0, Math.ceil((examDate - today) / 86400000));
  const cd = document.getElementById('countdown-display');
  if (cd) cd.textContent = diff;

  // Métricas
  const mg = document.getElementById('metrics-grid');
  if (mg) {
    const totalQ = userData.quizHistory.reduce((s, q) => s + q.total, 0);
    const correctQ = userData.quizHistory.reduce((s, q) => s + q.score, 0);
    const accuracy = totalQ > 0 ? Math.round((correctQ / totalQ) * 100) : 0;
    mg.innerHTML = `
      <div class="metric-card"><small>XP TOTAL</small><strong>${userData.xp + (userData.level - 1) * 100}</strong><span>Nível ${userData.level} — ${LEVEL_NAMES[userData.level-1]}</span></div>
      <div class="metric-card"><small>AULAS COMPLETAS</small><strong>${userData.lessonsCompleted.length}/20</strong><span>${Math.round(userData.lessonsCompleted.length/20*100)}% do curso</span></div>
      <div class="metric-card"><small>TAXA DE ACERTO</small><strong>${accuracy}%</strong><span>${correctQ}/${totalQ} questões</span></div>
      <div class="metric-card"><small>SEQUÊNCIA</small><strong>${userData.streak} 🔥</strong><span>dias estudando</span></div>
    `;
  }

  // Plano do dia
  const tp = document.getElementById('today-plan');
  if (tp) {
    const weakest = getWeakestSubjects();
    tp.innerHTML = weakest.map((s, i) => `
      <div class="plan-item">
        <div class="plan-number">${i + 1}</div>
        <div><h3>${s.icon} ${s.name}</h3><p>Revise os conceitos e faça 5 questões desta matéria.</p></div>
      </div>
    `).join('');
  }

  // Distribuição
  const dc = document.getElementById('distribution-chart');
  if (dc) {
    dc.innerHTML = SUBJECTS.map(s => `
      <div class="bar-row">
        <span>${s.icon} ${s.name}</span>
        <div class="bar-track"><div class="bar-fill" style="width:${s.questions/40*100}%;background:${s.color}"></div></div>
        <span>${s.questions}/40</span>
      </div>
    `).join('');
  }
}

function getWeakestSubjects() {
  return [...SUBJECTS].sort((a, b) => {
    const aQ = userData.quizHistory.filter(q => q.subject === a.id);
    const bQ = userData.quizHistory.filter(q => q.subject === b.id);
    const aAcc = aQ.length ? aQ.reduce((s,q) => s+q.score,0) / aQ.reduce((s,q) => s+q.total,0) : 0;
    const bAcc = bQ.length ? bQ.reduce((s,q) => s+q.score,0) / bQ.reduce((s,q) => s+q.total,0) : 0;
    return aAcc - bAcc;
  });
}

// ═══════════════════════════════════════════════════════════════════
// MÓDULO: TRILHA DE ESTUDOS
// ═══════════════════════════════════════════════════════════════════
function renderTrail() {
  const c = document.getElementById('trail-container'); if (!c) return;
  const firstAvailable = LESSONS.findIndex(l => !userData.lessonsCompleted.includes(l.id));
  c.innerHTML = LESSONS.map((l, i) => {
    const completed = userData.lessonsCompleted.includes(l.id);
    const isCurrent = i === firstAvailable;
    const available = i <= firstAvailable;
    const state = completed ? 'completed' : isCurrent ? 'current' : available ? 'available' : 'locked';
    const subj = SUBJECTS.find(s => s.id === l.subject);
    return `<div class="trail-node ${state}" data-lesson-id="${l.id}" onclick="trailClick('${l.id}','${state}')">
      <div class="trail-node-icon">${subj?.icon || '📖'}</div>
      <div class="trail-node-title">${l.title}</div>
      <div class="trail-node-xp">+50 XP</div>
    </div>`;
  }).join('');
}

function trailClick(lessonId, state) {
  if (state === 'locked') { showToast('🔒 Complete as aulas anteriores primeiro!', 'error'); return; }
  const lesson = LESSONS.find(l => l.id === lessonId);
  if (lesson) {
    currentSubject = lesson.subject;
    currentLesson = lesson;
    navigateTo('curso');
  }
}

// ═══════════════════════════════════════════════════════════════════
// MÓDULO: CURSO
// ═══════════════════════════════════════════════════════════════════
let currentSubject = 'portugues';
let currentLesson = null;

function renderCourse() {
  // Subject tabs
  const tabs = document.getElementById('subject-tabs');
  if (tabs) {
    tabs.innerHTML = SUBJECTS.map(s =>
      `<button class="subject-tab ${s.id === currentSubject ? 'active' : ''}" data-subject="${s.id}" onclick="selectSubject('${s.id}')">${s.icon} ${s.name}</button>`
    ).join('');
  }
  renderLessonList();
  if (currentLesson) renderLessonContent(currentLesson);
}

function selectSubject(subjectId) {
  currentSubject = subjectId;
  currentLesson = null;
  renderCourse();
}

function renderLessonList() {
  const list = document.getElementById('lesson-list'); if (!list) return;
  const lessons = LESSONS.filter(l => l.subject === currentSubject);
  list.innerHTML = lessons.map((l, i) => {
    const done = userData.lessonsCompleted.includes(l.id);
    const active = currentLesson?.id === l.id;
    return `<button class="lesson-item ${active ? 'active' : ''} ${done ? 'completed' : ''}" data-lesson-id="${l.id}" onclick="selectLesson('${l.id}')">
      <div class="lesson-index">${done ? '✓' : i + 1}</div>
      <div><strong>${l.title}</strong><br><small style="color:var(--muted)">${l.summary.substring(0, 60)}...</small></div>
    </button>`;
  }).join('');
}

function selectLesson(id) {
  currentLesson = LESSONS.find(l => l.id === id);
  renderLessonList();
  renderLessonContent(currentLesson);
}

function renderLessonContent(lesson) {
  if (!lesson) return;
  const subj = SUBJECTS.find(s => s.id === lesson.subject);
  const el = id => document.getElementById(id);
  el('course-eyebrow') && (el('course-eyebrow').textContent = subj?.name || '');
  el('course-title') && (el('course-title').textContent = lesson.title);
  const done = userData.lessonsCompleted.includes(lesson.id);
  const pill = el('lesson-status');
  if (pill) { pill.textContent = done ? '✅ Visto' : 'Não visto'; pill.className = `status-pill ${done ? 'completed' : ''}`; }

  const content = el('lesson-content'); if (!content) return;
  content.innerHTML = `
    <div class="lesson-body">
      <p class="lesson-lead">${lesson.summary}</p>
      <div class="card-grid">
        ${lesson.concepts.map(c => `<div class="concept-card"><h3>${c.title}</h3><p>${c.content}</p></div>`).join('')}
      </div>
      ${lesson.macpieces?.length ? `<div class="macete-box"><h3>🧠 Macetes de Memorização</h3><ul>${lesson.macpieces.map(m => `<li>${m}</li>`).join('')}</ul></div>` : ''}
      ${lesson.traps?.length ? `<div class="trap-box"><h3>⚠️ Pegadinhas Comuns</h3><ul>${lesson.traps.map(t => `<li>${t}</li>`).join('')}</ul></div>` : ''}
      ${lesson.fixationQuestions?.length ? `<div class="recall-box"><h3>🔑 Perguntas de Fixação</h3><ul>${lesson.fixationQuestions.map(fq => `<li><strong>${fq.q}</strong><br>${fq.a}</li>`).join('')}</ul></div>` : ''}
    </div>
  `;
}

function markLessonComplete() {
  if (!currentLesson) { showToast('Selecione uma aula primeiro', 'error'); return; }
  if (!userData.lessonsCompleted.includes(currentLesson.id)) {
    userData.lessonsCompleted.push(currentLesson.id);
    addXP(50);
    showToast(`✅ Aula "${currentLesson.title}" concluída! +50 XP`, 'success');
    addActivity(`Concluiu a aula: "${currentLesson.title}"`);
    renderCourse();
  } else {
    showToast('Aula já foi marcada como vista', 'info');
  }
}

// ═══════════════════════════════════════════════════════════════════
// MÓDULO: MAPAS MENTAIS (Canvas 2D)
// ═══════════════════════════════════════════════════════════════════
let currentMapSubject = 'portugues';
let mapOffsetX = 0, mapOffsetY = 0, isDragging = false, dragStartX, dragStartY;

function renderMindMap() {
  const tabs = document.getElementById('map-tabs');
  if (tabs) {
    tabs.innerHTML = SUBJECTS.map(s =>
      `<button class="map-tab ${s.id === currentMapSubject ? 'active' : ''}" onclick="selectMap('${s.id}')">${s.icon} ${s.name}</button>`
    ).join('');
  }
  drawMindMap();
}

function selectMap(subjectId) { currentMapSubject = subjectId; mapOffsetX = 0; mapOffsetY = 0; renderMindMap(); }

function drawMindMap() {
  const canvas = document.getElementById('mind-map-canvas'); if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const rect = canvas.parentElement.getBoundingClientRect();
  canvas.width = rect.width - 44;
  canvas.height = Math.max(500, rect.height - 60);
  const cx = canvas.width / 2 + mapOffsetX;
  const cy = canvas.height / 2 + mapOffsetY;

  const map = MIND_MAPS.find(m => m.subject === currentMapSubject);
  if (!map) return;

  const nodes = getActiveMapNodes();

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Draw connections
  nodes.forEach(node => {
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.quadraticCurveTo(cx + node.x * 0.5, cy + node.y * 0.5 - 20, cx + node.x, cy + node.y);
    ctx.strokeStyle = node.color + '60';
    ctx.lineWidth = 3;
    ctx.stroke();
  });

  // Draw center
  const isDark = document.documentElement.dataset.theme === 'dark';
  ctx.beginPath();
  ctx.roundRect(cx - 70, cy - 25, 140, 50, 12);
  ctx.fillStyle = isDark ? '#1e293b' : '#ffffff';
  ctx.fill();
  ctx.strokeStyle = SUBJECTS.find(s => s.id === currentMapSubject)?.color || '#0d9488';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = isDark ? '#e2e8f0' : '#1a1d23';
  ctx.font = 'bold 16px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(map.centerLabel, cx, cy);

  // Draw nodes
  nodes.forEach(node => {
    const nx = cx + node.x;
    const ny = cy + node.y;
    ctx.beginPath();
    ctx.roundRect(nx - 60, ny - 22, 120, 44, 10);
    ctx.fillStyle = node.color + '18';
    ctx.fill();

    // Outline node if selected and mapEditMode is active
    if (mapEditMode && selectedNodeId === node.id) {
      ctx.strokeStyle = '#f59e0b'; // Amber color
      ctx.lineWidth = 3.5;
      ctx.setLineDash([4, 4]);
    } else {
      ctx.strokeStyle = node.color;
      ctx.lineWidth = 2;
      ctx.setLineDash([]);
    }
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = isDark ? '#e2e8f0' : '#1a1d23';
    ctx.font = 'bold 13px Inter, sans-serif';
    ctx.fillText(node.label, nx, ny);
  });
}

function handleMapClick(e) {
  const canvas = document.getElementById('mind-map-canvas'); if (!canvas) return;
  const rect = canvas.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  const cx = canvas.width / 2 + mapOffsetX;
  const cy = canvas.height / 2 + mapOffsetY;
  const nodes = getActiveMapNodes();

  let clickedNode = null;
  nodes.forEach(node => {
    const nx = cx + node.x;
    const ny = cy + node.y;
    if (x >= nx - 60 && x <= nx + 60 && y >= ny - 22 && y <= ny + 22) {
      clickedNode = node;
    }
  });

  if (clickedNode) {
    if (mapEditMode) {
      selectedNodeId = clickedNode.id;
      updateMapEditorUI();
      drawMindMap();
    } else {
      document.getElementById('map-node-title').textContent = clickedNode.label;
      document.getElementById('map-node-body').innerHTML = `
        <p>${clickedNode.details}</p>
        ${clickedNode.tips?.length ? '<h4 style="margin-top:12px">💡 Dicas:</h4><ul>' + clickedNode.tips.map(t => `<li>${t}</li>`).join('') + '</ul>' : ''}
      `;
    }
  } else {
    if (mapEditMode) {
      selectedNodeId = null;
      updateMapEditorUI();
      drawMindMap();
    }
  }
}

// ═══════════════════════════════════════════════════════════════════
// MÓDULO: FLASHCARDS (SM-2)
// ═══════════════════════════════════════════════════════════════════
let flashDeck = [];
let flashIndex = -1;
let flashFlipped = false;

function renderFlashcards() {
  const select = document.getElementById('flash-topic-select'); if (!select) return;
  select.innerHTML = '<option value="all">Todas</option>' + SUBJECTS.map(s => `<option value="${s.id}">${s.icon} ${s.name}</option>`).join('');
  updateFlashStats();
}

function drawFlashcard() {
  const topic = document.getElementById('flash-topic-select')?.value || 'all';
  flashDeck = FLASHCARDS_DATA.filter(f => topic === 'all' || f.subject === topic);
  if (flashDeck.length === 0) { showToast('Nenhum flashcard encontrado', 'error'); return; }
  flashIndex = Math.floor(Math.random() * flashDeck.length);
  flashFlipped = false;
  const card = document.getElementById('flash-card');
  if (card) {
    card.classList.remove('flipped');
    card.querySelector('.flash-front .flash-label').textContent = flashDeck[flashIndex].front;
    card.querySelector('.flash-back .flash-label').textContent = flashDeck[flashIndex].back;
  }
}

function flipFlashcard() {
  flashFlipped = !flashFlipped;
  const card = document.getElementById('flash-card');
  if (card) card.classList.toggle('flipped');
}

function rateFlashcard(rating) {
  if (flashIndex < 0) return;
  userData.flashcardsReviewed = (userData.flashcardsReviewed || 0) + 1;
  addXP(5);
  const ratingStr = rating === 'easy' ? 'Acertou' : rating === 'medium' ? 'Quase' : 'Errei';
  addActivity(`Revisou Flashcard (${ratingStr}): "${flashDeck[flashIndex].front.substring(0, 25)}..."`);
  showToast(rating === 'easy' ? '✅ Ótimo! +5 XP' : rating === 'medium' ? '🤔 Quase lá! +5 XP' : '❌ Vamos revisar! +5 XP', rating === 'easy' ? 'success' : 'info');
  updateFlashStats();
  drawFlashcard();
}

function shuffleFlashcards() {
  drawFlashcard();
  showToast('🔀 Deck embaralhado!', 'info');
}

function updateFlashStats() {
  const stats = document.getElementById('flash-stats'); if (!stats) return;
  const total = FLASHCARDS_DATA.length;
  const reviewed = userData.flashcardsReviewed || 0;
  stats.innerHTML = `
    <div class="mini-meter"><span>Cards revisados: ${reviewed}</span><div class="meter-track"><div class="meter-fill" style="width:${Math.min(reviewed/total*100,100)}%"></div></div></div>
  `;
}

// ═══════════════════════════════════════════════════════════════════
// MÓDULO: QUIZ ENGINE
// ═══════════════════════════════════════════════════════════════════
let quizQuestions = [];
let quizCurrent = 0;
let quizAnswers = [];
let quizTimer = null;
let quizSeconds = 0;
let quizActive = false;

function renderQuiz() {
  const topicSel = document.getElementById('quiz-topic');
  if (topicSel && topicSel.options.length <= 1) {
    let options = '<option value="all">Treino: Todas as matérias</option>';
    options += SUBJECTS.map(s => `<option value="${s.id}">Treino: ${s.icon} ${s.name}</option>`).join('');
    options += '<option value="simulado_completo">🏆 Simulado Completo da Apostila (40q)</option>';
    options += '<option value="prova_real_2015">🎓 Prova Real CEPERJ Saquarema 2015 (40q)</option>';
    topicSel.innerHTML = options;
  }
}

function startQuiz() {
  const topic = document.getElementById('quiz-topic')?.value || 'all';
  const mode = document.getElementById('quiz-mode')?.value || 'train';
  let count = parseInt(document.getElementById('quiz-count')?.value || '10');

  let pool = [];
  if (topic === 'simulado_completo') {
    pool = QUESTIONS.filter(q => q.id.startsWith('sim_q'));
    pool.sort((a, b) => {
      const numA = parseInt(a.id.replace('sim_q', ''));
      const numB = parseInt(b.id.replace('sim_q', ''));
      return numA - numB;
    });
    count = pool.length; // Force full exam length
  } else if (topic === 'prova_real_2015') {
    pool = QUESTIONS.filter(q => q.id.startsWith('real_q'));
    pool.sort((a, b) => {
      const numA = parseInt(a.id.replace('real_q', ''));
      const numB = parseInt(b.id.replace('real_q', ''));
      return numA - numB;
    });
    count = pool.length; // Force full exam length
  } else if (topic === 'all') {
    pool = QUESTIONS.filter(q => !q.id.startsWith('sim_q') && !q.id.startsWith('real_q'));
    pool.sort(() => Math.random() - 0.5);
  } else {
    pool = QUESTIONS.filter(q => q.subject === topic && !q.id.startsWith('sim_q') && !q.id.startsWith('real_q'));
    pool.sort(() => Math.random() - 0.5);
  }

  quizQuestions = pool.slice(0, Math.min(count, pool.length));
  quizCurrent = 0;
  quizAnswers = new Array(quizQuestions.length).fill(null);
  quizActive = true;
  quizSeconds = 0;

  clearInterval(quizTimer);
  quizTimer = setInterval(() => {
    quizSeconds++;
    const m = String(Math.floor(quizSeconds / 60)).padStart(2, '0');
    const s = String(quizSeconds % 60).padStart(2, '0');
    const el = document.getElementById('quiz-timer');
    if (el) el.textContent = `${m}:${s}`;
  }, 1000);

  document.getElementById('quiz-results') && (document.getElementById('quiz-results').innerHTML = '');
  document.getElementById('quiz-feedback') && (document.getElementById('quiz-feedback').innerHTML = '');
  renderQuizQuestion();
}

function renderQuizQuestion() {
  if (quizCurrent >= quizQuestions.length) { finishQuiz(); return; }
  const q = quizQuestions[quizCurrent];
  const mode = document.getElementById('quiz-mode')?.value || 'train';

  // Progress dots
  const prog = document.getElementById('quiz-progress');
  if (prog) {
    prog.innerHTML = quizQuestions.map((_, i) => {
      const cls = i === quizCurrent ? 'is-current' : quizAnswers[i] !== null ? (quizAnswers[i] === quizQuestions[i].correct ? 'is-right' : 'is-wrong') : '';
      return `<span class="progress-dot ${cls}"></span>`;
    }).join('');
  }

  // Question
  const area = document.getElementById('quiz-question-area');
  if (area) {
    const subj = SUBJECTS.find(s => s.id === q.subject);
    area.className = '';
    area.innerHTML = `
      <div class="question-header">
        <h2>Questão ${quizCurrent + 1}/${quizQuestions.length}</h2>
        <span class="status-pill">${subj?.icon} ${subj?.name}</span>
      </div>
      <div class="question-text">${q.text}</div>
      <div class="options-list">
        ${q.options.map(o => `<button class="option-btn" data-option="${o.letter}" onclick="selectOption('${o.letter}')">
          <span class="option-letter">${o.letter}</span>
          <span>${o.text}</span>
        </button>`).join('')}
      </div>
    `;
  }
  document.getElementById('quiz-feedback') && (document.getElementById('quiz-feedback').innerHTML = '');
}

function selectOption(letter) {
  if (!quizActive) return;
  const q = quizQuestions[quizCurrent];
  const mode = document.getElementById('quiz-mode')?.value || 'train';
  quizAnswers[quizCurrent] = letter;

  const btns = document.querySelectorAll('.option-btn');
  btns.forEach(b => b.classList.remove('is-selected', 'is-correct', 'is-wrong'));

  if (mode === 'train') {
    btns.forEach(b => {
      const opt = b.dataset.option;
      if (opt === q.correct) b.classList.add('is-correct');
      else if (opt === letter) b.classList.add('is-wrong');
      b.onclick = null;
    });

    const isCorrect = letter === q.correct;
    if (isCorrect) addXP(10);
    else {
      userData.errors.push({ questionId: q.id, userAnswer: letter, date: new Date().toISOString() });
      saveData(userData);
    }

    const fb = document.getElementById('quiz-feedback');
    if (fb) {
      fb.innerHTML = `<div class="feedback-box ${isCorrect ? 'ok' : 'bad'}">
        <strong>${isCorrect ? '✅ Correto!' : '❌ Errado! Resposta: ' + q.correct}</strong><br>${q.explanation}
      </div>
      <button class="btn btn-primary" style="margin-top:12px" onclick="nextQuestion()">Próxima →</button>`;
    }
  } else {
    btns.forEach(b => {
      if (b.dataset.option === letter) b.classList.add('is-selected');
    });
    setTimeout(nextQuestion, 300);
  }
}

function nextQuestion() {
  quizCurrent++;
  if (quizCurrent >= quizQuestions.length) { finishQuiz(); return; }
  renderQuizQuestion();
}

function finishQuiz() {
  clearInterval(quizTimer);
  quizActive = false;
  let score = 0;
  quizQuestions.forEach((q, i) => { if (quizAnswers[i] === q.correct) score++; });
  const pct = Math.round((score / quizQuestions.length) * 100);

  // Salvar no histórico
  const topic = document.getElementById('quiz-topic')?.value || 'all';
  userData.quizHistory.push({ subject: topic, score, total: quizQuestions.length, date: new Date().toISOString() });
  const quizMinutes = Math.ceil(quizSeconds / 60);
  addStudyTime(quizMinutes);
  const topicName = topic === 'simulado_completo' ? 'Simulado da Apostila' : topic === 'prova_real_2015' ? 'Prova Real 2015' : SUBJECTS.find(s => s.id === topic)?.name || 'Treino Geral';
  addActivity(`Finalizou Simulado (${topicName}): acertou ${score}/${quizQuestions.length}`);

  // Salvar erros (modo prova)
  const mode = document.getElementById('quiz-mode')?.value || 'train';
  if (mode === 'exam') {
    quizQuestions.forEach((q, i) => {
      if (quizAnswers[i] !== q.correct) {
        userData.errors.push({ questionId: q.id, userAnswer: quizAnswers[i], date: new Date().toISOString() });
      } else { addXP(10); }
    });
  }
  saveData(userData);

  const results = document.getElementById('quiz-results');
  const area = document.getElementById('quiz-question-area');
  const fb = document.getElementById('quiz-feedback');
  if (area) area.innerHTML = '';
  if (fb) fb.innerHTML = '';
  if (results) {
    results.innerHTML = `
      <div class="result-box">
        <div class="result-score">${score}/${quizQuestions.length}</div>
        <p style="font-size:1.1rem;margin:10px 0"><strong>${pct}% de acerto</strong></p>
        <p>Tempo: ${Math.floor(quizSeconds/60)}min ${quizSeconds%60}s</p>
        <p style="margin-top:12px;color:var(--muted)">${pct >= 50 ? '🎉 Parabéns, você atingiria a nota mínima!' : '📚 Continue estudando, você vai conseguir!'}</p>
        ${mode === 'exam' ? '<h3 style="margin-top:20px">Gabarito:</h3>' + quizQuestions.map((q, i) => {
          const correct = quizAnswers[i] === q.correct;
          return `<div class="feedback-box ${correct ? 'ok' : 'bad'}" style="margin-top:8px">
            <strong>Q${i+1}: Sua resposta: ${quizAnswers[i] || '—'} | Correta: ${q.correct}</strong><br>${q.explanation}
          </div>`;
        }).join('') : ''}
        <button class="btn btn-primary" style="margin-top:20px" onclick="startQuiz()">🔄 Fazer outro quiz</button>
      </div>
    `;
  }
  checkAchievements();
}

// ═══════════════════════════════════════════════════════════════════
// MÓDULO: QUESTÕES COMENTADAS
// ═══════════════════════════════════════════════════════════════════
function renderQuestions() {
  const subjSel = document.getElementById('questions-subject');
  if (subjSel && subjSel.options.length <= 1) {
    subjSel.innerHTML = '<option value="all">Todas as matérias</option>' + SUBJECTS.map(s => `<option value="${s.id}">${s.icon} ${s.name}</option>`).join('');
    subjSel.onchange = renderQuestions;
    document.getElementById('questions-difficulty').onchange = renderQuestions;
  }

  const subj = subjSel?.value || 'all';
  const diff = document.getElementById('questions-difficulty')?.value || 'all';
  let filtered = QUESTIONS.filter(q => (subj === 'all' || q.subject === subj) && (diff === 'all' || q.difficulty === parseInt(diff)));

  const list = document.getElementById('questions-list'); if (!list) return;
  if (filtered.length === 0) { list.innerHTML = '<div class="empty-state">Nenhuma questão encontrada com esses filtros.</div>'; return; }

  list.innerHTML = filtered.map((q, i) => {
    const s = SUBJECTS.find(x => x.id === q.subject);
    return `<div class="question-card">
      <span class="question-difficulty">${'⭐'.repeat(q.difficulty)}</span>
      <span class="error-subject-tag">${s?.icon} ${s?.name}</span>
      <div class="question-text" style="margin:10px 0">${q.text}</div>
      <div class="options-list">${q.options.map(o => `<div class="option-btn" style="cursor:default;${o.letter === q.correct ? 'border-color:var(--success);background:rgba(16,185,129,0.06)' : ''}">
        <span class="option-letter" ${o.letter === q.correct ? 'style="background:var(--success);color:#fff"' : ''}>${o.letter}</span>
        <span>${o.text}</span>
      </div>`).join('')}</div>
      <div class="feedback-box ok" style="margin-top:10px"><strong>Resposta: ${q.correct}</strong><br>${q.explanation}</div>
    </div>`;
  }).join('');
}

// ═══════════════════════════════════════════════════════════════════
// MÓDULO: CADERNO DE ERROS
// ═══════════════════════════════════════════════════════════════════
function renderErrors() {
  const list = document.getElementById('error-list'); if (!list) return;
  if (userData.errors.length === 0) {
    list.innerHTML = '<div class="empty-state">Nenhum erro registrado. Faça um quiz para começar!</div>'; return;
  }
  const uniqueErrors = [];
  const seen = new Set();
  userData.errors.forEach(e => { if (!seen.has(e.questionId)) { seen.add(e.questionId); uniqueErrors.push(e); } });

  list.innerHTML = uniqueErrors.map(err => {
    const q = QUESTIONS.find(x => x.id === err.questionId);
    if (!q) return '';
    const s = SUBJECTS.find(x => x.id === q.subject);
    return `<div class="error-card">
      <span class="error-subject-tag">${s?.icon} ${s?.name}</span>
      <div class="question-text" style="margin:8px 0">${q.text}</div>
      <p><strong>Sua resposta: ${err.userAnswer}</strong> | <strong style="color:var(--success)">Correta: ${q.correct}</strong></p>
      <p style="margin-top:6px;color:var(--ink-secondary)">${q.explanation}</p>
    </div>`;
  }).join('');
}

function clearErrors() {
  if (confirm('Tem certeza que deseja limpar todos os erros?')) {
    userData.errors = [];
    saveData(userData);
    renderErrors();
    showToast('🗑️ Erros limpos!', 'info');
  }
}

// ═══════════════════════════════════════════════════════════════════
// MÓDULO: ESTATÍSTICAS
// ═══════════════════════════════════════════════════════════════════
function renderStats() {
  // Overview cards
  const overview = document.getElementById('stats-overview');
  if (overview) {
    const totalQ = userData.quizHistory.reduce((s, q) => s + q.total, 0);
    const correctQ = userData.quizHistory.reduce((s, q) => s + q.score, 0);
    const accuracy = totalQ > 0 ? Math.round((correctQ / totalQ) * 100) : 0;
    overview.innerHTML = `
      <div class="stat-card"><span class="stat-value">${userData.xp + (userData.level-1)*100}</span><span class="stat-label">XP Total</span></div>
      <div class="stat-card"><span class="stat-value">${accuracy}%</span><span class="stat-label">Taxa de Acerto</span></div>
      <div class="stat-card"><span class="stat-value">${totalQ}</span><span class="stat-label">Questões Resolvidas</span></div>
      <div class="stat-card"><span class="stat-value">${userData.streak}🔥</span><span class="stat-label">Dias Seguidos</span></div>
    `;
  }

  // Radar chart
  drawRadarChart();

  // Subject performance
  const perf = document.getElementById('subject-performance');
  if (perf) {
    perf.innerHTML = SUBJECTS.map(s => {
      const qs = userData.quizHistory.filter(q => q.subject === s.id);
      const total = qs.reduce((a, q) => a + q.total, 0);
      const correct = qs.reduce((a, q) => a + q.score, 0);
      const pct = total > 0 ? Math.round((correct/total)*100) : 0;
      return `<div class="bar-row">
        <span>${s.icon} ${s.name}</span>
        <div class="bar-track"><div class="bar-fill" style="width:${pct}%;background:${s.color}"></div></div>
        <span>${pct}%</span>
      </div>`;
    }).join('');
  }

  // Prediction
  const pred = document.getElementById('prediction-card');
  if (pred) {
    const totalQ = userData.quizHistory.reduce((s, q) => s + q.total, 0);
    const correctQ = userData.quizHistory.reduce((s, q) => s + q.score, 0);
    const accuracy = totalQ > 0 ? (correctQ / totalQ) : 0;
    const predicted = Math.round(accuracy * 40);
    pred.innerHTML = `
      <div style="text-align:center;padding:20px">
        <div style="font-size:3rem;font-weight:900;color:var(--accent)">${predicted}/40</div>
        <p style="margin:8px 0;font-weight:700">Nota prevista com base no seu desempenho</p>
        <p style="color:var(--muted)">${predicted >= 20 ? '✅ Acima da nota mínima!' : '📚 Continue praticando para alcançar 20+'}</p>
      </div>
    `;
  }

  // Dynamic Canvas Charts
  drawProgressLineChart();
  drawStudyHoursBarChart();
}

function drawRadarChart() {
  const canvas = document.getElementById('radar-chart'); if (!canvas) return;
  const ctx = canvas.getContext('2d');
  canvas.width = 400; canvas.height = 400;
  const cx = 200, cy = 200, r = 150;

  ctx.clearRect(0, 0, 400, 400);
  const isDark = document.documentElement.dataset.theme === 'dark';

  // Draw grid
  for (let i = 1; i <= 4; i++) {
    ctx.beginPath();
    const gr = (r / 4) * i;
    for (let j = 0; j < 4; j++) {
      const angle = (Math.PI * 2 / 4) * j - Math.PI / 2;
      const x = cx + gr * Math.cos(angle);
      const y = cy + gr * Math.sin(angle);
      j === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)';
    ctx.stroke();
  }

  // Labels
  ctx.font = 'bold 13px Inter, sans-serif';
  ctx.fillStyle = isDark ? '#e2e8f0' : '#1a1d23';
  ctx.textAlign = 'center';
  const labels = SUBJECTS.map(s => s.name);
  const angles = labels.map((_, i) => (Math.PI * 2 / 4) * i - Math.PI / 2);
  labels.forEach((l, i) => {
    const x = cx + (r + 25) * Math.cos(angles[i]);
    const y = cy + (r + 25) * Math.sin(angles[i]);
    ctx.fillText(l, x, y + 5);
  });

  // Data
  const values = SUBJECTS.map(s => {
    const qs = userData.quizHistory.filter(q => q.subject === s.id);
    const total = qs.reduce((a, q) => a + q.total, 0);
    const correct = qs.reduce((a, q) => a + q.score, 0);
    return total > 0 ? correct / total : 0;
  });

  ctx.beginPath();
  values.forEach((v, i) => {
    const x = cx + r * v * Math.cos(angles[i]);
    const y = cy + r * v * Math.sin(angles[i]);
    i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  });
  ctx.closePath();
  ctx.fillStyle = 'rgba(13, 148, 136, 0.2)';
  ctx.fill();
  ctx.strokeStyle = '#0d9488';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Points
  values.forEach((v, i) => {
    const x = cx + r * v * Math.cos(angles[i]);
    const y = cy + r * v * Math.sin(angles[i]);
    ctx.beginPath();
    ctx.arc(x, y, 5, 0, Math.PI * 2);
    ctx.fillStyle = '#0d9488';
    ctx.fill();
  });
}

// ═══════════════════════════════════════════════════════════════════
// MÓDULO: PLANO DE ESTUDOS
// ═══════════════════════════════════════════════════════════════════
function renderPlan() {
  // Timeline
  const sched = document.getElementById('official-schedule');
  if (sched) {
    sched.innerHTML = `
      <div class="timeline">
        <div class="timeline-item"><h3>📋 Publicação do Edital</h3><p>Janeiro 2026</p></div>
        <div class="timeline-item"><h3>📝 Inscrições</h3><p>Fevereiro/Março 2026</p></div>
        <div class="timeline-item"><h3>📖 Período de Estudos</h3><p>Até Agosto 2026</p></div>
        <div class="timeline-item" style="border-color:var(--accent)"><h3>🎯 Data da Prova</h3><p><strong>16 de Agosto de 2026</strong></p></div>
        <div class="timeline-item"><h3>📊 Resultado</h3><p>Setembro 2026 (previsão)</p></div>
      </div>
    `;
  }

  // Sprint
  const sprint = document.getElementById('sprint-plan');
  if (sprint) {
    const days = [
      {day:'Dia 1',task:'📝 Português: Interpretação + Ortografia',detail:'Leia 2 aulas e faça 10 questões'},
      {day:'Dia 2',task:'📐 Matemática: Operações + Porcentagem',detail:'Estude as fórmulas e pratique 10 questões'},
      {day:'Dia 3',task:'💻 Informática: Windows + Word',detail:'Memorize os atalhos e faça 10 questões'},
      {day:'Dia 4',task:'🌎 Conhecimentos Gerais: Saquarema + Admin',detail:'Leia sobre a cidade e os princípios LIMPE'},
      {day:'Dia 5',task:'📝📐 Revisão: Português + Matemática',detail:'Flashcards + Quiz misturado (20 questões)'},
      {day:'Dia 6',task:'💻🌎 Revisão: Informática + CG',detail:'Flashcards + Quiz misturado (20 questões)'},
      {day:'Dia 7',task:'🎯 Simulado Completo (40 questões)',detail:'Modo prova, tempo controlado. Revise os erros!'}
    ];
    sprint.innerHTML = '<div class="sprint-plan">' + days.map((d, i) => `
      <div class="plan-item"><div class="plan-number">${i+1}</div><div><h3>${d.day} — ${d.task}</h3><p>${d.detail}</p></div></div>
    `).join('') + '</div>';
  }

  // Checklist
  const check = document.getElementById('final-checklist');
  if (check) {
    const items = [
      'Levar RG original e cópia','Levar caneta preta transparente','Conferir local e horário da prova',
      'Chegar 1 hora antes','Levar garrafa de água','Levar lanche leve',
      'Dormir bem na véspera','Revisar os macetes principais','Fazer um simulado final',
      'Separar a roupa na noite anterior','Carregar o celular (GPS)','Verificar transporte/estacionamento'
    ];
    check.innerHTML = '<div class="checklist-grid">' + items.map((item, i) => {
      const checked = userData.checklistState?.[`check_${i}`] || false;
      return `<div class="check-item">
        <input type="checkbox" id="check_${i}" ${checked ? 'checked' : ''} onchange="toggleCheck('check_${i}')">
        <label for="check_${i}">${item}</label>
      </div>`;
    }).join('') + '</div>';
  }
}

function toggleCheck(id) {
  userData.checklistState = userData.checklistState || {};
  userData.checklistState[id] = !userData.checklistState[id];
  saveData(userData);
}

// ═══════════════════════════════════════════════════════════════════
// MÓDULO: VÉSPERA DE PROVA
// ═══════════════════════════════════════════════════════════════════
function renderEve() {
  const content = document.getElementById('vespera-content');
  if (!content) return;
  content.innerHTML = SUBJECTS.map(s => {
    const reviews = REVIEW_ITEMS.filter(r => r.subject === s.id);
    return `<div class="eve-card">
      <h3>${s.icon} ${s.name} — Top Conceitos</h3>
      <ul>${reviews.map(r => `<li><strong>${r.concept}:</strong> ${r.explanation}</li>`).join('')}</ul>
    </div>`;
  }).join('') + `
    <div class="eve-card">
      <h3>💡 Dicas de Última Hora</h3>
      <ul>
        <li>Leia TODAS as alternativas antes de marcar</li>
        <li>Palavras como "SEMPRE", "NUNCA", "TODOS" geralmente indicam alternativa errada</li>
        <li>Na dúvida, elimine as absurdas e chute entre as restantes</li>
        <li>Comece pelas questões fáceis para ganhar confiança</li>
        <li>Gerencie o tempo: ~3 minutos por questão em 40 questões</li>
        <li>Revise as questões marcadas se sobrar tempo</li>
        <li>Confira se preencheu o cartão-resposta corretamente</li>
      </ul>
    </div>
    <div class="eve-card">
      <h3>🔑 Checklist Pedagógico de Véspera</h3>
      <ul>
        <li><strong>Português:</strong> Li o comando da questão antes das alternativas? Voltei ao texto para confirmar?</li>
        <li><strong>Matemática:</strong> Montei as contas com as unidades corretas? Testei as alternativas se a equação ficou difícil?</li>
        <li><strong>Informática:</strong> Associei cada recurso/ferramenta à sua respectiva função? Revisei os atalhos de teclado campeões?</li>
        <li><strong>Conhecimentos Gerais:</strong> Revisei a história de Saquarema, os princípios do LIMPE e as atribuições do cargo?</li>
        <li><strong>Gestão de Tempo:</strong> Reservei os 30 minutos finais exclusivamente para transcrever as respostas para o gabarito oficial?</li>
      </ul>
    </div>
    <div class="eve-tip">⚡ <strong>Lembre:</strong> A prova tem 40 questões × 5 alternativas. Mínimo 20 acertos (50%). Sua meta: 32+ para margem segura!</div>
  `;
}

// ═══════════════════════════════════════════════════════════════════
// MÓDULO: MODO FOCO (POMODORO)
// ═══════════════════════════════════════════════════════════════════
let pomodoroTime = 25 * 60;
let pomodoroInterval = null;
let pomodoroRunning = false;
let pomodoroIsBreak = false;

function toggleFocus() { document.getElementById('focus-overlay')?.classList.toggle('active'); }

function togglePomodoro() {
  if (pomodoroRunning) {
    clearInterval(pomodoroInterval);
    pomodoroRunning = false;
    document.getElementById('btn-pomodoro-toggle').textContent = '▶ Continuar';
  } else {
    pomodoroRunning = true;
    document.getElementById('btn-pomodoro-toggle').textContent = '⏸ Pausar';
    pomodoroInterval = setInterval(() => {
      pomodoroTime--;
      updatePomodoroDisplay();
      if (pomodoroTime <= 0) {
        clearInterval(pomodoroInterval);
        pomodoroRunning = false;
        if (!pomodoroIsBreak) {
          userData.focusSessions++;
          addStudyTime(25);
          addXP(30);
          showToast('🎯 Sessão de foco completa! +30 XP. Hora de descansar!', 'success');
          addActivity(`Completou Sessão de Foco Pomodoro (${userData.focusSessions}ª)`);
          pomodoroIsBreak = true;
          pomodoroTime = 5 * 60;
          document.getElementById('pomodoro-label').textContent = 'Pausa';
        } else {
          showToast('⏰ Pausa acabou! Hora de focar novamente!', 'info');
          pomodoroIsBreak = false;
          pomodoroTime = 25 * 60;
          document.getElementById('pomodoro-label').textContent = 'Foco';
        }
        document.getElementById('pomodoro-sessions').textContent = userData.focusSessions;
        document.getElementById('btn-pomodoro-toggle').textContent = '▶ Iniciar';
        updatePomodoroDisplay();
        checkAchievements();
      }
    }, 1000);
  }
}

function resetPomodoro() {
  clearInterval(pomodoroInterval);
  pomodoroRunning = false;
  pomodoroIsBreak = false;
  pomodoroTime = 25 * 60;
  document.getElementById('pomodoro-label').textContent = 'Foco';
  document.getElementById('btn-pomodoro-toggle').textContent = '▶ Iniciar';
  updatePomodoroDisplay();
}

function updatePomodoroDisplay() {
  const m = String(Math.floor(pomodoroTime / 60)).padStart(2, '0');
  const s = String(pomodoroTime % 60).padStart(2, '0');
  document.getElementById('pomodoro-display').textContent = `${m}:${s}`;
}

// ═══════════════════════════════════════════════════════════════════
// MÓDULO: REVISÃO RÁPIDA
// ═══════════════════════════════════════════════════════════════════
let reviewIndex = 0;

function toggleReview() { document.getElementById('review-overlay')?.classList.toggle('active'); renderReviewCard(); }

function renderReviewCard() {
  if (REVIEW_ITEMS.length === 0) return;
  reviewIndex = Math.max(0, Math.min(reviewIndex, REVIEW_ITEMS.length - 1));
  const item = REVIEW_ITEMS[reviewIndex];
  const subj = SUBJECTS.find(s => s.id === item.subject);
  const display = document.getElementById('review-card-display');
  if (display) {
    display.innerHTML = `<div>
      <span class="status-pill">${subj?.icon} ${subj?.name}</span>
      <h3 style="margin-top:12px">${item.concept}</h3>
      <p style="margin-top:10px;color:var(--ink-secondary)">${item.explanation}</p>
    </div>`;
  }
  document.getElementById('review-counter').textContent = `${reviewIndex + 1} / ${REVIEW_ITEMS.length}`;
}

function reviewPrev() { if (reviewIndex > 0) { reviewIndex--; renderReviewCard(); } }
function reviewNext() { if (reviewIndex < REVIEW_ITEMS.length - 1) { reviewIndex++; renderReviewCard(); } }

// ═══════════════════════════════════════════════════════════════════
// MÓDULO: BUSCA GLOBAL
// ═══════════════════════════════════════════════════════════════════
function handleSearch(query) {
  const results = document.getElementById('search-results'); if (!results) return;
  if (query.length < 2) { results.classList.remove('active'); return; }
  const q = query.toLowerCase();
  const matches = [];

  LESSONS.forEach(l => {
    if (l.title.toLowerCase().includes(q) || l.summary.toLowerCase().includes(q)) {
      matches.push({ type: 'Aula', text: l.title, page: 'curso', id: l.id });
    }
  });
  QUESTIONS.forEach(qn => {
    if (qn.text.toLowerCase().includes(q)) {
      matches.push({ type: 'Questão', text: qn.text.substring(0, 60) + '...', page: 'questoes', id: qn.id });
    }
  });
  FLASHCARDS_DATA.forEach(f => {
    if (f.front.toLowerCase().includes(q) || f.back.toLowerCase().includes(q)) {
      matches.push({ type: 'Flashcard', text: f.front, page: 'flashcards', id: f.id });
    }
  });

  if (matches.length === 0) { results.innerHTML = '<div style="padding:12px;color:var(--muted)">Nenhum resultado</div>'; results.classList.add('active'); return; }

  results.innerHTML = matches.slice(0, 8).map(m =>
    `<button class="search-result-item" onclick="searchClick('${m.page}','${m.id}')">${m.text}<small>${m.type}</small></button>`
  ).join('');
  results.classList.add('active');
}

function searchClick(page, id) {
  document.getElementById('search-results')?.classList.remove('active');
  document.getElementById('global-search').value = '';
  if (page === 'curso') {
    const lesson = LESSONS.find(l => l.id === id);
    if (lesson) { currentSubject = lesson.subject; currentLesson = lesson; }
  }
  navigateTo(page);
}

// ═══════════════════════════════════════════════════════════════════
// INICIALIZAÇÃO
// ═══════════════════════════════════════════════════════════════════

// ===================================================================
// MÓDULO: SALA DE ESTUDO SPLIT-SCREEN & CRIADOR DE CONTEÚDO
// ===================================================================
let currentPdfName = '';
let selectedNodeId = null;
let mapEditMode = false;
let draggedNode = null;
let isDraggingNode = false;
let isPanning = false;
let dragNodeOffsetX = 0;
let dragNodeOffsetY = 0;

function loadCustomData() {
  if (userData.customFlashcards && Array.isArray(userData.customFlashcards)) {
    userData.customFlashcards.forEach(c => {
      if (!FLASHCARDS_DATA.some(x => x.id === c.id)) {
        FLASHCARDS_DATA.push(c);
      }
    });
  }
  if (userData.customQuestions && Array.isArray(userData.customQuestions)) {
    userData.customQuestions.forEach(q => {
      if (!QUESTIONS.some(x => x.id === q.id)) {
        QUESTIONS.push(q);
      }
    });
  }
  if (!userData.studyTimeByDay) {
    userData.studyTimeByDay = { 'Seg': 0, 'Ter': 0, 'Qua': 0, 'Qui': 0, 'Sex': 0, 'Sáb': 0, 'Dom': 0 };
  }
  userData.customMindMaps = userData.customMindMaps || {};
  userData.notes = userData.notes || {};
}

function addStudyTime(minutes) {
  if (!userData.studyTimeByDay) {
    userData.studyTimeByDay = { 'Seg': 0, 'Ter': 0, 'Qua': 0, 'Qui': 0, 'Sex': 0, 'Sáb': 0, 'Dom': 0 };
  }
  const days = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
  const today = days[new Date().getDay()];
  userData.studyTimeByDay[today] = (userData.studyTimeByDay[today] || 0) + minutes;
  saveData(userData);
}

function openPdfStudyRoom(pdfName) {
  currentPdfName = pdfName;
  navigateTo('studyroom');
}

function renderStudyRoom() {
  const iframe = document.getElementById('studyroom-iframe');
  if (iframe && currentPdfName) {
    if (!iframe.src.endsWith(currentPdfName)) {
      iframe.src = currentPdfName;
    }
  }

  const titleEl = document.getElementById('studyroom-pdf-title');
  if (titleEl && currentPdfName) {
    const pdfFriendlyNames = {
      'apostila_dinamica_saquarema_v2.pdf': 'Apostila Dinâmica v2',
      'assistente_administrativo.pdf': 'Prova Oficial CEPERJ 2015',
      'edital.pdf': 'Edital 01/2026',
      'gabarito_final_tarde.pdf': 'Gabarito Oficial CEPERJ'
    };
    titleEl.textContent = 'Estudo Ativo: ' + (pdfFriendlyNames[currentPdfName] || currentPdfName);
  }

  const notesTextarea = document.getElementById('studyroom-notes');
  if (notesTextarea) {
    userData.notes = userData.notes || {};
    notesTextarea.value = userData.notes[currentPdfName] || '';
    updateCharCount();
  }

  const flashSubj = document.getElementById('wtab-flash-subject');
  if (flashSubj) {
    flashSubj.innerHTML = SUBJECTS.map(s => `<option value="${s.id}">${s.icon} ${s.name}</option>`).join('');
  }
  const questSubj = document.getElementById('wtab-quest-subject');
  if (questSubj) {
    questSubj.innerHTML = SUBJECTS.map(s => `<option value="${s.id}">${s.icon} ${s.name}</option>`).join('');
  }
}

function updateCharCount() {
  const notesTextarea = document.getElementById('studyroom-notes');
  const countEl = document.getElementById('studyroom-char-count');
  if (notesTextarea && countEl) {
    countEl.textContent = `${notesTextarea.value.length} caracteres`;
  }
}

function saveStudyRoomNotes() {
  const notesTextarea = document.getElementById('studyroom-notes');
  if (notesTextarea && currentPdfName) {
    userData.notes = userData.notes || {};
    userData.notes[currentPdfName] = notesTextarea.value;
    saveData(userData);
  }
}

function copyNotes() {
  const notesTextarea = document.getElementById('studyroom-notes');
  if (notesTextarea) {
    notesTextarea.select();
    navigator.clipboard.writeText(notesTextarea.value).then(() => {
      showToast('Anotações copiadas!', 'success');
    }).catch(() => {
      showToast('Erro ao copiar.', 'error');
    });
  }
}

function downloadNotes() {
  const notesTextarea = document.getElementById('studyroom-notes');
  if (notesTextarea && notesTextarea.value.trim() !== '') {
    const text = notesTextarea.value;
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `anotacoes_${currentPdfName.replace('.pdf', '')}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast('Download concluído!', 'success');
  } else {
    showToast('Anotações vazias.', 'info');
  }
}

function setWorkspaceTab(tab) {
  document.querySelectorAll('.wtab-pane').forEach(el => el.style.display = 'none');
  document.querySelectorAll('.workspace-tab').forEach(btn => {
    btn.classList.remove('active');
    btn.style.color = 'var(--muted)';
  });

  const pane = document.getElementById('wtab-content-' + tab);
  if (pane) {
    pane.style.display = 'flex';
    if (tab !== 'notes') {
      pane.style.flexDirection = 'column';
    }
  }

  const btn = document.querySelector(`.workspace-tab[data-wtab="${tab}"]`);
  if (btn) {
    btn.classList.add('active');
    btn.style.color = 'var(--accent)';
  }
}

function createCustomFlashcard() {
  const subject = document.getElementById('wtab-flash-subject')?.value;
  const front = document.getElementById('wtab-flash-front')?.value?.trim();
  const back = document.getElementById('wtab-flash-back')?.value?.trim();

  if (!front || !back) {
    showToast('Preencha a Frente e o Verso.', 'error');
    return;
  }

  const newCard = {
    id: 'cflash_' + Date.now(),
    subject: subject,
    front: front,
    back: back
  };

  userData.customFlashcards = userData.customFlashcards || [];
  userData.customFlashcards.push(newCard);
  FLASHCARDS_DATA.push(newCard);

  saveData(userData);
  showToast('Flashcard criado!', 'success');
  addActivity(`Criou Flashcard: "${front.substring(0, 20)}..."`);
  addXP(15);

  document.getElementById('wtab-flash-front').value = '';
  document.getElementById('wtab-flash-back').value = '';
  updateFlashStats();
}

function createCustomQuestion() {
  const subject = document.getElementById('wtab-quest-subject')?.value;
  const text = document.getElementById('wtab-quest-text')?.value?.trim();
  const optA = document.getElementById('wtab-quest-a')?.value?.trim();
  const optB = document.getElementById('wtab-quest-b')?.value?.trim();
  const optC = document.getElementById('wtab-quest-c')?.value?.trim();
  const optD = document.getElementById('wtab-quest-d')?.value?.trim();
  const optE = document.getElementById('wtab-quest-e')?.value?.trim();
  const correct = document.getElementById('wtab-quest-correct')?.value;
  const explanation = document.getElementById('wtab-quest-explanation')?.value?.trim() || 'Questão criada pelo usuário.';

  if (!text || !optA || !optB || !optC || !optD || !optE) {
    showToast('Preencha todos os campos.', 'error');
    return;
  }

  const newQuestion = {
    id: 'cquest_' + Date.now(),
    subject: subject,
    difficulty: 2,
    text: text,
    options: [
      { letter: 'A', text: optA },
      { letter: 'B', text: optB },
      { letter: 'C', text: optC },
      { letter: 'D', text: optD },
      { letter: 'E', text: optE }
    ],
    correct: correct,
    explanation: explanation
  };

  userData.customQuestions = userData.customQuestions || [];
  userData.customQuestions.push(newQuestion);
  QUESTIONS.push(newQuestion);

  saveData(userData);
  showToast('Questão cadastrada!', 'success');
  addActivity(`Cadastrou Questão: "${text.substring(0, 20)}..."`);
  addXP(20);

  document.getElementById('wtab-quest-text').value = '';
  document.getElementById('wtab-quest-a').value = '';
  document.getElementById('wtab-quest-b').value = '';
  document.getElementById('wtab-quest-c').value = '';
  document.getElementById('wtab-quest-d').value = '';
  document.getElementById('wtab-quest-e').value = '';
  document.getElementById('wtab-quest-explanation').value = '';

  if (window.location.hash.replace('#', '') === 'questoes') {
    renderQuestions();
  }
}

// ===================================================================
// MÓDULO: EDITOR DE MAPAS MENTAIS (Canvas 2D)
// ===================================================================
function getActiveMapNodes() {
  const map = MIND_MAPS.find(m => m.subject === currentMapSubject);
  if (!map) return [];
  if (userData.customMindMaps && userData.customMindMaps[currentMapSubject]) {
    return userData.customMindMaps[currentMapSubject];
  }
  return map.nodes;
}

function updateMapEditorUI() {
  const panel = document.getElementById('map-info-panel');
  if (!panel) return;
  if (!mapEditMode) {
    panel.innerHTML = `
      <p class="eyebrow">CLIQUE NOS BLOCOS</p>
      <h3 id="map-node-title">Como usar</h3>
      <div id="map-node-body">Toque em qualquer bloco do mapa para ver macetes, pegadinhas e dicas de revisão ativa.</div>
    `;
    return;
  }

  if (selectedNodeId) {
    const nodes = getActiveMapNodes();
    const node = nodes.find(n => n.id === selectedNodeId);
    if (!node) {
      selectedNodeId = null;
      updateMapEditorUI();
      return;
    }

    panel.innerHTML = `
      <p class="eyebrow">EDITANDO NÓ 🛠️</p>
      <div style="display:flex; flex-direction:column; gap: 8px;">
        <label>Texto do Nó
          <input type="text" id="edit-node-label" value="${node.label || ''}" style="width:100%">
        </label>
        <label>Cor do Nó
          <input type="color" id="edit-node-color" value="${node.color || '#0d9488'}" style="width:100%; height:32px; padding:0; border:none; cursor:pointer;">
        </label>
        <label>Detalhes
          <textarea id="edit-node-details" style="width:100%; min-height:60px; resize:vertical;">${node.details || ''}</textarea>
        </label>
        <label>Dicas (virgulas)
          <input type="text" id="edit-node-tips" value="${(node.tips || []).join(', ')}" style="width:100%">
        </label>
        <div style="display:flex; gap: 6px; margin-top:6px;">
          <button class="btn btn-primary" onclick="saveNodeEdit()" style="flex:1; min-height:32px; font-size:0.8rem; padding:0 8px;">Salvar</button>
          <button class="btn btn-danger" onclick="deleteNode()" style="flex:1; min-height:32px; font-size:0.8rem; padding:0 8px;">Excluir</button>
        </div>
      </div>
    `;
  } else {
    panel.innerHTML = `
      <p class="eyebrow">MODO EDITOR 🛠️</p>
      <h3>Instruções</h3>
      <div style="font-size:0.82rem; color:var(--ink-secondary); line-height:1.45;">
        <p>1. <strong>Duplo clique</strong> no canvas para criar nó.</p>
        <p>2. <strong>Clique</strong> em um nó para selecionar e editar.</p>
        <p>3. <strong>Arraste</strong> nós para reposicionar.</p>
      </div>
    `;
  }
}

function saveNodeEdit() {
  if (!selectedNodeId) return;
  if (!userData.customMindMaps) userData.customMindMaps = {};
  if (!userData.customMindMaps[currentMapSubject]) {
    userData.customMindMaps[currentMapSubject] = JSON.parse(JSON.stringify(MIND_MAPS.find(m => m.subject === currentMapSubject).nodes));
  }

  const nodes = userData.customMindMaps[currentMapSubject];
  const idx = nodes.findIndex(n => n.id === selectedNodeId);
  if (idx !== -1) {
    const label = document.getElementById('edit-node-label')?.value || 'Nó';
    const color = document.getElementById('edit-node-color')?.value || '#0d9488';
    const details = document.getElementById('edit-node-details')?.value || '';
    const tipsInput = document.getElementById('edit-node-tips')?.value || '';
    const tips = tipsInput ? tipsInput.split(',').map(t => t.trim()).filter(Boolean) : [];

    nodes[idx].label = label;
    nodes[idx].color = color;
    nodes[idx].details = details;
    nodes[idx].tips = tips;

    saveData(userData);
    showToast('Nó salvo!', 'success');
    drawMindMap();
  }
}

function deleteNode() {
  if (!selectedNodeId) return;
  if (!userData.customMindMaps) userData.customMindMaps = {};
  if (!userData.customMindMaps[currentMapSubject]) {
    userData.customMindMaps[currentMapSubject] = JSON.parse(JSON.stringify(MIND_MAPS.find(m => m.subject === currentMapSubject).nodes));
  }

  userData.customMindMaps[currentMapSubject] = userData.customMindMaps[currentMapSubject].filter(n => n.id !== selectedNodeId);
  selectedNodeId = null;
  saveData(userData);
  showToast('Nó excluído!', 'info');
  updateMapEditorUI();
  drawMindMap();
}

// ===================================================================
// MÓDULO: GRÁFICOS DINÂMICOS (HTML5 CANVAS)
// ===================================================================
function drawProgressLineChart() {
  const canvas = document.getElementById('progress-chart-canvas'); if (!canvas) return;
  const ctx = canvas.getContext('2d');
  canvas.width = canvas.parentElement.clientWidth - 40;
  canvas.height = 220;
  
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const isDark = document.documentElement.dataset.theme === 'dark';

  const history = userData.quizHistory || [];
  if (history.length === 0) {
    ctx.fillStyle = isDark ? '#64748b' : '#94a3b8';
    ctx.font = '14px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Faça simulados para ver sua evolução', canvas.width / 2, canvas.height / 2);
    return;
  }

  const lastQuizzes = history.slice(-8);
  const padding = 35;
  const graphWidth = canvas.width - padding * 2;
  const graphHeight = canvas.height - padding * 2;

  const points = lastQuizzes.map((q, idx) => {
    const accuracy = q.total > 0 ? q.score / q.total : 0;
    const x = padding + (idx / Math.max(1, lastQuizzes.length - 1)) * graphWidth;
    const y = padding + graphHeight - accuracy * graphHeight;
    return { x, y, pct: Math.round(accuracy * 100) };
  });

  // Grid lines
  ctx.strokeStyle = isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.05)';
  ctx.lineWidth = 1;
  for (let val = 0; val <= 100; val += 25) {
    const y = padding + graphHeight - (val / 100) * graphHeight;
    ctx.beginPath();
    ctx.moveTo(padding, y);
    ctx.lineTo(padding + graphWidth, y);
    ctx.stroke();

    ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
    ctx.font = '10px Inter, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(`${val}%`, padding - 8, y + 3);
  }

  if (points.length > 0) {
    // Fill area under curve
    ctx.beginPath();
    ctx.moveTo(points[0].x, padding + graphHeight);
    points.forEach((p, idx) => {
      if (idx === 0) {
        ctx.lineTo(p.x, p.y);
      } else {
        const prev = points[idx - 1];
        const cpX1 = prev.x + (p.x - prev.x) / 2;
        const cpY1 = prev.y;
        const cpX2 = prev.x + (p.x - prev.x) / 2;
        const cpY2 = p.y;
        ctx.bezierCurveTo(cpX1, cpY1, cpX2, cpY2, p.x, p.y);
      }
    });
    ctx.lineTo(points[points.length - 1].x, padding + graphHeight);
    ctx.closePath();
    
    const grad = ctx.createLinearGradient(0, padding, 0, padding + graphHeight);
    grad.addColorStop(0, 'rgba(13, 148, 136, 0.25)');
    grad.addColorStop(1, 'rgba(13, 148, 136, 0.00)');
    ctx.fillStyle = grad;
    ctx.fill();

    // Line stroke
    ctx.beginPath();
    points.forEach((p, idx) => {
      if (idx === 0) {
        ctx.moveTo(p.x, p.y);
      } else {
        const prev = points[idx - 1];
        const cpX1 = prev.x + (p.x - prev.x) / 2;
        const cpY1 = prev.y;
        const cpX2 = prev.x + (p.x - prev.x) / 2;
        const cpY2 = p.y;
        ctx.bezierCurveTo(cpX1, cpY1, cpX2, cpY2, p.x, p.y);
      }
    });
    ctx.strokeStyle = '#0d9488';
    ctx.lineWidth = 3;
    ctx.stroke();

    // Markers and labels
    points.forEach((p, idx) => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      ctx.strokeStyle = '#0d9488';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = isDark ? '#f1f5f9' : '#0f172a';
      ctx.font = 'bold 9px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`${p.pct}%`, p.x, p.y - 10);
      
      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.font = '9px Inter, sans-serif';
      ctx.fillText(`Sim ${idx + 1}`, p.x, padding + graphHeight + 15);
    });
  }
}

function drawStudyHoursBarChart() {
  const canvas = document.getElementById('study-hours-chart'); if (!canvas) return;
  const ctx = canvas.getContext('2d');
  canvas.width = canvas.parentElement.clientWidth - 40;
  canvas.height = 220;

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const isDark = document.documentElement.dataset.theme === 'dark';

  const days = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];
  userData.studyTimeByDay = userData.studyTimeByDay || { 'Seg': 0, 'Ter': 0, 'Qua': 0, 'Qui': 0, 'Sex': 0, 'Sáb': 0, 'Dom': 0 };

  const values = days.map(d => (userData.studyTimeByDay[d] || 0) / 60);
  const maxHours = Math.max(1, ...values, 4);
  const roundedMax = Math.ceil(maxHours);

  const padding = 35;
  const graphWidth = canvas.width - padding * 2;
  const graphHeight = canvas.height - padding * 2;

  // Grid
  ctx.strokeStyle = isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.05)';
  ctx.lineWidth = 1;
  for (let val = 0; val <= roundedMax; val += Math.max(1, Math.round(roundedMax / 4))) {
    const y = padding + graphHeight - (val / roundedMax) * graphHeight;
    ctx.beginPath();
    ctx.moveTo(padding, y);
    ctx.lineTo(padding + graphWidth, y);
    ctx.stroke();

    ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
    ctx.font = '10px Inter, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(`${val}h`, padding - 8, y + 3);
  }

  const barWidth = (graphWidth / days.length) * 0.55;
  const barSpacing = (graphWidth / days.length);

  days.forEach((day, idx) => {
    const value = values[idx];
    const x = padding + idx * barSpacing + (barSpacing - barWidth) / 2;
    const y = padding + graphHeight - (value / roundedMax) * graphHeight;
    const barH = (value / roundedMax) * graphHeight;

    ctx.fillStyle = isDark ? 'rgba(255, 255, 255, 0.02)' : 'rgba(0, 0, 0, 0.02)';
    ctx.beginPath();
    ctx.roundRect(x, padding, barWidth, graphHeight, 4);
    ctx.fill();

    if (barH > 0) {
      const grad = ctx.createLinearGradient(0, y, 0, padding + graphHeight);
      grad.addColorStop(0, '#0d9488');
      grad.addColorStop(1, '#0f766e');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.roundRect(x, y, barWidth, barH, 4);
      ctx.fill();

      ctx.fillStyle = isDark ? '#f1f5f9' : '#0f172a';
      ctx.font = 'bold 9px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`${value.toFixed(1)}h`, x + barWidth / 2, y - 6);
    }

    ctx.fillStyle = isDark ? '#e2e8f0' : '#1a1d23';
    ctx.font = 'bold 11px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(day, x + barWidth / 2, padding + graphHeight + 18);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  updateUserUI();

  // Navegação
  document.querySelectorAll('[data-page]').forEach(btn => {
    btn.addEventListener('click', () => navigateTo(btn.dataset.page));
  });

  // Mobile
  document.getElementById('mobile-menu-toggle')?.addEventListener('click', () => document.getElementById('sidebar')?.classList.add('open'));
  document.getElementById('mobile-menu-close')?.addEventListener('click', () => document.getElementById('sidebar')?.classList.remove('open'));

  // Tema
  document.getElementById('theme-toggle')?.addEventListener('click', toggleTheme);

  // Curso
  document.getElementById('btn-mark-complete')?.addEventListener('click', markLessonComplete);

  // Mapa
  document.getElementById('mind-map-canvas')?.addEventListener('click', handleMapClick);
  document.getElementById('btn-fit-map')?.addEventListener('click', () => { mapOffsetX = 0; mapOffsetY = 0; drawMindMap(); });
  // Interações de arrastar, selecionar e duplo clique no Mapa Mental
  const canvas = document.getElementById('mind-map-canvas');
  if (canvas) {
    canvas.addEventListener('mousedown', e => {
      const rect = canvas.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;
      const cx = canvas.width / 2 + mapOffsetX;
      const cy = canvas.height / 2 + mapOffsetY;
      const nodes = getActiveMapNodes();
      
      let clickedNode = null;
      nodes.forEach(node => {
        const nx = cx + node.x;
        const ny = cy + node.y;
        if (mouseX >= nx - 60 && mouseX <= nx + 60 && mouseY >= ny - 22 && mouseY <= ny + 22) {
          clickedNode = node;
        }
      });

      if (mapEditMode && clickedNode) {
        isDraggingNode = true;
        draggedNode = clickedNode;
        selectedNodeId = clickedNode.id;
        dragNodeOffsetX = mouseX - (cx + clickedNode.x);
        dragNodeOffsetY = mouseY - (cy + clickedNode.y);
        updateMapEditorUI();
        drawMindMap();
      } else {
        isPanning = true;
        dragStartX = e.clientX - mapOffsetX;
        dragStartY = e.clientY - mapOffsetY;
      }
    });

    canvas.addEventListener('mousemove', e => {
      const rect = canvas.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;
      const cx = canvas.width / 2 + mapOffsetX;
      const cy = canvas.height / 2 + mapOffsetY;

      if (isDraggingNode && draggedNode) {
        draggedNode.x = Math.round(mouseX - cx - dragNodeOffsetX);
        draggedNode.y = Math.round(mouseY - cy - dragNodeOffsetY);
        drawMindMap();
      } else if (isPanning) {
        mapOffsetX = e.clientX - dragStartX;
        mapOffsetY = e.clientY - dragStartY;
        drawMindMap();
      }
    });

    canvas.addEventListener('mouseup', () => {
      if (isDraggingNode && draggedNode) {
        if (!userData.customMindMaps) userData.customMindMaps = {};
        if (!userData.customMindMaps[currentMapSubject]) {
          userData.customMindMaps[currentMapSubject] = JSON.parse(JSON.stringify(MIND_MAPS.find(m => m.subject === currentMapSubject).nodes));
        }
        const nodes = userData.customMindMaps[currentMapSubject];
        const idx = nodes.findIndex(n => n.id === draggedNode.id);
        if (idx !== -1) {
          nodes[idx].x = draggedNode.x;
          nodes[idx].y = draggedNode.y;
        }
        saveData(userData);
      }
      isDraggingNode = false;
      draggedNode = null;
      isPanning = false;
    });

    canvas.addEventListener('mouseleave', () => {
      isDraggingNode = false;
      draggedNode = null;
      isPanning = false;
    });

    canvas.addEventListener('dblclick', e => {
      if (!mapEditMode) return;
      const rect = canvas.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;
      const cx = canvas.width / 2 + mapOffsetX;
      const cy = canvas.height / 2 + mapOffsetY;
      const nodeX = mouseX - cx;
      const nodeY = mouseY - cy;

      if (!userData.customMindMaps) userData.customMindMaps = {};
      if (!userData.customMindMaps[currentMapSubject]) {
        userData.customMindMaps[currentMapSubject] = JSON.parse(JSON.stringify(MIND_MAPS.find(m => m.subject === currentMapSubject).nodes));
      }

      const newNode = {
        id: 'node_' + Date.now(),
        label: 'Novo Nó',
        x: Math.round(nodeX),
        y: Math.round(nodeY),
        color: '#0d9488',
        details: 'Clique para editar este nó.',
        tips: []
      };

      userData.customMindMaps[currentMapSubject].push(newNode);
      selectedNodeId = newNode.id;
      saveData(userData);
      updateMapEditorUI();
      drawMindMap();
    });
  }

  // Flashcards
  document.getElementById('btn-draw-card')?.addEventListener('click', drawFlashcard);
  document.getElementById('btn-shuffle')?.addEventListener('click', shuffleFlashcards);
  document.getElementById('flash-card')?.addEventListener('click', flipFlashcard);
  document.querySelectorAll('.rate-btn').forEach(btn => {
    btn.addEventListener('click', () => rateFlashcard(btn.dataset.rating));
  });

  // Quiz
  document.getElementById('btn-start-quiz')?.addEventListener('click', startQuiz);
  document.getElementById('btn-finish-quiz')?.addEventListener('click', finishQuiz);

  // Erros
  document.getElementById('btn-clear-errors')?.addEventListener('click', clearErrors);

  // Foco
  document.getElementById('btn-focus-mode')?.addEventListener('click', toggleFocus);
  document.getElementById('btn-focus-close')?.addEventListener('click', toggleFocus);
  document.getElementById('btn-pomodoro-toggle')?.addEventListener('click', togglePomodoro);
  document.getElementById('btn-pomodoro-reset')?.addEventListener('click', resetPomodoro);

  // Revisão Rápida
  document.getElementById('btn-quick-review')?.addEventListener('click', toggleReview);
  document.getElementById('btn-review-close')?.addEventListener('click', toggleReview);
  document.getElementById('btn-review-prev')?.addEventListener('click', reviewPrev);
  document.getElementById('btn-review-next')?.addEventListener('click', reviewNext);

  // Achievement modal
  document.getElementById('btn-achievement-close')?.addEventListener('click', () => document.getElementById('achievement-modal')?.classList.remove('active'));

  // Busca
  document.getElementById('global-search')?.addEventListener('input', e => handleSearch(e.target.value));
  document.addEventListener('click', e => {
    if (!e.target.closest('.search-box')) document.getElementById('search-results')?.classList.remove('active');
  });

  // Véspera
  document.getElementById('btn-start-eve')?.addEventListener('click', renderEve);

  // Iniciar na página correta

  // Map Edit toggle
  document.getElementById('map-edit-toggle')?.addEventListener('change', e => {
    mapEditMode = e.target.checked;
    if (!mapEditMode) {
      selectedNodeId = null;
    }
    updateMapEditorUI();
    drawMindMap();
  });

  // Study Room auto-save & text count
  document.getElementById('studyroom-notes')?.addEventListener('input', () => {
    updateCharCount();
    saveStudyRoomNotes();
  });

  // PWA Service Worker Registration
  if (window.location.protocol !== 'file:') {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('sw.js')
        .then(reg => console.log('Service Worker registrado:', reg.scope))
        .catch(err => console.error('Erro ao registrar Service Worker:', err));
    });

    let deferredPrompt;
    window.addEventListener('beforeinstallprompt', e => {
      e.preventDefault();
      deferredPrompt = e;
      const installBtn = document.getElementById('pwa-install-btn');
      if (installBtn) {
        installBtn.style.display = 'inline-flex';
        installBtn.addEventListener('click', () => {
          installBtn.style.display = 'none';
          deferredPrompt.prompt();
          deferredPrompt.userChoice.then(choice => {
            if (choice.outcome === 'accepted') {
              console.log('PWA instalado');
            }
            deferredPrompt = null;
          });
        });
      }
    });
  }


  const hash = window.location.hash.replace('#', '') || 'dashboard';
  navigateTo(hash);

  // Hash change
  window.addEventListener('hashchange', () => {
    const h = window.location.hash.replace('#', '') || 'dashboard';
    navigateTo(h);
  });

  console.log('🚀 Curso Máximo Saquarema — Plataforma carregada com sucesso!');
});
