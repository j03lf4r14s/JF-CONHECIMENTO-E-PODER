
const books = [
 {id:"arte-da-guerra",title:"A Arte da Guerra",author:"Sun Tzu",translator:"Tradução, introdução e notas: Givaldo Alves",publisher:"Baixe Livros",pages:181,category:"Estratégia",file:"./livros/filosofia/arte-da-guerra.pdf",description:"Um dos mais conhecidos tratados sobre estratégia. A obra de Sun Tzu aborda planejamento, liderança, conhecimento do adversário, disciplina e tomada de decisões, com reflexões que atravessaram séculos e passaram a ser aplicadas também à vida, aos negócios e à gestão."},
 {id:"maximas-principais",title:"Máximas principais",author:"Epicuro",translator:"",publisher:"Baixe Livros",pages:null,category:"Filosofia",file:"./livros/filosofia/maximas-principais.pdf",description:"Uma seleção de pensamentos fundamentais de Epicuro sobre filosofia, ética, justiça, felicidade e a busca por uma vida tranquila. O texto apresenta ideias centrais do epicurismo e convida à reflexão sobre os desejos, a amizade e a serenidade."},
 {id:"o-principe",title:"O Príncipe",author:"Nicolau Maquiavel",translator:"",publisher:"",pages:null,category:"Política e Filosofia",file:"./livros/filosofia/o-principe.pdf",description:"Uma obra clássica do pensamento político em que Maquiavel analisa a conquista, a manutenção e o exercício do poder. O livro discute liderança, estratégia, autoridade e as relações entre governantes e sociedade."},
 {id:"critica-da-razao-pratica",title:"Crítica da Razão Prática",author:"Immanuel Kant",translator:"",publisher:"",pages:null,category:"Filosofia",file:"./livros/filosofia/critica-da-razao-pratica.pdf",description:"Uma das obras centrais da filosofia moral de Kant. O autor investiga os fundamentos da razão prática, a liberdade, a autonomia da vontade e os princípios que orientam a ação moral."},
 {id:"o-mundo-como-vontade-e-representacao-tomo-i",title:"O Mundo como Vontade e Representação — Tomo I",author:"Arthur Schopenhauer",translator:"",publisher:"",pages:null,category:"Filosofia",file:"./livros/filosofia/o-mundo-como-vontade-e-representacao-tomo-i.pdf",description:"No primeiro tomo de sua obra principal, Schopenhauer apresenta sua filosofia sobre o mundo como representação e como vontade. Investiga a experiência, o conhecimento, o corpo, a natureza e os fundamentos metafísicos de sua visão filosófica."},
 {id:"o-mundo-como-vontade-e-representacao-tomo-ii",title:"O Mundo como Vontade e Representação — Tomo II",author:"Arthur Schopenhauer",translator:"",publisher:"",pages:null,category:"Filosofia",file:"./livros/filosofia/o-mundo-como-vontade-e-representacao-tomo-ii.pdf",description:"O segundo tomo amplia e aprofunda as ideias centrais de Schopenhauer, desenvolvendo reflexões sobre a vontade, a natureza, a arte, a vida humana e o sofrimento."},
 {id:"sobre-o-fundamento-da-moral",title:"Sobre o Fundamento da Moral",author:"Arthur Schopenhauer",translator:"",publisher:"",pages:null,category:"Filosofia e Ética",file:"./livros/filosofia/sobre-o-fundamento-da-moral.pdf",description:"Nesta obra, Schopenhauer examina os fundamentos da moralidade e questiona quais motivações podem sustentar ações verdadeiramente morais, destacando o papel da compaixão."},
 {id:"critica-da-razao-pura",title:"Crítica da Razão Pura",author:"Immanuel Kant",translator:"",publisher:"",pages:null,category:"Filosofia",file:"./livros/filosofia/critica-da-razao-pura.pdf",description:"Uma das obras fundamentais da filosofia moderna. Kant investiga os limites e as possibilidades do conhecimento humano, examinando como a razão participa da experiência e do conhecimento."},

 {id:"a-arte-de-ter-razao",title:"A Arte de Ter Razão",author:"Arthur Schopenhauer",translator:"",publisher:"",pages:null,category:"Filosofia e Argumentação",file:"./livros/filosofia/a-arte-de-ter-razao.pdf",description:"Schopenhauer apresenta estratagemas e reflexões sobre a arte de argumentar, examinando como debates podem ser conduzidos para defender posições e como reconhecer manobras retóricas."},
 {id:"a-genealogia-da-moral",title:"A Genealogia da Moral",author:"Friedrich Nietzsche",translator:"",publisher:"",pages:null,category:"Filosofia e Ética",file:"./livros/filosofia/a-genealogia-da-moral.pdf",description:"Nietzsche investiga a origem histórica e os valores por trás dos conceitos de bem, mal, culpa e ressentimento, questionando os fundamentos tradicionais da moral."},
 {id:"a-guerra-dos-mundos",title:"A Guerra dos Mundos",author:"H. G. Wells",translator:"",publisher:"",pages:null,category:"Ficção Científica",file:"./livros/literatura/a-guerra-dos-mundos.pdf",description:"Um clássico da ficção científica em que a humanidade enfrenta uma invasão extraterrestre, explorando o medo, a sobrevivência e os limites da civilização."},
 {id:"alem-do-bem-e-do-mal",title:"Além do Bem e do Mal",author:"Friedrich Nietzsche",translator:"",publisher:"",pages:null,category:"Filosofia",file:"./livros/filosofia/alem-do-bem-e-do-mal.pdf",description:"Nietzsche questiona certezas da filosofia tradicional e examina moralidade, verdade, religião, cultura e a formação dos valores humanos."},
 {id:"a-maquina-do-tempo",title:"A Máquina do Tempo",author:"H. G. Wells",translator:"",publisher:"",pages:null,category:"Ficção Científica",file:"./livros/literatura/a-maquina-do-tempo.pdf",description:"Um dos marcos da ficção científica moderna. A narrativa acompanha um viajante que atravessa o tempo e encontra uma humanidade transformada no futuro distante."},
 {id:"a-metamorfose",title:"A Metamorfose",author:"Franz Kafka",translator:"",publisher:"",pages:null,category:"Literatura",file:"./livros/literatura/a-metamorfose.pdf",description:"Nesta novela, Gregor Samsa desperta transformado em um inseto monstruoso. Kafka constrói uma narrativa sobre isolamento, identidade, família e exclusão."},
 {id:"apologia",title:"Apologia de Sócrates",author:"Platão",translator:"",publisher:"",pages:null,category:"Filosofia",file:"./livros/filosofia/apologia.pdf",description:"Platão apresenta a defesa de Sócrates diante do tribunal de Atenas, refletindo sobre justiça, verdade, virtude e o compromisso com a investigação filosófica."},
 {id:"a-revolucao-dos-bichos",title:"A Revolução dos Bichos",author:"George Orwell",translator:"",publisher:"",pages:null,category:"Literatura e Política",file:"./livros/literatura/a-revolucao-dos-bichos.pdf",description:"Uma fábula política em que animais se rebelam contra seus opressores, mas veem os ideais da revolução serem distorcidos pelo poder e pela propaganda."},

 {id:"a-vida-intelectual",title:"A Vida Intelectual",author:"A.-D. Sertillanges",translator:"",publisher:"",pages:null,category:"Filosofia e Desenvolvimento Intelectual",file:"./livros/filosofia/a-vida-intelectual.pdf",description:"Uma reflexão sobre as condições, os hábitos e a disciplina necessários para cultivar uma vida dedicada ao estudo, à leitura, à pesquisa e ao trabalho intelectual."},
 {id:"como-fazer-amigos-e-influenciar-pessoas",title:"Como Fazer Amigos e Influenciar Pessoas",author:"Dale Carnegie",translator:"",publisher:"",pages:null,category:"Desenvolvimento Pessoal",file:"./livros/desenvolvimento-pessoal/como-fazer-amigos-e-influenciar-pessoas.pdf",description:"Um clássico sobre relações humanas e comunicação, com princípios para desenvolver empatia, melhorar conversas, construir relacionamentos e lidar com pessoas."},
 {id:"meditar-e-aprender",title:"Meditar e Aprender",author:"Autor não identificado",translator:"",publisher:"",pages:null,category:"Reflexão e Aprendizagem",file:"./livros/outros/meditar-e-aprender.pdf",description:"Obra voltada à reflexão e à aprendizagem. Os dados de autoria poderão ser completados quando a identificação bibliográfica do arquivo estiver disponível."},
 {id:"de-quanta-terra-um-homem-precisa",title:"De Quanta Terra Precisa um Homem?",author:"Liev Tolstói",translator:"",publisher:"",pages:null,category:"Literatura e Filosofia",file:"./livros/filosofia/de-quanta-terra-um-homem-precisa.pdf",description:"Conto de Tolstói sobre a ambição humana, a ganância e os limites do desejo, acompanhando um homem que acredita que possuir mais terra lhe trará felicidade."},
 {id:"doze-semanas-silencio",title:"Doze Semanas de Silêncio",author:"Autor não identificado",translator:"",publisher:"",pages:null,category:"Reflexão",file:"./livros/outros/doze-semanas-silencio.pdf",description:"Livro incorporado à biblioteca. A autoria e os detalhes editoriais poderão ser complementados após a conferência da folha de rosto do PDF."},
 {id:"e-o-vento-levou",title:"E o Vento Levou",author:"Margaret Mitchell",translator:"",publisher:"",pages:null,category:"Romance e Literatura",file:"./livros/literatura/e-o-vento-levou.pdf",description:"Romance ambientado no sul dos Estados Unidos durante a Guerra Civil e seus desdobramentos, acompanhando relações, conflitos e transformações sociais por meio da trajetória de Scarlett O'Hara."},
 {id:"memorias-do-subsolo",title:"Memórias do Subsolo",author:"Fiódor Dostoiévski",translator:"",publisher:"",pages:null,category:"Literatura e Filosofia",file:"./livros/filosofia/memorias-do-subsolo.pdf",description:"Narrativa psicológica e filosófica em que um narrador isolado reflete sobre consciência, liberdade, ressentimento, contradições humanas e a sociedade."},
 {id:"alice-pais-das-maravilhas",title:"Alice no País das Maravilhas",author:"Lewis Carroll",translator:"",publisher:"",pages:null,category:"Literatura Fantástica",file:"./livros/literatura/alice-pais-das-maravilhas.pdf",description:"A clássica aventura de Alice em um mundo fantástico marcado por personagens incomuns, jogos de linguagem, situações absurdas e imaginação."},

 {id:"o-corcunda-de-notre-dame",title:"O Corcunda de Notre-Dame",author:"Victor Hugo",translator:"",publisher:"",pages:null,category:"Romance e Literatura",file:"./livros/literatura/o-corcunda-de-notre-dame.pdf",description:"Romance ambientado na Paris medieval, que aborda amor, exclusão, injustiça e compaixão por meio das histórias de Quasímodo, Esmeralda e outros personagens ligados à Catedral de Notre-Dame."},
 {id:"odisseia",title:"Odisseia",author:"Homero",translator:"",publisher:"",pages:null,category:"Épico e Literatura Clássica",file:"./livros/literatura/odisseia.pdf",description:"Poema épico atribuído a Homero que narra a longa jornada de Odisseu em seu retorno a Ítaca após a Guerra de Troia, enfrentando desafios, criaturas e provações."},
 {id:"o-idiota",title:"O Idiota",author:"Fiódor Dostoiévski",translator:"",publisher:"",pages:null,category:"Romance e Filosofia",file:"./livros/filosofia/o-idiota.pdf",description:"Romance de Dostoiévski centrado no príncipe Míchkin, cuja bondade e sinceridade entram em conflito com as convenções, os interesses e as tensões da sociedade."},
 {id:"o-alienista",title:"O Alienista",author:"Machado de Assis",translator:"",publisher:"",pages:null,category:"Literatura Brasileira",file:"./livros/literatura/O-Alienista.pdf",description:"Novela satírica de Machado de Assis em que o médico Simão Bacamarte passa a investigar os limites entre razão e loucura, questionando a ciência, o poder e as convenções sociais."},
 {id:"orgulho-e-preconceito",title:"Orgulho e Preconceito",author:"Jane Austen",translator:"",publisher:"",pages:null,category:"Romance e Literatura",file:"./livros/literatura/orgulho-preconceito.pdf",description:"Romance de Jane Austen que acompanha Elizabeth Bennet e suas relações familiares e afetivas, explorando orgulho, primeiras impressões, diferenças sociais e escolhas pessoais."},
 {id:"os-irmaos-karamazov",title:"Os Irmãos Karamázov",author:"Fiódor Dostoiévski",translator:"",publisher:"",pages:null,category:"Romance e Filosofia",file:"./livros/filosofia/os-irmaos-karamazov.pdf",description:"Um dos grandes romances de Dostoiévski, que acompanha uma família marcada por conflitos e investiga questões de fé, dúvida, liberdade, responsabilidade moral e natureza humana."},
 {id:"timeu-comentada",title:"Timeu — edição comentada",author:"Platão (texto original); comentador não identificado",translator:"",publisher:"",pages:null,category:"Filosofia Clássica",file:"./livros/filosofia/timeu-comentada.pdf",description:"Diálogo filosófico de Platão que apresenta uma investigação sobre a origem e a estrutura do cosmos, a natureza do universo e a relação entre ordem, razão e matéria. A autoria dos comentários deverá ser conferida na edição."},
 {id:"o-medico-e-o-monstro",title:"O Médico e o Monstro",author:"Robert Louis Stevenson",translator:"",publisher:"",pages:null,category:"Literatura e Ficção Gótica",file:"./livros/literatura/o-medico-e-o-monstro.pdf",description:"Novela de Robert Louis Stevenson sobre o Dr. Jekyll e seu experimento que revela uma personalidade sombria, explorando a dualidade humana, a identidade e os limites da ciência."},
 {id:"alegoria-da-caverna",title:"A Alegoria da Caverna",author:"Platão",translator:"",publisher:"",pages:null,category:"Filosofia Clássica",file:"./livros/filosofia/alegoria-da-caverna.pdf",description:"Texto filosófico associado à República, que apresenta a passagem das aparências ao conhecimento e à compreensão da realidade."},
 {id:"a-republica",title:"A República",author:"Platão",translator:"",publisher:"",pages:null,category:"Filosofia Clássica",file:"./livros/filosofia/a-republica.pdf",description:"Diálogo sobre justiça, educação, organização da cidade e a formação do indivíduo, incluindo a célebre alegoria da caverna."},
 {id:"as-leis",title:"As Leis",author:"Platão",translator:"",publisher:"",pages:null,category:"Filosofia Clássica",file:"./livros/filosofia/as-leis.pdf",description:"Obra em que Platão examina as leis, a constituição política, a educação e os fundamentos de uma comunidade bem ordenada."},
 {id:"criton-ou-dever",title:"Críton — ou o Dever",author:"Platão",translator:"",publisher:"",pages:null,category:"Filosofia Clássica",file:"./livros/filosofia/criton-ou-dever.pdf",description:"Diálogo sobre justiça, consciência e dever, no qual Sócrates discute se é correto desobedecer às leis para escapar de uma condenação."},
 {id:"filebo-platao",title:"Filebo — O prazer, a vida boa",author:"Platão",translator:"",publisher:"",pages:null,category:"Filosofia Clássica",file:"./livros/filosofia/Filebo (o prazer, a vida boa) - Platão.pdf",description:"Diálogo em que Platão investiga a relação entre prazer, inteligência e vida boa, questionando quais elementos tornam uma existência verdadeiramente feliz e equilibrada."},
 {id:"o-banquete",title:"O Banquete",author:"Platão",translator:"",publisher:"",pages:null,category:"Filosofia Clássica",file:"./livros/filosofia/o-banquete.pdf",description:"Diálogo filosófico dedicado ao amor, no qual diferentes personagens apresentam discursos sobre Eros. A obra desenvolve reflexões sobre desejo, beleza, conhecimento e a busca pelo bem."},
 {id:"timeu-completo",title:"Timeu — texto completo",author:"Platão",translator:"",publisher:"",pages:null,category:"Filosofia Clássica",file:"./livros/filosofia/Plat_o_Timeu-Completo.pdf",description:"Diálogo de Platão que apresenta uma investigação filosófica sobre a formação do cosmos, a ordem do universo, a natureza e a relação entre razão e matéria."},
 {id:"teeteto",title:"Teeteto",author:"Platão",translator:"",publisher:"",pages:null,category:"Filosofia Clássica",file:"./livros/filosofia/Teeteto.pdf",description:"Diálogo em que Platão examina a natureza do conhecimento e pergunta o que significa conhecer, discutindo perceção, opinião verdadeira e justificação."},
 {id:"fedon",title:"Fédon",author:"Platão",translator:"",publisher:"",pages:null,category:"Filosofia Clássica",file:"./livros/filosofia/fedon.pdf",description:"Diálogo que apresenta as conversas de Sócrates sobre a imortalidade da alma, a filosofia como preparação para a morte e a relação entre corpo, alma e conhecimento."},

 {id:"tarzan-dos-macacos",title:"Tarzan dos Macacos",author:"Edgar Rice Burroughs",translator:"",publisher:"",pages:null,category:"Aventura e Literatura",file:"./livros/literatura/tarzan-dos-macacos.pdf",description:"Romance de aventura que apresenta a origem de Tarzan, criado na selva e dividido entre o mundo natural em que cresceu e a sociedade humana."},
 {id:"robinson-crusoe",title:"Robinson Crusoé",author:"Daniel Defoe",translator:"",publisher:"",pages:null,category:"Aventura e Literatura",file:"./livros/literatura/robinson-crusoe.pdf",description:"Clássico romance de aventura sobre um náufrago que precisa sobreviver em uma ilha isolada, usando engenho, trabalho e perseverança para reconstruir sua vida."},
 {id:"quem-pensa-enriquece-legado",title:"Quem Pensa Enriquece — O Legado",author:"Napoleon Hill",translator:"",publisher:"",pages:null,category:"Desenvolvimento Pessoal",file:"./livros/desenvolvimento-pessoal/Quem-pensa-enriquece-O-Legado-Napoleon-Hill.pdf",description:"Obra de desenvolvimento pessoal que reúne princípios associados à filosofia de realização e prosperidade apresentada por Napoleon Hill."},
 {id:"purgatorio-divina-comedia",title:"Purgatório — A Divina Comédia",author:"Dante Alighieri",translator:"",publisher:"",pages:null,category:"Literatura Clássica",file:"./livros/literatura/purgatorio-divina-comedia.pdf",description:"Segunda parte da Divina Comédia, na qual Dante percorre a montanha do Purgatório, encontrando almas em processo de purificação e refletindo sobre arrependimento, virtude e redenção."},
 {id:"vendedora-fosforos",title:"A Pequena Vendedora de Fósforos",author:"Hans Christian Andersen",translator:"",publisher:"",pages:null,category:"Contos e Literatura",file:"./livros/literatura/vendedora-fosforos.pdf",description:"Conto clássico de Hans Christian Andersen sobre uma menina que tenta vender fósforos em uma noite fria, em uma narrativa sensível sobre pobreza, esperança e compaixão."},
 {id:"um-estudo-em-vermelho",title:"Um Estudo em Vermelho",author:"Arthur Conan Doyle",translator:"",publisher:"",pages:null,category:"Mistério e Investigação",file:"./livros/literatura/um-estudo-em-vermelho.pdf",description:"Primeiro romance a apresentar Sherlock Holmes e Dr. Watson, dando início à parceria que se tornaria uma das mais conhecidas da literatura policial."},
 {id:"um-conto-de-duas-cidades",title:"Um Conto de Duas Cidades",author:"Charles Dickens",translator:"",publisher:"",pages:null,category:"Romance e Literatura",file:"./livros/literatura/um-conto-de-duas-cidades.pdf",description:"Romance histórico ambientado em Londres e Paris durante a Revolução Francesa, abordando sacrifício, justiça, transformação social e relações humanas."},
 {id:"um-castelo-bem-assombrado",title:"Um Castelo Bem-Assombrado",author:"Autor não identificado",translator:"",publisher:"",pages:null,category:"Mistério e Literatura",file:"./livros/literatura/um-castelo-bem-assombrado.pdf",description:"Obra de atmosfera misteriosa incorporada à biblioteca. A autoria e os detalhes editoriais poderão ser completados após a conferência da folha de rosto do PDF."},
 {id:"o-signo-dos-quatro",title:"O Signo dos Quatro",author:"Arthur Conan Doyle",translator:"",publisher:"",pages:null,category:"Mistério e Investigação",file:"./livros/literatura/o-signo-dos-quatro.pdf",description:"Romance policial de Sherlock Holmes e Dr. Watson. A investigação envolve um enigma ligado a um tesouro, segredos do passado e uma sequência de acontecimentos misteriosos."},
 {id:"o-retrato-de-dorian-gray",title:"O Retrato de Dorian Gray",author:"Oscar Wilde",translator:"",publisher:"",pages:null,category:"Literatura Clássica",file:"./livros/literatura/o-retrato-de-dorian-gray.pdf",description:"Romance de Oscar Wilde sobre beleza, vaidade, moralidade e consequências das escolhas. Dorian Gray vê seu retrato carregar as marcas de sua vida enquanto sua aparência permanece jovem."},
 {id:"o-pequeno-principe",title:"O Pequeno Príncipe",author:"Antoine de Saint-Exupéry",translator:"",publisher:"",pages:null,category:"Literatura e Reflexão",file:"./livros/literatura/O-Pequeno-Principe-Baixe-Livros-1.pdf",description:"Uma narrativa poética sobre amizade, afeto, responsabilidade e o modo como enxergamos o mundo, acompanhando a jornada de um pequeno príncipe por diferentes planetas."},
 {id:"o-mundo-perdido",title:"O Mundo Perdido",author:"Arthur Conan Doyle",translator:"",publisher:"",pages:null,category:"Aventura e Ficção Científica",file:"./livros/literatura/o-mundo-perdido.pdf",description:"Romance de aventura em que uma expedição explora um território isolado onde criaturas pré-históricas ainda sobrevivem, colocando seus integrantes diante de descobertas extraordinárias."},
 {id:"o-macaco-o-lobo-e-a-raposa",title:"O Macaco, o Lobo e a Raposa",author:"Autor não identificado",translator:"",publisher:"",pages:null,category:"Fábulas e Literatura",file:"./livros/literatura/o-macaco-o-lobo-e-a-raposa.pdf",description:"Narrativa apresentada no arquivo da biblioteca. A autoria e a identificação editorial poderão ser completadas após a conferência da folha de rosto do PDF."},
 {id:"paraiso-divina-comedia",title:"Paraíso — A Divina Comédia",author:"Dante Alighieri",translator:"",publisher:"",pages:null,category:"Literatura Clássica",file:"./livros/literatura/paraiso-divina-comedia.pdf",description:"Terceira parte da Divina Comédia, que acompanha a jornada de Dante pelos céus, em uma reflexão poética e filosófica sobre luz, conhecimento, amor e transcendência."},
 {id:"pai-rico-pai-pobre",title:"Pai Rico, Pai Pobre",author:"Robert T. Kiyosaki",translator:"",publisher:"",pages:null,category:"Finanças e Desenvolvimento Pessoal",file:"./livros/financas/Pai Rico Pai Pobre.pdf",coverImage:"./assets/imagens/capas/pai-rico-pai-pobre.svg",description:"Livro de educação financeira que apresenta diferentes perspectivas sobre dinheiro, ativos, passivos, trabalho e construção de patrimônio, a partir das experiências narradas pelo autor."},
 {id:"o-vale-do-medo",title:"O Vale do Medo",author:"Arthur Conan Doyle",translator:"",publisher:"",pages:null,category:"Mistério e Investigação",file:"./livros/literatura/o-vale-do-medo.pdf",description:"Romance policial protagonizado por Sherlock Holmes, que começa com um crime aparentemente indecifrável e revela uma trama de identidade secreta, conspiração e vingança."},
 {id:"o-cervo-e-o-cavalo",title:"O Cervo e o Cavalo",author:"Autor não identificado",translator:"",publisher:"",pages:null,category:"Fábulas e Literatura",file:"./livros/literatura/o-cervo-e-o-cavalo.pdf",description:"Fábula sobre o cervo e o cavalo, com uma narrativa breve que aborda escolhas, convivência e as consequências das atitudes."},
 {id:"o-castelo-azul",title:"O Castelo Azul",author:"L. M. Montgomery",translator:"",publisher:"",pages:null,category:"Romance e Literatura",file:"./livros/literatura/o-castelo-azul.pdf",description:"Romance de Lucy Maud Montgomery sobre sonhos, liberdade e recomeços, acompanhando uma jovem que busca construir uma vida mais autêntica."},
 {id:"o-cao-dos-baskervilles",title:"O Cão dos Baskervilles",author:"Arthur Conan Doyle",translator:"",publisher:"",pages:null,category:"Mistério e Investigação",file:"./livros/literatura/o-cao-dos-baskervilles.pdf",description:"Sherlock Holmes investiga uma antiga lenda familiar ligada a uma presença assustadora nos pântanos de Dartmoor, em um dos mais conhecidos mistérios da literatura policial."},
 {id:"o-caminhante-e-a-espada",title:"O Caminhante e a Espada",author:"Autor não identificado",translator:"",publisher:"",pages:null,category:"Fábulas e Literatura",file:"./livros/literatura/o-caminhante-e-a-espada.pdf",description:"Narrativa curta apresentada no arquivo da biblioteca. A autoria e os detalhes editoriais poderão ser confirmados pela folha de rosto do PDF."},
 {id:"o-lobo-e-a-raposa-o-covil-cobicado",title:"O Lobo e a Raposa — O Covil Cobiçado",author:"Autor não identificado",translator:"",publisher:"",pages:null,category:"Fábulas e Literatura",file:"./livros/literatura/o-lobo-e-a-raposa-o-covil-cobicado.pdf",description:"Fábula protagonizada pelo lobo e pela raposa, com uma trama sobre desejo, esperteza e as consequências da cobiça."},
 {id:"o-leao-e-os-animais-a-pergunta-do-rei",title:"O Leão e os Animais — A Pergunta do Rei",author:"Autor não identificado",translator:"",publisher:"",pages:null,category:"Fábulas e Literatura",file:"./livros/literatura/o-leao-e-os-animais-a-pergunta-do-rei.pdf",description:"Fábula sobre o leão e os demais animais, construída em torno de uma pergunta do rei e de uma reflexão sobre comportamento e sabedoria."},
 {id:"o-homem-invisivel",title:"O Homem Invisível",author:"H. G. Wells",translator:"",publisher:"",pages:null,category:"Ficção Científica",file:"./livros/literatura/o-homem-invisivel.pdf",description:"Clássico de ficção científica de H. G. Wells sobre um cientista que descobre como se tornar invisível e enfrenta as consequências éticas e humanas de sua descoberta."},
 {id:"o-chamado-selvagem",title:"O Chamado Selvagem",author:"Jack London",translator:"",publisher:"",pages:null,category:"Aventura e Literatura",file:"./livros/literatura/o-chamado-selvagem.pdf",description:"Buck, um cão retirado de sua vida doméstica, enfrenta as duras condições do norte e desperta gradualmente seus instintos ancestrais em uma história de sobrevivência e liberdade."},

 {id:"livro-de-cordel-ludocriarte",title:"Livro de Cordel — Ludocriarte",author:"Ludocriarte",translator:"",publisher:"Ludocriarte",pages:null,category:"Cordel e Cultura Popular",file:"./livros/literatura/Livro-de-Cordel-Ludocriarte.pdf",description:"Publicação dedicada à literatura de cordel e à valorização da cultura popular. A identificação bibliográfica detalhada poderá ser complementada pela conferência das informações editoriais do PDF."},
 {id:"liberdade-de-ser-mulher",title:"Liberdade de Ser Mulher",author:"Autoria não identificada",translator:"",publisher:"",pages:null,category:"Direitos, Sociedade e Literatura",file:"./livros/literatura/LIBERDADE-DE-SER-MULHER.pdf",description:"Obra incorporada à biblioteca para leitura e reflexão sobre a experiência feminina, liberdade e sociedade. Os dados de autoria e edição poderão ser completados após a conferência da folha de rosto."},
 {id:"o-dia-que-o-sus-visitou-o-cidadao",title:"O Dia que o SUS Visitou o Cidadão",author:"Autoria não identificada",translator:"",publisher:"",pages:null,category:"Saúde e Cidadania",file:"./livros/outros/O Dia que o SUS Visitou o Cidadão.pdf",description:"Publicação relacionada ao Sistema Único de Saúde e à cidadania. A autoria e os detalhes editoriais poderão ser confirmados diretamente no PDF."},
 {id:"nossos-cordeis",title:"Nossos Cordéis",author:"Autoria não identificada",translator:"",publisher:"",pages:null,category:"Cordel e Cultura Popular",file:"./livros/literatura/Nossos Cordéis.pdf",description:"Coletânea ligada à literatura de cordel, expressão tradicional da cultura popular brasileira. Os dados de autoria e edição poderão ser complementados após a conferência do arquivo."},


 {id:"fabulas-de-esopo",title:"Fábulas de Esopo",author:"Esopo",translator:"",publisher:"",pages:null,category:"Fábulas e Literatura",file:"./livros/literatura/Fábulas de Esopo.pdf",description:"Coletânea de fábulas tradicionalmente atribuídas a Esopo. Por meio de animais e situações simbólicas, as narrativas apresentam reflexões sobre prudência, justiça, vaidade, amizade e comportamento humano."},
 {id:"divina-comedia",title:"A Divina Comédia",author:"Dante Alighieri",translator:"",publisher:"",pages:null,category:"Literatura Clássica",file:"./livros/literatura/divina-comedia.pdf",description:"Poema épico de Dante Alighieri que narra uma jornada alegórica pelo Inferno, Purgatório e Paraíso, explorando temas como moral, fé, conhecimento, justiça e redenção."},
 {id:"confissoes-santo-agostinho",title:"Confissões",author:"Santo Agostinho",translator:"",publisher:"",pages:null,category:"Filosofia e Espiritualidade",file:"./livros/filosofia/confissoes-santo-agostinho.pdf",description:"Obra autobiográfica e filosófica em que Agostinho revisita sua trajetória, suas inquietações e sua busca por verdade, abordando memória, tempo, fé e transformação interior."},
 {id:"inferno-divina-comedia",title:"Inferno — A Divina Comédia",author:"Dante Alighieri",translator:"",publisher:"",pages:null,category:"Literatura Clássica",file:"./livros/literatura/inferno-divina-comedia.pdf",description:"Primeira parte da Divina Comédia. Dante, guiado por Virgílio, atravessa os círculos do Inferno em uma jornada poética e alegórica sobre escolhas, consequências e justiça."},


 {id:"a-volta-ao-mundo",title:"A Volta ao Mundo",author:"Júlio Verne",translator:"",publisher:"",pages:null,category:"Aventura e Literatura",file:"./livros/literatura/a-volta-ao-mundo.pdf",description:"Narrativa de aventura e viagens atribuída a Júlio Verne, com uma jornada por diferentes lugares e culturas. O título completo e os dados da edição podem ser conferidos na folha de rosto do PDF."},
 {id:"as-memorias-de-sherlock-holmes",title:"As Memórias de Sherlock Holmes",author:"Arthur Conan Doyle",translator:"",publisher:"",pages:null,category:"Mistério e Investigação",file:"./livros/literatura/as-memorias-de-sherlock-holmes.pdf",description:"Coletânea de histórias do célebre detetive Sherlock Holmes e seu companheiro Dr. Watson, reunindo investigações marcadas pela observação, lógica e dedução."},
 {id:"as-aventuras-de-sherlock-holmes",title:"As Aventuras de Sherlock Holmes",author:"Arthur Conan Doyle",translator:"",publisher:"",pages:null,category:"Mistério e Investigação",file:"./livros/literatura/as-aventuras-de-sherlock-holmes.pdf",description:"Coletânea clássica de contos policiais protagonizados por Sherlock Holmes, em que o detetive resolve casos complexos por meio da observação e do raciocínio dedutivo."},
 {id:"psicologia-financeira",title:"A Psicologia Financeira",author:"Morgan Housel",translator:"",publisher:"",pages:null,category:"Finanças e Desenvolvimento Pessoal",file:"./livros/financas/A-Psicologia-Financeira-Morgan-Housel.pdf",description:"Morgan Housel explora como comportamento, emoções, experiências e decisões pessoais influenciam a relação com o dinheiro, os investimentos e a construção de patrimônio."},
 {id:"anne-de-green-gables",title:"Anne de Green Gables",author:"Lucy Maud Montgomery",translator:"",publisher:"",pages:null,category:"Romance e Literatura",file:"./livros/literatura/anne-de-green-gables.pdf",description:"Romance sobre Anne Shirley, uma menina imaginativa e espontânea que encontra um novo lar em Green Gables e transforma a vida das pessoas ao seu redor."},
 {id:"comece-pelo-porque",title:"Comece pelo Porquê",author:"Simon Sinek",translator:"",publisher:"",pages:null,category:"Liderança e Desenvolvimento Pessoal",file:"./livros/desenvolvimento-pessoal/Comece-pelo-porque-by-Simon-Sinek-Sinek-Simon-z-lib.org_.pdf",description:"Simon Sinek apresenta a importância de compreender e comunicar o propósito por trás de ações, organizações e projetos, relacionando propósito, liderança e inspiração."},
 {id:"cinco-semanas-em-um-balao",title:"Cinco Semanas em um Balão",author:"Júlio Verne",translator:"",publisher:"",pages:null,category:"Aventura e Literatura",file:"./livros/literatura/cinco-semanas-em-um-balao.pdf",description:"Romance de aventura de Júlio Verne que acompanha uma expedição pela África em um balão, combinando exploração, descobertas geográficas e desafios inesperados."},
 {id:"caninos-brancos",title:"Caninos Brancos",author:"Jack London",translator:"",publisher:"",pages:null,category:"Aventura e Literatura",file:"./livros/literatura/caninos-brancos.pdf",description:"Romance de Jack London sobre um cão-lobo que enfrenta a vida selvagem do norte e a convivência com seres humanos, explorando sobrevivência, adaptação e lealdade."},
,
 {id:"a-agulha-oca",title:"A Agulha Oca",author:"Maurice Leblanc",translator:"",publisher:"",pages:null,category:"Mistério e Literatura",file:"./livros/literatura/a-agulha-oca.pdf",description:"Uma aventura de Arsène Lupin, o célebre ladrão de casaca criado por Maurice Leblanc, marcada por enigmas, segredos e investigação."},
 {id:"a-marca-da-vitoria",title:"A Marca da Vitória",author:"Phil Knight",translator:"",publisher:"",pages:null,category:"Biografia e Negócios",file:"./livros/desenvolvimento-pessoal/A marca da vitória.pdf",description:"A trajetória de Phil Knight na criação da Nike, com relatos sobre empreendedorismo, desafios, decisões e construção de uma marca global."},
 {id:"anna-karenina",title:"Anna Kariênina",author:"Liev Tolstói",translator:"",publisher:"",pages:null,category:"Romance e Literatura",file:"./livros/literatura/anna-karienina.pdf",description:"Romance clássico de Liev Tolstói que explora relações humanas, amor, família, convenções sociais e os conflitos da sociedade russa."},
 {id:"a-arvore-de-natal",title:"A Árvore de Natal",author:"Autor não identificado",translator:"",publisher:"",pages:null,category:"Literatura e Contos",file:"./livros/literatura/a-arvore-de-natal.pdf",description:"Obra cadastrada na biblioteca pelo título do arquivo. A autoria e os detalhes da edição poderão ser complementados após a conferência da folha de rosto."}
,
 {id:"o-capote",title:"O Capote",author:"Nikolai Gógol",translator:"",publisher:"",pages:null,category:"Literatura",file:"./livros/literatura/o-capote.pdf",description:"Conto clássico de Nikolai Gógol sobre um funcionário público humilde cuja vida é afetada por um capote novo. A narrativa aborda desigualdade, dignidade e indiferença social."},
 {id:"o-pequeno-lorde",title:"O Pequeno Lorde",author:"Frances Hodgson Burnett",translator:"",publisher:"",pages:null,category:"Literatura e Romance",file:"./livros/literatura/o-pequeno-lorde.pdf",description:"A história de Cedric Errol, um menino que descobre ser herdeiro de um título aristocrático e transforma as relações ao redor de seu severo avô."},
 {id:"o-prisioneiro-de-zenda",title:"O Prisioneiro de Zenda",author:"Anthony Hope",translator:"",publisher:"",pages:null,category:"Aventura e Romance",file:"./livros/literatura/o-prisioneiro-de-zenda.pdf",description:"Romance de aventura e intriga política em que um viajante se envolve em uma trama de sucessão ao trono e precisa assumir uma identidade inesperada."},
 {id:"o-vento-nos-salgueiros",title:"O Vento nos Salgueiros",author:"Kenneth Grahame",translator:"",publisher:"",pages:null,category:"Literatura e Aventura",file:"./livros/literatura/o-vento-nos-salgueiros.pdf",description:"Clássico infantojuvenil que acompanha as aventuras de animais antropomórficos e celebra amizade, natureza, lar e espírito de aventura."},
 {id:"papai-pernilongo",title:"Papai Pernilongo",author:"Jean Webster",translator:"",publisher:"",pages:null,category:"Romance e Literatura",file:"./livros/literatura/papai-pernilongo.pdf",description:"Romance epistolar sobre uma jovem que recebe a oportunidade de estudar e relata, em cartas, suas descobertas, amizades e amadurecimento."},
 {id:"vidas-secas",title:"Vidas Secas",author:"Graciliano Ramos",translator:"",publisher:"",pages:null,category:"Literatura Brasileira",file:"./livros/literatura/vidas-secas.pdf",description:"Romance que retrata a luta de uma família sertaneja contra a seca, a pobreza e a desigualdade, obra central do modernismo brasileiro."},
 {id:"villette",title:"Villette",author:"Charlotte Brontë",translator:"",publisher:"",pages:null,category:"Romance e Literatura",file:"./livros/literatura/villette.pdf",description:"Romance que acompanha Lucy Snowe em sua busca por independência e pertencimento enquanto trabalha em um internato na cidade de Villette."},
 {id:"a-logica-de-aristoteles",title:"A Lógica de Aristóteles",author:"Aristóteles",translator:"",publisher:"",pages:null,category:"Filosofia e Lógica",file:"./livros/filosofia/a-logica-de-aristoteles.pdf",description:"Apresenta conceitos da lógica aristotélica, incluindo argumentação, proposições, silogismos e princípios fundamentais do raciocínio."},
 {id:"a-megera-domada",title:"A Megera Domada",author:"William Shakespeare",translator:"",publisher:"",pages:null,category:"Teatro e Literatura",file:"./livros/literatura/a-megera-domada.pdf",description:"Comédia de Shakespeare sobre conflitos, relacionamentos, casamento e convenções sociais."},
 {id:"beleza-negra",title:"Beleza Negra",author:"Anna Sewell",translator:"",publisher:"",pages:null,category:"Literatura",file:"./livros/literatura/beleza-negra.pdf",description:"Narrado por um cavalo, o romance apresenta experiências de cuidado, crueldade e compaixão, defendendo o tratamento digno dos animais."},
 {id:"do-contrato-social",title:"Do Contrato Social",author:"Jean-Jacques Rousseau",translator:"",publisher:"",pages:null,category:"Filosofia e Política",file:"./livros/filosofia/do-contrato-social.pdf",description:"Obra fundamental da filosofia política sobre legitimidade do poder, soberania popular, vontade geral e fundamentos da organização política."},
 {id:"iracema-baixelivros",title:"Iracema",author:"José de Alencar",translator:"",publisher:"",pages:null,category:"Literatura Brasileira",file:"./livros/literatura/iracema-baixelivros.pdf",description:"Romance indianista que narra o encontro entre Iracema e Martim, articulando mito de origem, natureza e formação da identidade brasileira."},
 {id:"macbeth",title:"Macbeth",author:"William Shakespeare",translator:"",publisher:"",pages:null,category:"Teatro e Literatura",file:"./livros/literatura/macbeth.pdf",description:"Tragédia sobre ambição, poder, culpa e consequências morais, acompanhando a ascensão e a queda de um nobre escocês."},
 {id:"memorias-postumas-de-bras-cubas",title:"Memórias Póstumas de Brás Cubas",author:"Machado de Assis",translator:"",publisher:"",pages:null,category:"Literatura Brasileira",file:"./livros/literatura/memorias-postumas-de-bras-cubas.pdf",description:"Narrado por um defunto-autor, o romance combina ironia e crítica social para refletir sobre a sociedade e as contradições humanas."},

 {id:"a-retorica-em-aristoteles-ebook",title:"A Retórica",author:"Aristóteles",translator:"",publisher:"",pages:null,category:"Filosofia Clássica",file:"./livros/filosofia/a-retorica-em-aristoteles-ebook.pdf",description:"Tratado em que Aristóteles examina os princípios da persuasão, os argumentos e os recursos da comunicação pública."},
 {id:"a-viagem-do-coco",title:"A Viagem do Coco",author:"Autor não identificado",translator:"",publisher:"",pages:null,category:"Literatura infantil",file:"./livros/infantil-e-juvenil/a-viagem-do-coco.pdf",description:"História voltada ao público infantil, apresentada em uma narrativa de viagem e descoberta."},
 {id:"bia-a-menina-perguntadeira",title:"Bia, a Menina Perguntadeira",author:"Autor não identificado",translator:"",publisher:"",pages:null,category:"Literatura infantil",file:"./livros/infantil-e-juvenil/bia-a-menina-perguntadeira.pdf",description:"Narrativa infantil sobre curiosidade, perguntas e descobertas."},
 {id:"100-historias-infantis",title:"100 Histórias Infantis",author:"Vários autores",translator:"",publisher:"",pages:null,category:"Contos e histórias infantis",file:"./livros/infantil-e-juvenil/100-historias-infantis.pdf",description:"Coletânea de histórias destinada ao público infantil."},
 {id:"a-ultima-formiga",title:"A Última Formiga",author:"Autor não identificado",translator:"",publisher:"",pages:null,category:"Literatura infantil",file:"./livros/infantil-e-juvenil/a-ultima-formiga.pdf",description:"História infantil com uma formiga como personagem central."},
 {id:"a-politica",title:"A Política",author:"Aristóteles",translator:"",publisher:"",pages:null,category:"Filosofia Política",file:"./livros/filosofia/a-politica.pdf",description:"Obra clássica em que Aristóteles analisa a cidade, as formas de governo e a organização da vida política."},
 {id:"maluquinhos-contra-dengue-vol-2",title:"Maluquinhos Contra a Dengue (Vol. 2)",author:"Ziraldo",translator:"",publisher:"",pages:null,category:"Quadrinhos e educação",file:"./livros/outros/Maluquinhos Contra a Dengue (Vol. 2).pdf",description:"História em quadrinhos educativa que aborda a prevenção da dengue e os cuidados para combater focos do mosquito."},
 {id:"monica-acessibilidade",title:"Mônica — Acessibilidade",author:"Mauricio de Sousa",translator:"",publisher:"",pages:null,category:"Quadrinhos e educação",file:"./livros/outros/monica_acessibilidade.pdf",description:"Material educativo em quadrinhos sobre acessibilidade e inclusão."},
 {id:"monica-agua-boa",title:"Mônica — Água Boa",author:"Mauricio de Sousa",translator:"",publisher:"",pages:null,category:"Quadrinhos e educação",file:"./livros/outros/monica_agua_boa.pdf",description:"Material educativo em quadrinhos sobre a importância da água e seu uso consciente."},
 {id:"monica-e-mp",title:"Mônica e o Ministério Público",author:"Mauricio de Sousa",translator:"",publisher:"",pages:null,category:"Quadrinhos e educação",file:"./livros/outros/monica_e_mp.pdf",description:"Publicação educativa em quadrinhos que apresenta o papel do Ministério Público."},
 {id:"as-tiras-da-mafalda-1-parte",title:"As Tiras da Mafalda — 1ª Parte",author:"Quino",translator:"",publisher:"",pages:null,category:"Quadrinhos",file:"./livros/outros/As_tiras_da_Mafalda_-_1ª_Parte.pdf",description:"Coletânea de tiras da personagem Mafalda, com humor e observações críticas sobre a sociedade e o cotidiano."},
 {id:"direitos-humanos-ziraldo",title:"Direitos Humanos",author:"Ziraldo",translator:"",publisher:"",pages:null,category:"Educação e cidadania",file:"./livros/outros/direitos-humanos_ziraldo_dh.pdf",description:"Material ilustrado de caráter educativo sobre direitos humanos, cidadania e respeito à dignidade das pessoas."},
 {id:"discurso-do-metodo",title:"Discurso do Método",author:"René Descartes",translator:"",publisher:"",pages:null,category:"Filosofia Moderna",file:"./livros/outros/discurso-metodo-1.pdf",description:"Obra filosófica em que Descartes apresenta reflexões sobre o método, a razão e a busca pelo conhecimento."},
 {id:"cartel-da-limonada-turma-monica",title:"O Cartel da Limonada — Turma da Mônica",author:"Mauricio de Sousa",translator:"",publisher:"",pages:null,category:"Quadrinhos e educação",file:"./livros/outros/O Cartel da Limonada – Turma da Mônica.pdf",description:"Aventura da Turma da Mônica em formato de quadrinhos."},
 {id:"desejo-do-papai-noel",title:"O Desejo do Papai Noel",author:"Autor não identificado",translator:"",publisher:"",pages:null,category:"Literatura infantil",file:"./livros/outros/O Desejo do Papai Noel.pdf",description:"História infantil com temática natalina."},
 {id:"o-menino-maluquinho",title:"O Menino Maluquinho",author:"Ziraldo",translator:"",publisher:"",pages:null,category:"Literatura infantil",file:"./livros/outros/O Menino Maluquinho.pdf",description:"História clássica de Ziraldo sobre a infância e as aventuras de um menino cheio de imaginação."},
 {id:"o-pinheiro-de-natal",title:"O Pinheiro de Natal",author:"Autor não identificado",translator:"",publisher:"",pages:null,category:"Literatura infantil",file:"./livros/outros/O Pinheiro de Natal.pdf",description:"História infantil com temática natalina."},
 {id:"os-presentes-do-rato-noe",title:"Os Presentes do Rato Noé",author:"Autor não identificado",translator:"",publisher:"",pages:null,category:"Literatura infantil",file:"./livros/outros/Os Presentes do Rato Noé.pdf",description:"História infantil de temática natalina."},
 {id:"turma-da-monica-cuidando-do-mundo",title:"Turma da Mônica — Cuidando do Mundo",author:"Mauricio de Sousa",translator:"",publisher:"",pages:null,category:"Quadrinhos e educação",file:"./livros/outros/Turma-da-Monica-Cuidando-do-Mundo.pdf",description:"Material educativo em quadrinhos sobre cuidado com o planeta e responsabilidade ambiental."},
 {id:"monica-estatuto",title:"Mônica — Estatuto",author:"Mauricio de Sousa",translator:"",publisher:"",pages:null,category:"Quadrinhos e educação",file:"./livros/outros/monica_estatuto.pdf",description:"Publicação educativa em quadrinhos sobre direitos e cidadania."},
 {id:"monica-maternidade",title:"Mônica — Maternidade",author:"Mauricio de Sousa",translator:"",publisher:"",pages:null,category:"Quadrinhos e educação",file:"./livros/outros/monica_maternidade.pdf",description:"Material educativo em quadrinhos sobre maternidade."},
 {id:"monica-trabalho-infantil",title:"Mônica — Trabalho Infantil",author:"Mauricio de Sousa",translator:"",publisher:"",pages:null,category:"Quadrinhos e educação",file:"./livros/outros/monica_trabalho_infantil.pdf",description:"Material educativo em quadrinhos sobre prevenção e enfrentamento do trabalho infantil."}
];
// Classificação editorial por faixa de público; os demais títulos ficam na coleção adulta.
const infantBookIds=new Set(["cartel-da-limonada-turma-monica","desejo-do-papai-noel","o-menino-maluquinho","o-pinheiro-de-natal","os-presentes-do-rato-noe","turma-da-monica-cuidando-do-mundo","monica-estatuto","monica-maternidade","monica-trabalho-infantil","maluquinhos-contra-dengue-vol-2","monica-acessibilidade","monica-agua-boa","monica-e-mp","as-tiras-da-mafalda-1-parte","direitos-humanos-ziraldo","alice-pais-das-maravilhas","vendedora-fosforos","o-pequeno-principe","o-macaco-o-lobo-e-a-raposa","o-cervo-e-o-cavalo","o-lobo-e-a-raposa-o-covil-cobicado","o-leao-e-os-animais-a-pergunta-do-rei","fabulas-de-esopo","anne-de-green-gables","a-arvore-de-natal","o-pequeno-lorde","o-vento-nos-salgueiros","papai-pernilongo","beleza-negra","livro-de-cordel-ludocriarte","um-castelo-bem-assombrado","o-caminhante-e-a-espada","tarzan-dos-macacos"]);
books.forEach(book=>{book.audience=infantBookIds.has(book.id)?"Infantil e juvenil":"Adulto";book.coverImage="./assets/capas/"+book.id+".webp";});
// Capas de referência pesquisadas para os dois diálogos de Platão sem capa visível.
const researchedCovers={
 "teeteto":"https://martinsfontespaulista.vteximg.com.br/arquivos/ids/1679248-1000-1000/1127896.jpg?v=638732512407930000",
 "filebo-platao":"https://static.wixstatic.com/media/985f83_3a50c35b613d42ef963590bdb2c188c8~mv2.jpg",
 "pai-rico-pai-pobre":"https://americanas.vtexassets.com/arquivos/ids/30571032/132341907_1SZ.jpg?v=638984724845830000"
};
books.forEach(book=>{if(researchedCovers[book.id])book.coverImage=researchedCovers[book.id];});
// Proteção: remove entradas vazias/inválidas antes de qualquer renderização.
for(let i=books.length-1;i>=0;i--){if(!books[i]||typeof books[i].id!=="string"||!books[i].id.trim())books.splice(i,1);}
const root=document.getElementById("root");
document.body.classList.add("dgm-library");
root.innerHTML=`
<div class="lib-shell">
 <header class="lib-header"><div class="lib-wrap lib-top">
  <a class="lib-brand" href="#"><span class="lib-mark">JF</span><span><strong>JF CONHECIMENTO E PODER</strong><small>Conhecimento sem limites</small></span></a>
  <label class="lib-search" aria-label="Pesquisar no catálogo"><span>⌕</span><input id="bookSearch" type="search" placeholder="Buscar livro ou autor..." aria-label="Buscar livros"></label>
  <div class="lib-nav">Biblioteca digital · leitura online</div>
 </div></header>
 <section class="lib-hero lib-wrap">
  <div class="lib-kicker">Sua biblioteca digital</div>
  <h1>Descubra. Aprenda. <span>Leia.</span></h1>
  <p>Uma coleção de livros para explorar novas ideias, ampliar conhecimentos e aproveitar a leitura em qualquer dispositivo.</p>
  <div class="lib-stats"><span class="lib-stat"><b id="bookTotal">02</b> livros disponíveis</span><span class="lib-stat"><b>100%</b> leitura online</span><span class="lib-stat"><b>24h</b> acesso à biblioteca</span></div>
  <section class="lib-featured" aria-label="Livros em destaque">
   <div class="lib-featured-copy"><span class="lib-kicker">Em destaque</span><h2>Ideias que <span>transformam</span></h2><p>Explore grandes obras e descubra novas perspectivas.</p></div>
   <div class="lib-book-orbit" id="featuredBooks">
    <button class="lib-featured-book book-left" data-featured="0" aria-label="Abrir livro em destaque"><span class="lib-featured-cover" id="featuredCover0"></span><span class="lib-featured-caption"><b></b><small></small></span></button>
    <button class="lib-featured-book book-center" data-featured="1" aria-label="Abrir livro em destaque"><span class="lib-featured-cover" id="featuredCover1"></span><span class="lib-featured-caption"><b></b><small></small></span></button>
    <button class="lib-featured-book book-right" data-featured="2" aria-label="Abrir livro em destaque"><span class="lib-featured-cover" id="featuredCover2"></span><span class="lib-featured-caption"><b></b><small></small></span></button>
    <div class="lib-featured-dots" aria-hidden="true"></div>
   </div>
  </section>
 </section>
 <main class="lib-catalog lib-wrap">
   <canvas class="lib-letter-rain" id="libLetterRain" aria-hidden="true"></canvas>
  <div class="lib-section-head"><div><div class="lib-kicker">Explore a coleção</div><h2>Catálogo de livros</h2><p>Selecione uma capa para conhecer a obra e começar a leitura.</p></div>
   </div>
  <div class="lib-filters" aria-label="Filtros do catálogo">
   <label class="lib-filter-field"><span>Público</span><select id="audienceFilter" aria-label="Filtrar por público"><option value="">Adulto e infantil</option><option value="Infantil e juvenil">Infantil e juvenil</option><option value="Adulto">Adulto</option></select></label>
   <label class="lib-filter-field"><span>Categoria</span><select id="categoryFilter" aria-label="Filtrar por categoria"><option value="">Todas as categorias</option></select></label>
   <label class="lib-filter-field"><span>Autor</span><select id="authorFilter" aria-label="Filtrar por autor"><option value="">Todos os autores</option></select></label>
   <div class="lib-filter-count" id="catalogCount" aria-live="polite"></div>
  </div>
  <div id="bookGrid"></div>
 </main>
 <footer class="lib-footer"><div class="lib-wrap">JF Conhecimento e Poder · Um espaço para leitura, conhecimento e novas descobertas.</div></footer>
</div>
<div class="lib-modal" id="bookModal" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
 <div class="lib-dialog"><button class="lib-close" id="closeModal" aria-label="Fechar">×</button>
  <div class="lib-dialog-grid"><div class="lib-dialog-cover" id="modalCover"></div><div class="lib-dialog-copy">
   <span class="lib-tag" id="modalCategory"></span><h2 id="modalTitle"></h2><div class="byline" id="modalAuthor"></div><p id="modalDescription"></p>
   <div class="lib-meta" id="modalMeta"></div><div class="lib-actions"><button class="lib-btn primary" id="readBook">▶ &nbsp; Começar a leitura</button><button class="lib-btn" id="openPdf">Ver PDF original</button></div>
  </div></div>
 </div>
</div>
<section class="lib-reader" id="reader" data-theme="dark" aria-label="Leitor de livros">
 <button id="readerClose" class="reader-exit" type="button" aria-label="Voltar à biblioteca" title="Voltar à biblioteca">×</button>
 <div class="reader-zoom-controls" role="group" aria-label="Zoom da leitura"><button id="readerZoomOut" type="button" aria-label="Diminuir zoom" title="Diminuir zoom">−</button><span id="readerZoomValue">100%</span><button id="readerZoomIn" type="button" aria-label="Aumentar zoom" title="Aumentar zoom">+</button></div>
 <div class="reader-bar">
  <div class="reader-title" id="readerTitle">Leitor</div>
  <div class="reader-tools">
   <button id="readerOriginalPdf">Ver PDF original</button>
   <button id="fontDown" aria-label="Diminuir fonte">A−</button><button id="fontUp" aria-label="Aumentar fonte">A+</button>
   <button id="themeLight">Claro</button><button id="themeSepia">Sépia</button><button id="themeDark">Escuro</button>
   <input id="readerSearchInput" type="search" placeholder="Buscar no livro..." aria-label="Buscar texto no livro"><button id="readerSearchBtn">Buscar</button>
  </div>
 </div>
 <div class="reader-progress"><span id="readerProgress"></span></div>
 <div class="reader-stage" id="readerStage"><div class="reader-loading" id="readerLoading">Preparando texto para leitura...</div><article class="reader-ebook" id="readerEbook"></article></div>
 <div class="reader-status" id="readerStatus">Leitura confortável em qualquer tela.</div>
</section>`;

// Fundo animado de letras: substitui a imagem decorativa do catálogo.
(function setupLetterRain(){
 const canvas=document.getElementById("libLetterRain");
 const section=canvas&&canvas.parentElement;
 if(!canvas||!section)return;
 const ctx=canvas.getContext("2d",{alpha:true});
 if(!ctx)return;
 const reduced=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
 const chars="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789ÁÀÂÃÉÊÍÓÔÕÚÇ+-=*&%#@";
 let width=0,height=0,dpr=1,particles=[],raf=0,last=0;
 const mobile=()=>window.innerWidth<650;
 function resize(){
  const rect=section.getBoundingClientRect();
  width=Math.max(1,Math.round(rect.width));
  height=Math.max(1,Math.round(rect.height));
  dpr=Math.min(window.devicePixelRatio||1,1.5);
  canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);
  canvas.style.width=width+"px";canvas.style.height=height+"px";
  ctx.setTransform(dpr,0,0,dpr,0,0);
  const count=reduced?0:Math.min(mobile()?520:1400,Math.max(mobile()?360:900,Math.round(width/(mobile()?0.95:.72))));
  particles=Array.from({length:count},(_,i)=>({
   x:Math.random()*width,
   y:Math.random()*height,
   size:7+Math.pow(Math.random(),.72)*(mobile()?18:27),
   speed:.85+Math.random()*2.65,
   drift:(Math.random()-.5)*.9,
   char:chars[Math.floor(Math.random()*chars.length)],
   alpha:.38+Math.random()*.52,
   angle:(Math.random()-.5)*.5,
   spin:(Math.random()-.5)*.012
  }));
  draw(0);
 }
 function draw(time){
  ctx.clearRect(0,0,width,height);
  for(const p of particles){
   // Chuva intensa distribuída por toda a largura, com tamanhos variados.
   const visibility=Math.min(.9,p.alpha);
   ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.angle);
   ctx.font="serif "+p.size+"px Georgia,serif";
   ctx.fillStyle="rgba(245,245,245,"+visibility+")";
   ctx.fillText(p.char,0,0);ctx.restore();
   if(time){
    p.y+=p.speed*90*(mobile()?1.12:1);
    p.x+=p.drift;
    p.angle+=p.spin;
    if(p.y>height+30){p.y=-20-Math.random()*100;p.x=Math.random()*width;p.char=chars[Math.floor(Math.random()*chars.length)];p.size=7+Math.pow(Math.random(),.72)*(mobile()?18:27);p.speed=.85+Math.random()*2.65;}
    if(p.x>width+25)p.x=-20;if(p.x< -25)p.x=width+20;
    if(p.x< -20)p.x=width*.6+Math.random()*width*.4;
   }
  }
 }
 function animate(time){
  if(document.hidden){raf=0;return;}
  if(time-last>16){draw(time);last=time;}
  raf=requestAnimationFrame(animate);
 }
 resize();
 if(!reduced){raf=requestAnimationFrame(animate);}
 if("ResizeObserver" in window){new ResizeObserver(resize).observe(section);}
 else window.addEventListener("resize",resize,{passive:true});
 document.addEventListener("visibilitychange",()=>{
  if(document.hidden){if(raf)cancelAnimationFrame(raf);raf=0;}
  else if(!reduced&&!raf){last=0;raf=requestAnimationFrame(animate);}
 });
})(); 

// Ativa o comportamento depois que o cabeçalho foi criado em root.innerHTML.
const siteHeader=root.querySelector(".lib-header");
if(siteHeader){
 let lastScrollY=window.scrollY || document.documentElement.scrollTop || 0;
 let headerTicking=false;
 const handleHeaderScroll=()=>{
  const currentY=window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0;
  if(currentY<80){siteHeader.classList.remove("is-hidden");}
  else if(currentY>lastScrollY+2){siteHeader.classList.add("is-hidden");}
  else if(currentY<lastScrollY-2){siteHeader.classList.remove("is-hidden");}
  lastScrollY=currentY;
  headerTicking=false;
 };
 const onHeaderScroll=()=>{
  if(!headerTicking){window.requestAnimationFrame(handleHeaderScroll);headerTicking=true;}
 };
 window.addEventListener("scroll",onHeaderScroll,{passive:true});
 document.addEventListener("scroll",onHeaderScroll,{passive:true,capture:true});
}
const grid=document.getElementById("bookGrid");
let pdfjs=null,currentBook=null,pdfDoc=null,pageNum=1,scale=1,readerZoom=1,renderTask=null,pageObserver=null,renderedPages=new Set(),pageTextCache=new Map(),readerSearchMatches=[];
const $=id=>document.getElementById(id);
function cardMarkup(b){return `<article class="lib-card" data-book="${b.id}" tabindex="0" role="button" aria-label="Ver detalhes de ${b.title}">
 <div class="lib-cover" id="cover-${b.id}"><div class="lib-cover-placeholder"><span class="ornament">✦</span><strong>${b.title}</strong><small>${b.author}</small></div></div>
 <div class="lib-card-body"><span class="lib-tag">${b.category}</span><span class="lib-audience-tag">${b.audience}</span><h3>${b.title}</h3><div class="lib-author">${b.author}</div><div class="lib-card-foot"><span>${b.pages?b.pages+" páginas":"PDF disponível"}</span><span class="lib-open-label">Ver livro ↗</span></div></div></article>`}
function setupCatalogFilters(){
 const categories=[...new Set(books.map(b=>b.category).filter(Boolean))].sort((a,b)=>a.localeCompare(b,"pt-BR"));
 const authors=[...new Set(books.map(b=>b.author).filter(Boolean))].sort((a,b)=>a.localeCompare(b,"pt-BR"));
 categories.forEach(value=>{const option=document.createElement("option");option.value=value;option.textContent=value;$("categoryFilter").appendChild(option)});
 authors.forEach(value=>{const option=document.createElement("option");option.value=value;option.textContent=value;$("authorFilter").appendChild(option)});
 $("audienceFilter").addEventListener("change",()=>renderGrid($("bookSearch").value));
 $("categoryFilter").addEventListener("change",()=>renderGrid($("bookSearch").value));
 $("authorFilter").addEventListener("change",()=>renderGrid($("bookSearch").value));
}
function renderGrid(filter="",requestedPage=1){
 const q=filter.trim().toLocaleLowerCase("pt-BR");
 const audience=$("audienceFilter").value;
 const category=$("categoryFilter").value;
 const author=$("authorFilter").value;
 const list=books.filter(b=>(!audience||b.audience===audience)&&(!category||b.category===category)&&(!author||b.author===author)&&(b.title+" "+b.author+" "+b.category+" "+b.audience).toLocaleLowerCase("pt-BR").includes(q)).sort((a,b)=>a.title.localeCompare(b.title,"pt-BR",{sensitivity:"base",numeric:true}));
 const pageSize=20,totalPages=Math.max(1,Math.ceil(list.length/pageSize));
 const page=Math.min(Math.max(1,Number(requestedPage)||1),totalPages);
 const startIndex=(page-1)*pageSize,pageBooks=list.slice(startIndex,startIndex+pageSize);
 $("catalogCount").textContent=list.length?("Mostrando "+(startIndex+1)+"–"+Math.min(startIndex+pageSize,list.length)+" de "+list.length+" livros"):"0 livros encontrados";
 if(!list.length){grid.innerHTML='<div class="lib-empty">Nenhum livro encontrado com esses filtros.</div>';return}
 const pagination=totalPages>1?'<nav class="lib-pagination" aria-label="Paginação do catálogo"><button type="button" data-page="'+(page-1)+'" '+(page===1?'disabled':'')+'>‹ Anterior</button><span>Página <strong>'+page+'</strong> de '+totalPages+'</span><button type="button" data-page="'+(page+1)+'" '+(page===totalPages?'disabled':'')+'>Próxima ›</button></nav>':'';
 grid.innerHTML='<div class="lib-grid lib-grid-all">'+pageBooks.map(cardMarkup).join("")+'</div>'+pagination;
 grid.querySelectorAll(".lib-pagination button").forEach(button=>button.addEventListener("click",()=>{renderGrid($("bookSearch").value,Number(button.dataset.page));$("libLetterRain")?.scrollIntoView({behavior:"smooth",block:"start"});}));
 pageBooks.forEach(b=>{const el=document.querySelector('[data-book="'+b.id+'"]');if(!el)return;el.addEventListener("click",()=>showDetails(b));el.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();showDetails(b)}});scheduleCover(b,$("cover-"+b.id));});
}
async function getPdfJs(){if(pdfjs)return pdfjs;pdfjs=await import("https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.min.mjs");pdfjs.GlobalWorkerOptions.workerSrc="https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.worker.min.mjs";return pdfjs}
async function loadDocument(b){const lib=await getPdfJs();return lib.getDocument({url:b.file,disableAutoFetch:false,disableStream:false,disableRange:false,rangeChunkSize:65536}).promise}
const coverQueue=[];let coverWorkers=0;const queuedCoverElements=new WeakSet();
const coverObserver=("IntersectionObserver" in window)?new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){coverObserver.unobserve(entry.target);const book=books.find(item=>item&&item.id===entry.target.dataset.bookId);if(book)enqueueCover(book,entry.target);}});},{rootMargin:"180px 0px"}):null;
function scheduleCover(book,container){
 if(!book||!book.id||!container)return;
 container.dataset.bookId=book.id;
 if(book.id==="filebo-platao"||book.id==="teeteto"){renderCover(book,container);return;}
 if(coverObserver)coverObserver.observe(container);else enqueueCover(book,container);
}
function enqueueCover(book,container){
 if(!container||queuedCoverElements.has(container))return;
 queuedCoverElements.add(container);coverQueue.push({book,container});processCoverQueue();
}
function processCoverQueue(){
 while(coverWorkers<1&&coverQueue.length){
  const item=coverQueue.shift();coverWorkers++;
  renderCover(item.book,item.container).finally(()=>{coverWorkers--;processCoverQueue();});
 }
}
const coverArtworkCache=new Map();
function rememberCoverArtwork(book,container){
 const artwork=container&&container.firstElementChild;
 if(!book||!book.id||!artwork)return;
 coverArtworkCache.delete(book.id);coverArtworkCache.set(book.id,artwork.cloneNode(true));
 while(coverArtworkCache.size>24)coverArtworkCache.delete(coverArtworkCache.keys().next().value);
}
async function renderCover(b,container){
 if(!b||!b.id||!container)return;
 const cached=coverArtworkCache.get(b.id);
 if(cached){container.replaceChildren(cached.cloneNode(true));container.dataset.coverState="ready";return;}
 if(b.coverImage){
  const image=document.createElement("img");
  image.src=b.coverImage;image.alt="Capa de "+(b.title||"livro");image.decoding="async";image.loading="lazy";
  image.style.cssText="height:100%;width:auto;max-width:100%;object-fit:contain;position:relative;z-index:1;box-shadow:0 14px 35px rgba(0,0,0,.5)";
  image.addEventListener("load",()=>{if(container.isConnected){container.dataset.coverState="ready";rememberCoverArtwork(b,container)}},{once:true});
  image.addEventListener("error",()=>{if(container.isConnected){delete b.coverImage;renderCover(b,container)}},{once:true});
  container.replaceChildren(image);return;
 }
 if(b.id==="filebo-platao"){
  container.innerHTML='<div class="lib-filebo-cover" role="img" aria-label="Capa ilustrada de Filebo, de Platão"><div class="filebo-frame"><span class="filebo-kicker">DIÁLOGOS DE PLATÃO</span><div class="filebo-emblem"><span></span><i></i><b></b></div><strong>FILEBO</strong><small>O prazer, a vida boa</small><div class="filebo-rule"></div><em>PLATÃO</em></div></div>';
  rememberCoverArtwork(b,container);return;
 }
 if(b.id==="teeteto"){
  container.innerHTML='<div class="lib-teeteto-cover" role="img" aria-label="Capa ilustrada de Teeteto, de Platão"><div class="teeteto-frame"><span class="teeteto-kicker">DIÁLOGOS DE PLATÃO</span><div class="teeteto-symbol"><span></span><i></i><b></b></div><strong>TEETETO</strong><small>Sobre o conhecimento</small><div class="teeteto-rule"></div><em>PLATÃO</em></div></div>';
  rememberCoverArtwork(b,container);return;
 }
 let doc=null,page=null;
try{
 if(!container.isConnected)return;
 const docLib=await getPdfJs();
 doc=await docLib.getDocument({url:b.file,disableAutoFetch:false,disableStream:false,disableRange:false,rangeChunkSize:65536}).promise;
 if(!container.isConnected)return;
 page=await doc.getPage(1);
 const viewport=page.getViewport({scale:1});
 const maxW=container.clientWidth||220,maxH=container.clientHeight||290;
 const factor=Math.min((maxW-24)/viewport.width,(maxH-24)/viewport.height,1);
 const dpr=1;
 const v=page.getViewport({scale:factor*dpr});
 const canvas=document.createElement("canvas");
 canvas.width=Math.ceil(v.width);canvas.height=Math.ceil(v.height);
 canvas.style.width=(v.width/dpr)+"px";canvas.style.height=(v.height/dpr)+"px";
 const context=canvas.getContext("2d",{alpha:false});
 if(!context)throw new Error("Canvas indisponível neste navegador.");
 await page.render({canvasContext:context,viewport:v}).promise;
 if(container.isConnected){container.replaceChildren(canvas);container.dataset.coverState="ready";rememberCoverArtwork(b,container);}
 page.cleanup();
}catch(err){
 if(container.isConnected){
  container.dataset.coverState="failed";
  container.innerHTML='<div class="lib-cover-placeholder"><span class="ornament">✦</span><strong>'+escapeHtml(b.title||"Livro")+'</strong><small>'+escapeHtml(b.author||"Capa indisponível")+"</small></div>";
 }
 console.warn("Não foi possível renderizar a capa:",b.file,err);
}finally{
 if(doc){try{await doc.destroy();}catch(cleanupError){}}
}}
function showDetails(b){const modal=$("bookModal");if(!modal)return;currentBook=b;$("modalTitle").textContent=b.title;$("modalAuthor").textContent="Por "+b.author;$("modalDescription").textContent=b.description;$("modalCategory").textContent=b.category;$("modalMeta").innerHTML=[b.translator,b.publisher,b.pages?b.pages+" páginas":"Documento PDF"].filter(Boolean).map(x=>"<span>"+escapeHtml(x)+"</span>").join("");$("modalCover").innerHTML="";const placeholder=document.createElement("div");placeholder.className="lib-cover-placeholder";placeholder.innerHTML='<span class="ornament">✦</span><strong>'+escapeHtml(b.title)+'</strong><small>'+escapeHtml(b.author)+'</small>';$("modalCover").appendChild(placeholder);renderCover(b,$("modalCover"));modal.classList.add("is-open");document.body.style.overflow="hidden"}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function closeDetails(){const modal=$("bookModal");if(modal)modal.classList.remove("is-open");document.body.style.overflow=""}
function organizePdfText(content){
 const items=(content.items||[]).filter(item=>typeof item.str==="string"&&item.str.length>0&&item.transform);
 if(!items.length)return [];
 const positioned=items.map(item=>{
  const fontSize=Math.max(6,Math.hypot(item.transform[2]||0,item.transform[3]||0)||Math.abs(item.transform[3])||10);
  return {text:item.str,x:item.transform[4],y:item.transform[5],width:item.width||0,height:fontSize,fontSize,hasEOL:!!item.hasEOL};
 });
 positioned.sort((a,b)=>b.y-a.y||a.x-b.x);
 const lines=[];
 for(const item of positioned){
  let line=lines.find(candidate=>Math.abs(candidate.y-item.y)<=Math.max(2,item.height*.22));
  if(!line|| (line.items.length&&line.items[line.items.length-1].hasEOL)){
   line={y:item.y,height:item.height,items:[]};lines.push(line);
  }
  line.items.push(item);line.height=Math.max(line.height,item.height);
 }
 lines.sort((a,b)=>b.y-a.y);
 const cleanLines=lines.map(line=>{
  line.items.sort((a,b)=>a.x-b.x);
  let text="",previous=null;
  for(const item of line.items){
   const part=item.text;
   if(previous&&text&&!/\\s$/.test(text)&&!/^\\s/.test(part)){
    const gap=item.x-(previous.x+previous.width);
    const threshold=Math.max(.65,Math.min(previous.fontSize,item.fontSize)*.19);
    if(gap>threshold)text+=" ";
   }
   text+=part;
   previous=item;
  }
  return {text:text.replace(/[\\t\\u00a0]+/g," ").replace(/ {2,}/g," ").trim(),y:line.y,height:line.height};
 }).filter(line=>line.text);
 const paragraphs=[];let buffer="",last=null;
 for(const line of cleanLines){
  if(last){
   const gap=last.y-line.y;
   const lineHeight=Math.max(last.height,line.height,8);
   const newParagraph=gap>lineHeight*1.55;
   if(newParagraph&&buffer.trim()){paragraphs.push(buffer.trim());buffer="";}
   else if(buffer&&!/[\\-–]$/.test(buffer)){buffer+=" ";}
   else if(buffer.endsWith("-")){buffer=buffer.slice(0,-1);}
  }
  buffer+=line.text;
  last=line;
 }
 if(buffer.trim())paragraphs.push(buffer.trim());
 return paragraphs.map(p=>p.replace(/\\s+/g," ").replace(/\\s+([,.;:!?])/g,"$1").trim()).filter(Boolean);
}
function extractedTextLooksReadable(pages){
 const text=pages.map(page=>page.paragraphs.join(" ")).join(" ").trim();
 if(text.length<1800)return false;
 const letters=(text.match(/[\\p{L}]/gu)||[]).length;
 const words=text.match(/[\\p{L}]{2,}/gu)||[];
 const vowels=(text.match(/[aeiouáéíóúâêôãõ]/gi)||[]).length;
 const strange=(text.match(/[\\uE000-\\uF8FF\\uFFFD]/g)||[]).length;
 return letters/text.length>.58&&words.length>260&&vowels/Math.max(1,letters)>.19&&strange<Math.max(4,text.length*.001);
}
function renderReflowedBook(pages){
 const article=$("readerEbook");
 article.innerHTML="";
 pages.forEach((page,index)=>{
  if(!page.paragraphs.length)return;
  const section=document.createElement("section");
  section.className="ebook-source-page reflow-page";
  section.dataset.page=String(page.page);
  section.id="ebook-page-"+page.page;
  page.paragraphs.forEach((paragraph,paragraphIndex)=>{
   const heading=/^(cap[ií]tulo|parte|introdu[cç][aã]o|pref[aá]cio|conclus[aã]o|ap[eê]ndice|ep[ií]logo|pr[oó]logo)\\b/i.test(paragraph)||(paragraph.length<92&&paragraph===paragraph.toLocaleUpperCase("pt-BR")&&/[A-ZÁÀÂÃÉÊÍÓÔÕÚÇ]/.test(paragraph));
   const node=document.createElement(heading?"h2":"p");
   node.textContent=paragraph;
   if(heading)node.className="reflow-heading";
   section.appendChild(node);
  });
  article.appendChild(section);
 });
}
async function openReader(b){
 currentBook=b;
 readerZoom=window.matchMedia("(max-width: 650px)").matches?1:2;
 $("readerZoomValue").textContent=Math.round(readerZoom*100)+"%";
 $("readerEbook").style.setProperty("--reading-size",(21*readerZoom)+"px");
 closeDetails();
 const reader=$("reader");
 if(!reader){console.error("Leitor não encontrado no HTML.");return;}
 reader.classList.add("is-open");
 document.body.style.overflow="hidden";
 if(reader.requestFullscreen){reader.requestFullscreen().catch(()=>{});}
 $("readerTitle").textContent=b.title;
 $("readerLoading").hidden=false;
 $("readerLoading").textContent="Extraindo e organizando o texto para leitura...";
 $("readerEbook").innerHTML="";
 $("readerStatus").textContent="Preparando o livro para leitura.";
 pageNum=1;
 try{
  pdfDoc=await loadDocument(b);
  const saved=Number(localStorage.getItem("dgm-reading-"+b.id)||1);
  if(b.id==="psicologia-financeira"){
   const extractedPages=[];
   const extractBatchSize=8;
   for(let start=1;start<=pdfDoc.numPages;start+=extractBatchSize){
    const batch=await Promise.all(Array.from({length:Math.min(extractBatchSize,pdfDoc.numPages-start+1)},async(_,index)=>{
     const n=start+index;
     const page=await pdfDoc.getPage(n);
     const content=await page.getTextContent();
     const result={page:n,paragraphs:organizePdfText(content)};
     page.cleanup();
     return result;
    }));
    extractedPages.push(...batch);
    $("readerLoading").textContent="Preparando leitura adaptável... "+Math.min(start+extractBatchSize-1,pdfDoc.numPages)+" de "+pdfDoc.numPages+" páginas";
   }
   if(extractedTextLooksReadable(extractedPages)){
    reader.classList.add("is-reflowable");
    renderReflowedBook(extractedPages);
    $("readerLoading").hidden=true;
    $("readerStatus").textContent="Leitura adaptável · texto extraído do PDF · "+pdfDoc.numPages+" páginas de origem. Confira o conteúdo com o PDF original.";
    const target=$("ebook-page-"+saved);
    if(target)target.scrollIntoView({block:"start"});
    updateEbookProgress();
    return;
   }
   $("readerStatus").textContent="A extração automática encontrou texto insuficiente ou possivelmente embaralhado. Mantivemos a leitura fiel ao PDF original para não exibir conteúdo incorreto.";
  }
  reader.classList.remove("is-reflowable");
  const pages=[];
  const metadataBatchSize=12;
  for(let start=1;start<=pdfDoc.numPages;start+=metadataBatchSize){
   const batch=await Promise.all(Array.from({length:Math.min(metadataBatchSize,pdfDoc.numPages-start+1)},async(_,index)=>{
    const n=start+index;
    const page=await pdfDoc.getPage(n);
    const viewport=page.getViewport({scale:1});
    const metadata={page:n,width:viewport.width,height:viewport.height};
    page.cleanup();
    return metadata;
   }));
   pages.push(...batch);
   $("readerLoading").textContent="Preparando páginas do livro... "+Math.min(start+metadataBatchSize-1,pdfDoc.numPages)+" de "+pdfDoc.numPages;
  }
  $("readerEbook").innerHTML=pages.map(p=>'<section class="ebook-source-page original-pdf-page" id="ebook-page-'+p.page+'" data-page="'+p.page+'"><canvas class="original-pdf-canvas" aria-label="Página '+p.page+' do documento original"></canvas></section>').join("");
  $("readerLoading").hidden=true;
  const renderOriginalPage=async p=>{
   const wrap=$("ebook-page-"+p.page);
   if(!wrap||wrap.dataset.rendered==="yes")return;
   wrap.dataset.rendered="yes";
   try{
    const page=await pdfDoc.getPage(p.page);
    const available=Math.max(280,$("readerStage").clientWidth-32);
    const fit=Math.min(available/p.width,1.6)*readerZoom;
    const dpr=Math.min(window.devicePixelRatio||1,2);
    const viewport=page.getViewport({scale:fit*dpr});
    const canvas=wrap.querySelector("canvas");
    canvas.width=Math.ceil(viewport.width);
    canvas.height=Math.ceil(viewport.height);
    canvas.style.width=(viewport.width/dpr)+"px";
    canvas.style.height=(viewport.height/dpr)+"px";
    await page.render({canvasContext:canvas.getContext("2d",{alpha:false}),viewport}).promise;
   }catch(err){wrap.dataset.rendered="";console.error("Falha ao renderizar página original",p.page,err);}
  };
  const stage=$("readerStage");
  const renderVisible=async()=>{
   const top=stage.scrollTop;
   const bottom=top+stage.clientHeight;
   const visiblePages=[];
   for(const p of pages){
    const el=$("ebook-page-"+p.page);
    if(el&&el.offsetTop<bottom+stage.clientHeight*1.5&&el.offsetTop+el.offsetHeight>top-stage.clientHeight*1.5)visiblePages.push(p);
   }
   await Promise.all(visiblePages.map(renderOriginalPage));
   updateEbookProgress();
  };
  pages.forEach(p=>{
   const el=$("ebook-page-"+p.page);
   const baseWidth=Math.min(Math.max(280,stage.clientWidth-32),760);
   const width=baseWidth*readerZoom;
   el.dataset.baseWidth=String(baseWidth);
   el.dataset.ratio=String(p.height/p.width);
   el.style.width=width+"px";
   el.style.minHeight=(width*p.height/p.width)+"px";
  });
  stage.onscroll=()=>{renderVisible();};
  await renderVisible();
  if(saved>1){
   const target=$("ebook-page-"+saved);
   if(target){target.scrollIntoView({block:"start"});await renderVisible();}
  }
  if(b.id!=="psicologia-financeira")$("readerStatus").textContent="PDF original · "+pdfDoc.numPages+" páginas · conteúdo e diagramação preservados.";
  updateEbookProgress();
 }catch(err){
  $("readerLoading").hidden=false;
  $("readerLoading").textContent="Não foi possível abrir o PDF original. Confira se o arquivo está disponível na pasta livros/.";
  $("readerStatus").textContent="Falha ao abrir o documento.";
  console.error(err);
 }
}
function setReaderZoom(nextZoom){
 readerZoom=Math.max(.7,Math.min(3,Math.round(nextZoom*10)/10));
 $("readerZoomValue").textContent=Math.round(readerZoom*100)+"%";
 const stage=$("readerStage");
 [...$("readerEbook").querySelectorAll(".original-pdf-page")].forEach(el=>{
  const base=Number(el.dataset.baseWidth)||Math.min(Math.max(280,stage.clientWidth-32),760);
  const ratio=Number(el.dataset.ratio)||1.414;
  const width=base*readerZoom;
  el.style.width=width+"px";
  el.style.minHeight=(width*ratio)+"px";
  el.dataset.rendered="";
  const canvas=el.querySelector("canvas");
  if(canvas){canvas.width=0;canvas.height=0;canvas.style.width="";canvas.style.height="";}
 });
 if($( "reader" ).classList.contains("is-reflowable")){
  $("readerEbook").style.setProperty("--reading-size",(21*readerZoom)+"px");
 }
 stage.dispatchEvent(new Event("scroll"));
}
function setReaderFont(size){const safe=Math.max(15,Math.min(30,size));$("readerEbook").style.setProperty("--reading-size",safe+"px");localStorage.setItem("dgm-font-size",String(safe))}
function setReaderTheme(theme){$("reader").dataset.theme=theme;localStorage.setItem("dgm-reading-theme",theme)}
function updateEbookProgress(){
 const stage=$("readerStage"),sections=[...$("readerEbook").querySelectorAll(".ebook-source-page")];if(!sections.length)return;
 const top=stage.scrollTop+stage.clientHeight*.25;let current=sections[0];
 for(const section of sections){if(section.offsetTop<=top)current=section;else break}
 pageNum=Number(current.dataset.page)||1;localStorage.setItem("dgm-reading-"+currentBook.id,String(pageNum));
 const total=pdfDoc?.numPages||sections.length;$("readerProgress").style.width=Math.min(100,pageNum/total*100)+"%";
}
async function buildReaderPages(){
 if(pageObserver)pageObserver.disconnect();
 const pages=$("readerPages");pages.innerHTML="";
 const stageWidth=Math.max(280,$("readerStage").clientWidth-42);
 for(let n=1;n<=pdfDoc.numPages;n++){
  const page=await pdfDoc.getPage(n);const base=page.getViewport({scale:1});
  const fit=Math.min(stageWidth/base.width,1.35)*scale;const cssWidth=Math.round(base.width*fit),cssHeight=Math.round(base.height*fit);
  const wrap=document.createElement("div");wrap.className="reader-page";wrap.dataset.page=String(n);
  wrap.style.width=cssWidth+"px";wrap.style.height=cssHeight+"px";
  const label=document.createElement("span");label.className="reader-page-number";label.textContent="Página "+n;wrap.appendChild(label);
  pages.appendChild(wrap);
 }
 pageObserver=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
   if(entry.isIntersecting){const n=Number(entry.target.dataset.page);renderReaderPage(n,entry.target);if(entry.intersectionRatio>.35){pageNum=n;updateReaderControls()}}
  });
 },{root:$("readerStage"),rootMargin:"900px 0px",threshold:[0,.15,.35,.6]});
 document.querySelectorAll(".reader-page").forEach(el=>pageObserver.observe(el));
}
async function renderReaderPage(n,wrap){
 if(renderedPages.has(n)||!pdfDoc)return;
 renderedPages.add(n);
 try{
  const page=await pdfDoc.getPage(n);const available=Math.max(260,$("readerStage").clientWidth-42);
  const base=page.getViewport({scale:1});const fit=Math.min(available/base.width,1.35)*scale;
  const dpr=Math.min(window.devicePixelRatio||1,2);const viewport=page.getViewport({scale:fit*dpr});
  const canvas=document.createElement("canvas");canvas.width=Math.ceil(viewport.width);canvas.height=Math.ceil(viewport.height);
  canvas.style.width="100%";canvas.style.height="100%";
  const label=wrap.querySelector(".reader-page-number");wrap.insertBefore(canvas,label);
  await page.render({canvasContext:canvas.getContext("2d",{alpha:false}),viewport}).promise;
 }catch(err){renderedPages.delete(n);console.error("Erro ao renderizar página "+n,err)}
}
function updateReaderControls(){
 if(!pdfDoc)return;
 $("pageCount").textContent=pageNum+" / "+pdfDoc.numPages;
 $("readerPageInput").value=pageNum;$("readerPageInput").max=pdfDoc.numPages;
 $("prevPage").disabled=pageNum<=1;$("nextPage").disabled=pageNum>=pdfDoc.numPages;
 const pct=pdfDoc.numPages?Math.round(pageNum/pdfDoc.numPages*100):0;$("readerProgress").style.width=pct+"%";
}
async function goToPage(n){
 if(!pdfDoc)return;const target=Math.max(1,Math.min(pdfDoc.numPages,Number(n)||1));const el=document.querySelector('.reader-page[data-page="'+target+'"]');
 if(!el)return;pageNum=target;el.scrollIntoView({behavior:"smooth",block:"start"});await renderReaderPage(target,el);updateReaderControls();
}
async function searchInsideBook(){
 if(!pdfDoc)return;const q=$("readerSearchInput").value.trim().toLocaleLowerCase("pt-BR");
 if(!q){$("readerStatus").textContent="Digite uma palavra ou expressão para pesquisar.";return}
 $("readerStatus").textContent="Pesquisando no texto do livro...";
 const matches=[];
 try{
  for(let n=1;n<=pdfDoc.numPages;n++){
   const page=await pdfDoc.getPage(n);const content=await page.getTextContent();
   const text=content.items.map(item=>item.str||"").join(" ").toLocaleLowerCase("pt-BR");
   if(text.includes(q))matches.push(n);
  }
  readerSearchMatches=matches;
  if(matches.length){await goToPage(matches[0]);$("readerStatus").textContent=matches.length+" página(s) com ocorrência. Primeira ocorrência na página "+matches[0]+"."; }
  else $("readerStatus").textContent="Nenhuma ocorrência encontrada. Alguns PDFs digitalizados como imagem não possuem texto pesquisável.";
 }catch(err){$("readerStatus").textContent="Não foi possível pesquisar neste documento.";console.error(err)}
}
function closeReader(){$("reader").classList.remove("is-reflowable");if(document.fullscreenElement&&document.exitFullscreen)document.exitFullscreen().catch(()=>{});if(pageObserver)pageObserver.disconnect();const reader=$("reader");if(reader)reader.classList.remove("is-open");document.body.style.overflow="";pdfDoc=null;renderedPages.clear();pageTextCache.clear()}
$("bookSearch").addEventListener("input",e=>renderGrid(e.target.value));
$("closeModal").addEventListener("click",closeDetails);$("bookModal").addEventListener("click",e=>{if(e.target===$("bookModal"))closeDetails()});
$("readBook").addEventListener("click",()=>currentBook&&openReader(currentBook));
$("openPdf").addEventListener("click",()=>{if(currentBook)window.open(currentBook.file,"_blank","noopener")});
$("readerClose").addEventListener("click",closeReader);
$("readerZoomOut").addEventListener("click",()=>setReaderZoom(readerZoom-.1));
$("readerZoomIn").addEventListener("click",()=>setReaderZoom(readerZoom+.1));
$("readerOriginalPdf").addEventListener("click",()=>{if(currentBook)window.open(currentBook.file,"_blank","noopener")});
$("readerSearchBtn").addEventListener("click",()=>{const q=$("readerSearchInput").value.trim().toLocaleLowerCase("pt-BR");if(!q)return;const paragraphs=[...$("readerEbook").querySelectorAll("p")];const found=paragraphs.find(p=>p.textContent.toLocaleLowerCase("pt-BR").includes(q));if(found){found.scrollIntoView({behavior:"smooth",block:"center"});$("readerStatus").textContent="Trecho encontrado no livro."}else $("readerStatus").textContent="Nenhuma ocorrência encontrada no texto extraído."});
$("readerSearchInput").addEventListener("keydown",e=>{if(e.key==="Enter")$("readerSearchBtn").click()});
$("fontDown").addEventListener("click",()=>setReaderFont(parseFloat(getComputedStyle($("readerEbook")).fontSize)-1));
$("fontUp").addEventListener("click",()=>setReaderFont(parseFloat(getComputedStyle($("readerEbook")).fontSize)+1));
$("themeLight").addEventListener("click",()=>setReaderTheme("light"));$("themeSepia").addEventListener("click",()=>setReaderTheme("sepia"));$("themeDark").addEventListener("click",()=>setReaderTheme("dark"));
$("readerStage").addEventListener("scroll",updateEbookProgress);
document.addEventListener("keydown",e=>{
 const reader=$("reader");
 if(reader&&reader.classList.contains("is-open")){
  if(e.key==="Escape"){closeReader();return;}
  const target=e.target;
  const typing=target&&(target.isContentEditable||/^(INPUT|TEXTAREA|SELECT|BUTTON)$/.test(target.tagName));
  if(!typing&&(e.key==="ArrowDown"||e.key==="ArrowUp")){
   e.preventDefault();
   const stage=$("readerStage");
   stage.scrollBy({top:e.key==="ArrowDown"?Math.max(90,stage.clientHeight*.22):-Math.max(90,stage.clientHeight*.22),behavior:"smooth"});
  }
 }else if(e.key==="Escape")closeDetails();
});
$("reader").dataset.theme=localStorage.getItem("dgm-reading-theme")||"dark";
// Efeito parallax suave no fundo do catálogo durante a rolagem
$("bookTotal").textContent=String(books.length).padStart(2,"0");
setupCatalogFilters();
renderGrid();
function setupFeaturedBooks(){
 const orbit=$("featuredBooks");
 if(!orbit)return;
 // Cinco destaques; três capas ficam visíveis simultaneamente.
 const featuredIds=["a-volta-ao-mundo","alice-pais-das-maravilhas","psicologia-financeira","o-pequeno-principe","o-principe"];
 const featuredBooks=featuredIds.map(id=>books.find(book=>book&&book.id===id)).filter(Boolean);
 if(!featuredBooks.length)return;
 let start=0,paused=false,timer=null,changing=false;
 const slots=[...orbit.querySelectorAll("[data-featured]")];
 const featuredCoverCache=new Map();
 const dots=orbit.querySelector(".lib-featured-dots");
 if(dots)dots.innerHTML=featuredBooks.map((_,i)=>'<i data-dot="'+i+'"></i>').join("");
 const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
 async function getCoverArtwork(book){
  if(featuredCoverCache.has(book.id))return featuredCoverCache.get(book.id).cloneNode(true);
  const holder=document.createElement("span");
  holder.className="lib-featured-cover";
  await renderCover(book,holder);
  const artwork=holder.firstElementChild;
  if(!artwork)return null;
  featuredCoverCache.set(book.id,artwork.cloneNode(true));
  if(featuredCoverCache.size>featuredBooks.length)featuredCoverCache.delete(featuredCoverCache.keys().next().value);
  return artwork;
 }
 async function showWindow(){
  if(changing)return;
  changing=true;
  const prepared=[];
  for(let index=0;index<slots.length;index++){
   const item=featuredBooks[(start+index)%featuredBooks.length];
   const artwork=await getCoverArtwork(item);
   prepared.push({item,artwork});
  }
  // Só troca o conteúdo depois que as três capas estão prontas: evita flash branco.
  slots.forEach((button,index)=>{
   const {item,artwork}=prepared[index];
   const cover=$("featuredCover"+index);
   const caption=button.querySelector(".lib-featured-caption");
   if(!item||!cover||!caption)return;
   button.dataset.bookId=item.id;
   button.setAttribute("aria-label","Abrir "+item.title+" — "+item.author);
   if(artwork)cover.replaceChildren(artwork);
   caption.innerHTML="<b>"+escapeHtml(item.title)+"</b><small>"+escapeHtml(item.author)+"</small>";
  });
  if(dots)[...dots.children].forEach((dot,i)=>dot.classList.toggle("is-active",i===start));
  orbit.classList.remove("is-transitioning");
  changing=false;
 }
 function schedule(){
  clearInterval(timer);
  timer=setInterval(async()=>{
   if(paused||changing||document.hidden)return;
   orbit.classList.add("is-transitioning");
   await wait(420);
   start=(start+1)%featuredBooks.length;
   await showWindow();
  },15000);
 }
 slots.forEach(button=>button.addEventListener("click",()=>{
  const item=books.find(entry=>entry&&entry.id===button.dataset.bookId);
  if(item)showDetails(item);
 }));
 orbit.addEventListener("mouseenter",()=>{paused=true;});
 orbit.addEventListener("mouseleave",()=>{paused=false;});
 orbit.addEventListener("focusin",()=>{paused=true;});
 orbit.addEventListener("focusout",()=>{paused=false;});
 document.addEventListener("visibilitychange",()=>{if(!document.hidden&&!paused)schedule();});
 showWindow().then(schedule);
}

setupFeaturedBooks();
