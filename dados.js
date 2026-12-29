"use strict";
const AREAS={mat:"Matemática",lin:"Linguagens",nat:"Ciências da Natureza",hum:"Ciências Humanas"};
/* [id, nome, área, {ano: assuntos}] */
const DISCIPLINAS=[
["mat","Matemática","mat",{9:["Operações básicas","Frações","Porcentagem","Razão e proporção","Equações do 1º grau","Equações do 2º grau"],1:["Funções afim","Funções quadráticas","Análise de gráficos"],2:["Geometria plana","Geometria espacial","Probabilidade"],3:["Estatística","Matemática financeira"]}],
["por","Língua Portuguesa e Interpretação","lin",{9:["Interpretação de texto","Gêneros textuais"],1:["Funções da linguagem","Figuras de linguagem"],2:["Variação linguística","Tecnologias da comunicação"],3:["Argumentação"]}],
["gra","Gramática","lin",{9:["Classes de palavras","Sujeito e predicado"],1:["Concordância","Regência e crase"],2:["Pontuação"],3:["Coesão e coerência"]}],
["lit","Literatura","lin",{1:["Trovadorismo ao Arcadismo"],2:["Romantismo e Realismo"],3:["Modernismo brasileiro"]}],
["red","Redação","lin",{9:["O parágrafo"],1:["Texto dissertativo-argumentativo"],2:["Repertório sociocultural"],3:["Proposta de intervenção"]}],
["art","Artes","lin",{9:["Elementos visuais"],1:["História da arte"],3:["Arte contemporânea"]}],
["edf","Educação Física","lin",{9:["Corpo, saúde e cultura"],2:["Esportes e sociedade"]}],
["ing","Inglês","lin",{9:["Estratégias de leitura em inglês"],1:["Tempos verbais"],3:["Inglês no ENEM"]}],
["esp","Espanhol","lin",{9:["Falsos cognatos"],3:["Espanhol no ENEM"]}],
["bio","Biologia","nat",{9:["A célula"],1:["Citologia e metabolismo"],2:["Genética","Fisiologia humana"],3:["Ecologia","Evolução"]}],
["qui","Química","nat",{9:["Matéria e suas transformações"],1:["Tabela periódica e ligações"],2:["Estequiometria","Soluções"],3:["Química orgânica"]}],
["fis","Física","nat",{9:["Grandezas e unidades"],1:["Cinemática","Dinâmica"],2:["Termologia","Óptica e ondas"],3:["Eletricidade"]}],
["hbr","História do Brasil","hum",{9:["Brasil Colônia"],1:["Independência e Império"],2:["Primeira República e Era Vargas"],3:["Ditadura militar e redemocratização"]}],
["hge","História Geral","hum",{9:["Fontes e tempo histórico"],1:["Antiguidade e Idade Média"],2:["Revoluções burguesas"],3:["Guerras mundiais e Guerra Fria"]}],
["geo","Geografia","hum",{9:["Cartografia"],1:["Clima e relevo"],2:["Urbanização e população"],3:["Globalização e meio ambiente"]}],
["fil","Filosofia","hum",{1:["O nascimento da filosofia"],2:["Ética e política"],3:["Filosofia moderna"]}],
["soc","Sociologia","hum",{1:["O olhar sociológico"],2:["Cultura e identidade"],3:["Trabalho e cidadania"]}]];

/* Aulas prontas. q: [enunciado, alternativas, índice certo, explicação, nível 1-3] */
const L=(id,d,y,t,apostila,resumo,q,fc)=>({id,d,y,t,apostila,resumo,q,fc});
const AULAS=[
L("mat-op","mat",9,"Operações básicas",
`## A ordem das operações
Numa expressão, resolva primeiro o que está entre parênteses, depois potências e raízes, depois multiplicações e divisões (da esquerda para a direita) e por último somas e subtrações.
Exemplo: 8 + 2 × (7 - 3) = 8 + 2 × 4 = 8 + 8 = 16.
## Números negativos
- Sinais iguais na multiplicação ou divisão dão resultado positivo: (-3) × (-4) = 12.
- Sinais diferentes dão resultado negativo: (-20) ÷ 5 = -4.
- Na soma de sinais diferentes, subtraia e fique com o sinal do número de maior valor absoluto: -9 + 4 = -5.
## No ENEM
As contas aparecem dentro de situações. Antes de calcular, anote o que o texto dá e o que ele pede, com as unidades.`,
["Parênteses, potências, × e ÷, + e -.","Sinais iguais: positivo. Sinais diferentes: negativo.","Confira as unidades antes de marcar."],
[["Quanto é 10 + 6 × 3?",["48","28","19","36","24"],1,"A multiplicação vem antes: 6 × 3 = 18 e 10 + 18 = 28.",1],
["Quanto é -7 + 12?",["-19","-5","5","19","-84"],2,"Sinais diferentes: 12 - 7 = 5, com o sinal do 12.",1],
["O valor de (15 - 3) ÷ 4 + 2² é:",["7","5","9","16","2"],0,"12 ÷ 4 = 3 e 2² = 4. Então 3 + 4 = 7.",2],
["Uma costureira compra 4 m de tecido a R$ 18 o metro e um zíper de R$ 6. Paga com R$ 100. O troco é:",["R$ 22","R$ 28","R$ 76","R$ 18","R$ 4"],0,"4 × 18 = 72; 72 + 6 = 78; 100 - 78 = 22.",1],
["Uma caixa tem 250 botões. São usados 8 por camisa em 27 camisas. Sobram:",["34","216","42","26","24"],0,"8 × 27 = 216 e 250 - 216 = 34.",2],
["Um rolo de 50 m de fita será cortado em pedaços de 1,2 m. Quantos pedaços inteiros saem?",["40","41","42","48","60"],1,"50 ÷ 1,2 = 41,66…; só contam os inteiros: 41.",3]],
[["O que se resolve primeiro numa expressão?","O que está entre parênteses."],["(-6) × (-2) = ?","12: sinais iguais dão positivo."],["(-15) ÷ 3 = ?","-5"],["-4 - 5 = ?","-9"],["3 + 4 × 2 = ?","11"]]),
L("mat-fr","mat",9,"Frações",
`## O que é
Uma fração a/b indica a partes de um todo dividido em b partes iguais (b diferente de zero).
## Equivalência e simplificação
Multiplicar ou dividir numerador e denominador pelo mesmo número não muda o valor: 6/8 = 3/4.
## Operações
- Soma e subtração: iguale os denominadores. 1/3 + 1/4 = 4/12 + 3/12 = 7/12.
- Multiplicação: numerador com numerador, denominador com denominador. 2/3 × 3/5 = 6/15 = 2/5.
- Divisão: mantenha a primeira e multiplique pelo inverso da segunda. 3/4 ÷ 1/8 = 3/4 × 8 = 6.
## Fração de uma quantidade
"3/5 de 40" é 40 ÷ 5 × 3 = 24.`,
["Some só com denominadores iguais.","Dividir é multiplicar pelo inverso.","\"De\" costuma indicar multiplicação."],
[["Qual fração é equivalente a 2/3?",["4/9","6/9","3/4","5/6","2/6"],1,"2×3 / 3×3 = 6/9.",1],
["1/2 + 1/5 é igual a:",["2/7","1/10","7/10","2/10","3/5"],2,"5/10 + 2/10 = 7/10.",1],
["3/4 de 60 é:",["15","20","45","48","80"],2,"60 ÷ 4 = 15; 15 × 3 = 45.",1],
["5/6 ÷ 5/12 é igual a:",["2","1/2","25/72","10","5/12"],0,"5/6 × 12/5 = 12/6 = 2.",2],
["Uma peça de tecido tem 12 m. Usam-se 2/3 num vestido e, do que sobra, a metade numa saia. Restam:",["1 m","2 m","3 m","4 m","6 m"],1,"2/3 de 12 = 8; sobram 4; metade vai para a saia; restam 2 m.",3],
["Quantos retalhos de 3/8 m cabem em 3 m?",["6","8","9","3","24"],1,"3 ÷ 3/8 = 3 × 8/3 = 8.",2]],
[["Como somar 1/4 + 1/6?","MMC 12: 3/12 + 2/12 = 5/12."],["Como dividir frações?","Multiplique a primeira pelo inverso da segunda."],["Simplifique 10/25.","2/5"],["2/5 de 100?","40"],["1/2 em porcentagem?","50%"]]),
L("mat-pc","mat",9,"Porcentagem",
`## Conceito
Porcentagem é uma fração de denominador 100: 25% = 25/100 = 0,25.
## Calculando
25% de 80 = 0,25 × 80 = 20.
Atalhos: 10% é dividir por 10; 50% é a metade; 1% é dividir por 100.
## Aumentos e descontos
- Aumento de 20%: multiplique por 1,20.
- Desconto de 30%: multiplique por 0,70.
- Aumentos e descontos sucessivos se multiplicam: +10% e depois -10% dá 1,1 × 0,9 = 0,99, ou seja, queda de 1%.
## Descobrir a porcentagem
Parte ÷ total × 100. Ex.: 12 de 48 é 12 ÷ 48 = 0,25 = 25%.`,
["x% = x/100.","Aumento: × (1 + taxa). Desconto: × (1 - taxa).","Porcentagens sucessivas não se somam."],
[["20% de 150 é:",["20","30","35","75","130"],1,"0,20 × 150 = 30.",1],
["Uma blusa de R$ 80 tem 25% de desconto. O preço final é:",["R$ 55","R$ 60","R$ 65","R$ 20","R$ 100"],1,"80 × 0,75 = 60.",1],
["18 alunos de uma turma de 40 usam ônibus. Isso corresponde a:",["18%","22%","40%","45%","55%"],3,"18 ÷ 40 = 0,45 = 45%.",2],
["Um preço de R$ 200 sobe 10% e depois sobe mais 10%. Fica em:",["R$ 220","R$ 240","R$ 242","R$ 244","R$ 222"],2,"200 × 1,1 × 1,1 = 242.",2],
["Após desconto de 20%, uma bolsa custa R$ 96. O preço original era:",["R$ 115,20","R$ 116","R$ 120","R$ 76,80","R$ 144"],2,"0,8 × p = 96, então p = 120.",3],
["Um desconto de 30% seguido de outro de 20% equivale a um desconto único de:",["50%","44%","46%","56%","25%"],1,"0,7 × 0,8 = 0,56: paga-se 56%, desconto de 44%.",3]],
[["35% em número decimal?","0,35"],["Como aplicar aumento de 15%?","Multiplicar por 1,15."],["10% de 370?","37"],["Desconto de 40%: multiplicar por?","0,60"],["+50% e depois -50% volta ao valor inicial?","Não: 1,5 × 0,5 = 0,75."]]),
L("por-int","por",9,"Interpretação de texto",
`## Tema, tese e argumento
Tema é o assunto. Tese é a posição defendida sobre ele. Argumentos são as razões que sustentam a tese.
## Explícito e implícito
Informação explícita está escrita. Implícita se conclui a partir de pistas. Inferir não é inventar: a conclusão precisa se apoiar no texto.
## Como ler uma questão do ENEM
- Leia primeiro o comando da questão.
- Leia o texto marcando quem fala, para quem e com que objetivo.
- Elimine alternativas que exageram (sempre, nunca, apenas) ou que são verdadeiras mas não respondem ao comando.`,
["Tese = opinião sobre o tema.","Inferência precisa de pista no texto.","Responda ao comando, não ao assunto."],
[["\"Desligue a torneira ao escovar os dentes: a água que você poupa hoje faz falta amanhã.\" O objetivo principal é:",["narrar uma história","convencer o leitor a mudar um hábito","descrever uma torneira","ensinar a escovar os dentes","informar o preço da água"],1,"O imperativo e a justificativa buscam persuadir.",1],
["\"Quando Lia chegou, o café já estava frio.\" É possível inferir que:",["Lia fez o café","o café foi preparado algum tempo antes","Lia não gosta de café","ninguém tomou café","era de noite"],1,"Se já esfriou, passou algum tempo desde o preparo.",1],
["\"A biblioteca do bairro deve abrir aos domingos, pois muitos moradores trabalham a semana toda.\" A tese é:",["muitos moradores trabalham","a biblioteca deve abrir aos domingos","o bairro tem biblioteca","domingo é dia de descanso","ler é difícil"],1,"A tese é a posição; o trecho após \"pois\" é o argumento.",2],
["\"Comprei uma roupa nova, mas continuo vestindo as mesmas dúvidas.\" O verbo \"vestindo\" é usado em sentido:",["literal","figurado","técnico","numérico","jurídico"],1,"Dúvidas não se vestem: há metáfora.",2],
["\"Embora a cidade tenha ampliado as ciclovias, poucas ligam os bairros ao centro.\" O autor sugere que a ampliação:",["resolveu o transporte","é insuficiente para certos deslocamentos","não aconteceu","prejudicou o centro","deve ser desfeita"],1,"\"Embora\" concede o avanço e destaca a limitação.",3]],
[["O que é tese?","A posição defendida sobre um tema."],["O que é inferir?","Concluir algo a partir de pistas do texto."],["O que ler primeiro numa questão?","O comando."],["Que ideia \"embora\" introduz?","Concessão."],["Sentido figurado é…","Uso não literal da palavra."]]),
L("gra-cl","gra",9,"Classes de palavras",
`## As dez classes
- Substantivo nomeia: tecido, coragem, Manaus.
- Adjetivo caracteriza: tecido leve.
- Artigo determina: o, a, um, uma.
- Numeral quantifica: três, primeiro.
- Pronome substitui ou acompanha o nome: ela, este, meu.
- Verbo indica ação, estado ou fenômeno: costurar, estar, chover.
- Advérbio modifica verbo, adjetivo ou advérbio: chegou cedo, muito bonito.
- Preposição liga termos: de, em, para, com.
- Conjunção liga orações ou termos: e, mas, porque.
- Interjeição exprime emoção: Ufa!
## Atenção ao contexto
A mesma palavra pode mudar de classe: "o jantar" (substantivo) e "vamos jantar" (verbo).`,
["Substantivo nomeia; adjetivo caracteriza.","Advérbio não varia em gênero nem número.","A classe depende do uso na frase."],
[["Em \"A saia azul rasgou\", \"azul\" é:",["substantivo","adjetivo","verbo","advérbio","artigo"],1,"Caracteriza o substantivo saia.",1],
["Em \"Ela desenha muito bem\", \"muito\" é:",["adjetivo","pronome","advérbio","numeral","conjunção"],2,"Intensifica o advérbio bem.",2],
["A conjunção em \"Estudei, mas não revisei\" indica:",["adição","oposição","causa","condição","tempo"],1,"\"Mas\" é adversativa.",1],
["Em \"O olhar dela mudou\", \"olhar\" é:",["verbo","substantivo","adjetivo","advérbio","preposição"],1,"O artigo \"o\" substantiva a palavra.",2],
["Há um pronome em:",["\"Chove muito.\"","\"Trouxe meu caderno.\"","\"Casa grande.\"","\"Saiu cedo.\"","\"Ufa!\""],1,"\"Meu\" é pronome possessivo.",1]],
[["Que classe nomeia seres e ideias?","Substantivo."],["Que classe modifica o verbo?","Advérbio."],["Exemplos de preposição?","de, em, para, com, por."],["\"Porque\" (causa) é…","Conjunção."],["\"Este\" é…","Pronome demonstrativo."]]),
L("bio-cel","bio",9,"A célula",
`## Unidade da vida
Todos os seres vivos (com a discussão à parte dos vírus, que não têm células) são formados por células.
## Procarionte e eucarionte
- Procarionte: sem núcleo delimitado por membrana. Ex.: bactérias.
- Eucarionte: com núcleo. Ex.: animais, plantas e fungos.
## Partes principais
- Membrana plasmática: controla o que entra e sai.
- Citoplasma: onde ficam as organelas.
- Núcleo: guarda o DNA.
- Mitocôndria: respiração celular e produção de ATP.
- Ribossomo: síntese de proteínas.
- Cloroplasto: fotossíntese (plantas e algas).
- Parede celular: proteção e forma em plantas (celulose), fungos e bactérias.`,
["Procarionte não tem núcleo.","Mitocôndria: energia. Ribossomo: proteína.","Célula vegetal tem parede e cloroplastos."],
[["A organela ligada à produção de ATP é:",["ribossomo","mitocôndria","núcleo","lisossomo","complexo golgiense"],1,"A respiração celular se completa na mitocôndria.",1],
["São procariontes:",["fungos","plantas","bactérias","animais","algas verdes"],2,"Bactérias não têm núcleo delimitado.",1],
["Controlar a entrada e a saída de substâncias é função da:",["membrana plasmática","parede celular","cromatina","mitocôndria","nucléolo"],0,"A membrana tem permeabilidade seletiva.",1],
["Uma célula com parede de celulose e cloroplastos é típica de:",["animal","bactéria","fungo","planta","vírus"],3,"São características da célula vegetal.",2],
["Uma célula que secreta muitas proteínas deve ter grande quantidade de:",["cloroplastos","ribossomos e retículo rugoso","paredes celulares","núcleos vazios","centríolos apenas"],1,"Ribossomos sintetizam proteínas; o retículo rugoso os abriga.",3]],
[["Onde fica o DNA na célula eucarionte?","Principalmente no núcleo."],["Função do ribossomo?","Síntese de proteínas."],["Função do cloroplasto?","Fotossíntese."],["Bactéria é procarionte ou eucarionte?","Procarionte."],["De que é feita a parede vegetal?","Celulose."]]),
L("qui-mat","qui",9,"Matéria e suas transformações",
`## Estados físicos
Sólido (forma e volume definidos), líquido (volume definido), gasoso (nem um nem outro).
## Mudanças de estado
- Fusão: sólido para líquido. Solidificação: o inverso.
- Vaporização: líquido para gás. Condensação (liquefação): o inverso.
- Sublimação: sólido direto para gás (e o inverso).
## Física ou química?
Transformação física não cria substância nova (rasgar tecido, derreter gelo). Transformação química cria (queimar papel, enferrujar).
## Misturas
Homogênea tem uma só fase (água e sal dissolvido). Heterogênea tem duas ou mais (água e óleo).`,
["Mudança de estado é física.","Química: surge substância nova.","Homogênea: uma fase."],
[["A passagem de líquido para gás é:",["fusão","vaporização","condensação","solidificação","sublimação"],1,"É a vaporização.",1],
["É transformação química:",["derreter gelo","cortar tecido","enferrujar um prego","dissolver açúcar","amassar papel"],2,"A ferrugem é uma substância nova.",1],
["Água e óleo formam:",["substância pura","mistura homogênea","mistura heterogênea","elemento","solução"],2,"Há duas fases.",1],
["As gotas do lado de fora de um copo gelado surgem por:",["vazamento","condensação do vapor do ar","fusão do vidro","sublimação","reação química"],1,"O vapor d'água esfria e condensa.",2],
["A naftalina que diminui no armário sofre:",["fusão","sublimação","condensação","combustão","filtração"],1,"Passa de sólido a gás.",2]],
[["Sólido para líquido?","Fusão."],["Gás para líquido?","Condensação."],["Exemplo de transformação química?","Queima, ferrugem, digestão."],["Água com sal dissolvido é…","Mistura homogênea."],["Sublimação é…","Passagem direta entre sólido e gás."]]),
L("fis-gr","fis",9,"Grandezas e unidades",
`## Grandeza
É tudo que se pode medir. A medida tem número e unidade.
## Sistema Internacional
Comprimento: metro (m). Massa: quilograma (kg). Tempo: segundo (s).
## Conversões úteis
- 1 km = 1000 m; 1 m = 100 cm; 1 cm = 10 mm.
- 1 kg = 1000 g.
- 1 h = 60 min = 3600 s.
## Velocidade média
v = distância ÷ tempo. Para passar de m/s para km/h, multiplique por 3,6.`,
["Sempre escreva a unidade.","v = d / t.","m/s × 3,6 = km/h."],
[["2,5 km equivalem a:",["25 m","250 m","2500 m","25000 m","2,5 m"],2,"2,5 × 1000 = 2500 m.",1],
["1 hora e 30 minutos são:",["90 s","130 min","90 min","1,3 h","150 min"],2,"60 + 30 = 90 min.",1],
["Um ônibus percorre 120 km em 2 h. Sua velocidade média é:",["60 km/h","240 km/h","122 km/h","50 km/h","80 km/h"],0,"120 ÷ 2 = 60.",1],
["10 m/s correspondem a:",["3,6 km/h","10 km/h","36 km/h","100 km/h","2,8 km/h"],2,"10 × 3,6 = 36.",2],
["A pé, uma pessoa anda 900 m em 15 min. Sua velocidade em m/s é:",["1","60","0,6","15","1,5"],0,"900 m ÷ 900 s = 1 m/s.",3]],
[["Unidade SI de massa?","Quilograma."],["1 h em segundos?","3600 s."],["Fórmula da velocidade média?","distância ÷ tempo."],["De m/s para km/h?","× 3,6."],["350 cm em metros?","3,5 m."]]),
L("hbr-col","hbr",9,"Brasil Colônia",
`## Começo
Os portugueses chegaram em 1500 a uma terra habitada por muitos povos indígenas. A exploração inicial se concentrou no pau-brasil, com trabalho indígena obtido por escambo.
## Açúcar
A partir do século XVI, o açúcar no Nordeste se apoiou na grande propriedade, na monocultura, na exportação e no trabalho escravizado, sobretudo de africanos.
## Ouro
No fim do século XVII se encontrou ouro em Minas Gerais. O eixo econômico se deslocou para o Sudeste e a capital passou de Salvador ao Rio de Janeiro em 1763.
## Resistências
Povos indígenas e africanos resistiram de várias formas; o Quilombo dos Palmares é o exemplo mais conhecido.`,
["Plantation: latifúndio, monocultura, exportação, escravidão.","Ouro deslocou o eixo para o Sudeste.","Houve resistência indígena e negra."],
[["A primeira atividade de exploração em destaque foi:",["café","pau-brasil","borracha","soja","industrialização"],1,"O pau-brasil, obtido com escambo.",1],
["A produção açucareira colonial baseava-se em:",["pequenas propriedades livres","latifúndio, monocultura e trabalho escravizado","indústria urbana","trabalho assalariado europeu","produção só para consumo local"],1,"É o modelo conhecido como plantation.",2],
["Em 1763 a capital passou de Salvador para:",["São Paulo","Ouro Preto","Rio de Janeiro","Recife","Brasília"],2,"Acompanhou o deslocamento econômico para o Sudeste.",2],
["O Quilombo dos Palmares representa:",["uma feitoria portuguesa","resistência à escravidão","um engenho modelo","uma missão religiosa","uma capitania"],1,"Reunia pessoas que fugiam da escravidão.",1],
["Uma consequência da mineração foi:",["o fim da escravidão","o crescimento de núcleos urbanos no interior","o abandono do Sudeste","a independência imediata","o fim dos impostos"],1,"Vilas e mercado interno cresceram nas regiões mineradoras.",3]],
[["Ano da chegada portuguesa?","1500."],["Região principal do açúcar?","Nordeste."],["O que é escambo?","Troca sem uso de dinheiro."],["Onde se achou ouro no fim do século XVII?","Minas Gerais."],["Maior quilombo conhecido?","Palmares."]]),
L("geo-car","geo",9,"Cartografia",
`## Mapas representam escolhas
Todo mapa reduz e simplifica a realidade. Projetar a Terra, que é quase esférica, num plano sempre causa alguma distorção.
## Escala
1:100.000 significa que 1 cm no mapa vale 100.000 cm (1 km) no terreno. Quanto maior o denominador, menor a escala e menos detalhes.
## Coordenadas
Latitude: distância em graus do Equador (0° a 90°, norte ou sul). Longitude: distância em graus de Greenwich (0° a 180°, leste ou oeste).
## Fusos
A Terra gira 360° em 24 h: cada 15° de longitude correspondem a 1 hora. A leste, as horas são adiantadas.`,
["Toda projeção distorce.","Denominador grande: menos detalhe.","15° = 1 hora."],
[["Na escala 1:100.000, 3 cm no mapa equivalem a:",["300 m","3 km","30 km","100 km","3 m"],1,"Cada cm vale 1 km.",2],
["A latitude é medida a partir do:",["Meridiano de Greenwich","Equador","Polo Sul","Trópico de Câncer","fuso de Brasília"],1,"0° de latitude é o Equador.",1],
["Uma diferença de 45° de longitude equivale a:",["1 h","2 h","3 h","4 h","45 h"],2,"45 ÷ 15 = 3.",2],
["Qual escala mostra mais detalhes?",["1:10.000","1:100.000","1:1.000.000","1:5.000.000","1:50.000.000"],0,"Menor denominador, maior escala.",2],
["Sobre projeções cartográficas é correto:",["reproduzem a Terra sem erro","sempre distorcem algum aspecto","não usam coordenadas","são todas iguais","mostram só oceanos"],1,"Área, forma, distância ou direção sofrem alteração.",1]],
[["O que é escala?","Relação entre a medida no mapa e no terreno."],["Latitude parte de onde?","Do Equador."],["Longitude parte de onde?","De Greenwich."],["1 fuso tem quantos graus?","15°."],["Mapa sem distorção existe?","Não num plano."]]),
L("mat-rp","mat",9,"Razão e proporção",
`## Razão
Razão é a comparação de dois números por divisão. Se há 3 blusas para 5 saias, a razão de blusas para saias é 3/5.
## Proporção
É a igualdade entre duas razões: a/b = c/d. Nela, a × d = b × c (multiplicação cruzada).
## Regra de três direta
Quando uma grandeza aumenta, a outra aumenta na mesma proporção. Se 2 m de tecido custam R$ 30, quanto custam 5 m?
2/30 = 5/x, então 2x = 150 e x = 75.
## Regra de três inversa
Quando uma aumenta, a outra diminui. 4 costureiras fazem um pedido em 6 dias. Com 8, no mesmo ritmo, levam 3 dias. Aqui o produto é constante: 4 × 6 = 8 × 3.
## Antes de montar
Pergunte: se eu dobrar uma, a outra dobra (direta) ou cai pela metade (inversa)?`,
["Razão é divisão entre duas quantidades.","Direta: monte a proporção e cruze.","Inversa: o produto é constante."],
[["Numa turma há 12 meninas e 18 meninos. A razão de meninas para meninos é:",["2/3","3/2","2/5","3/5","12/30"],0,"12/18 = 2/3.",1],
["3 carretéis custam R$ 12. Cinco carretéis custam:",["R$ 15","R$ 17","R$ 20","R$ 24","R$ 60"],2,"Cada um custa R$ 4; 5 × 4 = 20.",1],
["Se x/8 = 15/24, então x vale:",["3","5","8","12","45"],1,"24x = 120, logo x = 5.",2],
["6 máquinas fazem um lote em 10 horas. Com 15 máquinas iguais, o tempo é:",["25 h","4 h","6 h","5 h","19 h"],1,"Inversa: 6 × 10 = 15 × t, então t = 4.",2],
["Um molde está na escala 1:5. Uma manga com 12 cm no molde mede, no real:",["2,4 cm","17 cm","60 cm","50 cm","120 cm"],2,"Cada 1 cm vale 5 cm: 12 × 5 = 60.",2],
["R$ 900 são divididos entre duas pessoas na razão 2 para 7. A maior parte é:",["R$ 200","R$ 257","R$ 450","R$ 700","R$ 630"],3,"São 9 partes de R$ 100; 7 partes = 700.",3]],
[["O que é razão?","Comparação por divisão."],["Propriedade da proporção a/b = c/d?","a × d = b × c."],["Mais trabalhadores, menos dias: que tipo?","Inversa."],["Mais metros, maior preço: que tipo?","Direta."],["Escala 1:10: 3 cm valem?","30 cm."]]),
L("mat-eq1","mat",9,"Equações do 1º grau",
`## A ideia
Equação é uma igualdade com um valor desconhecido (incógnita). Resolver é achar o valor que a torna verdadeira.
## Como isolar o x
Faça a mesma operação nos dois lados, desfazendo o que foi feito com o x.
3x + 5 = 20
3x = 15 (subtraí 5 dos dois lados)
x = 5 (dividi os dois lados por 3)
## Com parênteses
2(x - 4) = 10. Distribua: 2x - 8 = 10. Então 2x = 18 e x = 9.
## Traduzindo o texto
- "o dobro de um número": 2x
- "a metade": x/2
- "5 a mais que": x + 5
- "um número e o seguinte": x e x + 1
## Confira
Substitua o resultado na equação original.`,
["O que se faz num lado, faz-se no outro.","Traduza o texto antes de calcular.","Teste o valor encontrado."],
[["A solução de x + 9 = 14 é:",["23","5","-5","9","14"],1,"x = 14 - 9 = 5.",1],
["A solução de 4x - 7 = 21 é:",["3,5","7","14","28","4"],1,"4x = 28, x = 7.",1],
["A solução de 3(x + 2) = 2x + 11 é:",["5","9","17","13","1"],0,"3x + 6 = 2x + 11, então x = 5.",2],
["O dobro de um número, mais 6, é 40. O número é:",["23","17","34","14","46"],1,"2x + 6 = 40, x = 17.",2],
["Uma saia e uma blusa custam juntas R$ 130. A saia custa R$ 20 a mais. A blusa custa:",["R$ 75","R$ 65","R$ 55","R$ 45","R$ 110"],2,"b + (b + 20) = 130, b = 55.",3],
["A solução de x/3 + x/6 = 10 é:",["10","20","30","60","15"],1,"Multiplique por 6: 2x + x = 60, x = 20.",3]],
[["O que é incógnita?","O valor desconhecido."],["x - 8 = 2","x = 10"],["5x = 45","x = 9"],["\"Triplo de um número menos 4\"","3x - 4"],["2x + 1 = 11","x = 5"]]),
L("mat-eq2","mat",9,"Equações do 2º grau",
`## Forma
ax² + bx + c = 0, com a diferente de zero.
## Casos rápidos
- x² = 49: x = 7 ou x = -7.
- x² - 5x = 0: coloque x em evidência, x(x - 5) = 0, então x = 0 ou x = 5.
## Fórmula de Bhaskara
Calcule o discriminante: Δ = b² - 4ac. Depois x = (-b ± √Δ) / 2a.
- Δ > 0: duas raízes reais diferentes.
- Δ = 0: uma raiz real repetida.
- Δ < 0: nenhuma raiz real.
## Exemplo
x² - 5x + 6 = 0. Δ = 25 - 24 = 1. x = (5 ± 1)/2, então x = 3 ou x = 2.
## Soma e produto
Quando a = 1: as raízes somam -b e multiplicam c.`,
["Δ = b² - 4ac.","x = (-b ± √Δ) / 2a.","Em problemas, descarte resposta sem sentido (medida negativa)."],
[["As raízes de x² = 36 são:",["6 apenas","-6 e 6","18","0 e 36","-18 e 18"],1,"6² e (-6)² valem 36.",1],
["As raízes de x² - 4x = 0 são:",["0 e 4","-4 e 4","2 e -2","4 apenas","0 e -4"],0,"x(x - 4) = 0.",1],
["O discriminante de x² + 2x - 3 = 0 é:",["-8","4","16","10","8"],2,"4 - 4·1·(-3) = 16.",2],
["As raízes de x² - 7x + 10 = 0 são:",["-2 e -5","1 e 10","2 e 5","3 e 4","-1 e -10"],2,"Somam 7 e multiplicam 10.",2],
["Um retângulo tem área 24 m² e um lado 2 m maior que o outro. O lado menor mede:",["3 m","4 m","6 m","8 m","12 m"],1,"x(x + 2) = 24 dá x = 4 (x = -6 é descartado).",3],
["A equação x² + x + 1 = 0 tem:",["duas raízes reais","uma raiz real","nenhuma raiz real","raízes 1 e -1","raiz zero"],2,"Δ = 1 - 4 = -3.",3]],
[["Fórmula do Δ?","b² - 4ac."],["Δ = 0 significa?","Uma raiz repetida."],["x² = 81","9 ou -9"],["Soma das raízes com a = 1?","-b"],["Produto das raízes com a = 1?","c"]]),
L("por-gen","por",9,"Gêneros textuais",
`## Gênero e tipo
Tipo é a forma de organização: narrar, descrever, argumentar, expor, instruir. Gênero é o texto concreto que circula na vida social: notícia, receita, charge, carta, anúncio, crônica.
## Pistas para reconhecer
- Finalidade: informar, convencer, divertir, ensinar.
- Suporte: jornal, rede social, embalagem, mural.
- Público: a quem se dirige.
- Linguagem: formal, informal, com imagem.
## Exemplos
- Notícia: fato recente, linguagem objetiva.
- Crônica: olhar pessoal sobre o cotidiano.
- Charge: desenho com crítica a fato atual.
- Manual e receita: instruções, muitas vezes com imperativo.
## No ENEM
Pergunte sempre para que aquele texto existe.`,
["Tipo é a estrutura; gênero é o texto real.","A finalidade identifica o gênero.","Um gênero pode misturar tipos."],
[["Ingredientes e modo de preparo são marcas de:",["notícia","receita","charge","carta","poema"],1,"É a estrutura da receita.",1],
["A principal finalidade de um anúncio publicitário é:",["narrar uma vida","convencer o público","registrar uma reunião","ensinar gramática","relatar uma viagem"],1,"Busca adesão a um produto ou ideia.",1],
["Desenho que critica um acontecimento político atual é:",["receita","bula","charge","ata","biografia"],2,"A charge une imagem e crítica ao momento.",1],
["\"Argumentativo\" é um:",["suporte","tipo textual","jornal","autor","público"],1,"É um modo de organizar o texto.",2],
["Um texto jornalístico que defende a opinião do jornal é o:",["editorial","boletim de ocorrência","classificado","manual","horóscopo"],0,"O editorial expressa a posição do veículo.",2]],
[["Exemplos de tipos textuais?","Narrar, descrever, argumentar, expor, instruir."],["O que é uma crônica?","Texto sobre o cotidiano com olhar pessoal."],["Modo verbal comum em receitas?","Imperativo (ou infinitivo)."],["O que é editorial?","Opinião do veículo."],["O que identifica um gênero?","Finalidade, público, suporte e forma."]]),
L("por-fun","por",1,"Funções da linguagem",
`## As seis funções
- Referencial: foco no assunto; informa. Ex.: notícia.
- Emotiva: foco em quem fala; expressa sentimentos, muitas vezes em 1ª pessoa.
- Conativa (apelativa): foco em quem ouve; busca influenciar. Ex.: "Compre já!".
- Fática: foco no canal; abre, testa ou mantém o contato. Ex.: "Alô? Está me ouvindo?".
- Metalinguística: o código explica o próprio código. Ex.: dicionário.
- Poética: foco na forma da mensagem: ritmo, imagens, jogo de palavras.
## Predomínio
Um texto pode ter várias funções; a questão costuma pedir a predominante.`,
["Referencial informa; emotiva expressa.","Conativa convence; fática testa o contato.","Metalinguagem fala da linguagem."],
[["\"Vote consciente!\" tem função predominante:",["emotiva","conativa","fática","metalinguística","referencial"],1,"Dirige-se ao leitor para influenciá-lo.",1],
["\"Estou tão feliz que nem consigo dormir!\" tem função:",["emotiva","referencial","fática","metalinguística","conativa"],0,"Expressa o sentimento de quem fala.",1],
["Um verbete de dicionário exemplifica a função:",["poética","metalinguística","fática","emotiva","conativa"],1,"A língua explica a língua.",2],
["\"Oi, tudo bem? Alô?\" tem função:",["referencial","poética","fática","conativa","emotiva"],2,"Testa e mantém o contato.",2],
["\"A taxa de inscrição foi publicada no edital.\" tem função:",["referencial","emotiva","poética","fática","conativa"],0,"Apenas informa.",1]],
[["Função centrada no receptor?","Conativa."],["Centrada no emissor?","Emotiva."],["Centrada no canal?","Fática."],["Centrada no código?","Metalinguística."],["Centrada na forma da mensagem?","Poética."]]),
L("por-fig","por",1,"Figuras de linguagem",
`## Para que servem
Criam efeitos de sentido ao usar as palavras de modo expressivo.
## As mais cobradas
- Metáfora: comparação implícita. "Ela é uma fera."
- Comparação: usa conectivo. "Forte como uma rocha."
- Metonímia: troca por algo relacionado. "Li Machado de Assis."
- Hipérbole: exagero. "Morri de rir."
- Eufemismo: suaviza. "Ele nos deixou."
- Antítese: ideias opostas. "O amor e o ódio."
- Ironia: diz o contrário do que se quer dizer.
- Personificação: dá ação humana a seres não humanos. "O vento sussurrava."`,
["Metáfora não usa \"como\".","Metonímia troca por algo ligado.","Ironia depende do contexto."],
[["\"Chorei rios de lágrimas\" é:",["eufemismo","hipérbole","antítese","metonímia","comparação"],1,"É um exagero.",1],
["\"Seus olhos são como estrelas\" é:",["metáfora","comparação","ironia","eufemismo","hipérbole"],1,"Há o conectivo \"como\".",1],
["\"A lua espiava pela janela\" é:",["personificação","metonímia","antítese","eufemismo","comparação"],0,"Espiar é ação humana.",1],
["\"Tomei dois copos\" (do que havia neles) é:",["metáfora","metonímia","ironia","hipérbole","antítese"],1,"O recipiente substitui o conteúdo.",2],
["\"Que ótimo, perdi o ônibus de novo!\" é:",["ironia","eufemismo","personificação","comparação","metonímia"],0,"\"Ótimo\" significa o contrário.",2]],
[["Comparação sem conectivo?","Metáfora."],["Exagero intencional?","Hipérbole."],["Suavizar o que é duro?","Eufemismo."],["Opostos lado a lado?","Antítese."],["\"Li Clarice\" é…","Metonímia."]]),
L("gra-suj","gra",9,"Sujeito e predicado",
`## Os dois termos
Sujeito é o termo com o qual o verbo concorda. Predicado é o que se declara, incluindo o verbo.
"As alunas entregaram os croquis." Sujeito: As alunas. Predicado: entregaram os croquis.
## Como achar
Pergunte ao verbo "quem?" ou "o que?" e confirme pela concordância.
## Tipos de sujeito
- Simples: um núcleo. "O vestido rasgou."
- Composto: dois ou mais núcleos. "Linha e agulha sumiram."
- Oculto (desinencial): percebido pela terminação. "Estudamos ontem." (nós)
- Indeterminado: não se identifica. "Bateram à porta." / "Precisa-se de costureiras."
- Oração sem sujeito: verbos de fenômeno natural e "haver" no sentido de existir. "Choveu." "Há vagas."
## Ordem
O sujeito pode vir depois: "Chegaram os tecidos."`,
["O verbo concorda com o sujeito.","\"Haver\" = existir não tem sujeito.","O sujeito pode vir depois do verbo."],
[["Em \"Os tecidos novos chegaram\", o sujeito é:",["chegaram","novos","Os tecidos novos","tecidos chegaram","não há"],2,"É o termo que concorda com o verbo.",1],
["Em \"Maria e Joana desfilaram\", o sujeito é:",["simples","composto","oculto","indeterminado","inexistente"],1,"Há dois núcleos.",1],
["Em \"Terminei o desenho\", o sujeito é:",["oculto (eu)","o desenho","indeterminado","inexistente","composto"],0,"A terminação indica \"eu\".",2],
["Em \"Há muitas vagas\", ocorre:",["sujeito simples","sujeito composto","oração sem sujeito","sujeito oculto","sujeito indeterminado"],2,"\"Haver\" no sentido de existir é impessoal.",3],
["Em \"Faltaram dois botões\", o sujeito é:",["dois botões","faltaram","oculto","indeterminado","inexistente"],0,"Vem depois do verbo e concorda com ele.",2]],
[["O verbo concorda com quem?","Com o sujeito."],["\"Roubaram a loja\": sujeito?","Indeterminado."],["\"Choveu muito\": sujeito?","Não há."],["\"Saímos cedo\": sujeito?","Oculto (nós)."],["Sujeito composto é…","O que tem dois ou mais núcleos."]]),
L("gra-con","gra",1,"Concordância",
`## Verbal
O verbo concorda com o sujeito em número e pessoa. "As peças ficaram prontas."
- Sujeito composto antes do verbo: plural. "O corte e a costura exigem atenção."
- Não se deixe enganar por termos no meio: "A caixa de botões sumiu."
- "Haver" (existir) fica no singular: "Houve problemas."
- "Fazer" indicando tempo fica no singular: "Faz dois anos."
- "Existir" é pessoal e concorda: "Existem dúvidas."
## Nominal
Artigo, adjetivo, pronome e numeral concordam com o substantivo em gênero e número: "as blusas amarelas".
- "Meio" no sentido de "um pouco" não varia: "Ela está meio cansada."
- "Meio" = metade varia: "meia hora".
- "Anexo" concorda: "Seguem anexas as fotos."`,
["Ache o núcleo do sujeito.","Haver e fazer (tempo) ficam no singular.","\"Meio\" = um pouco não varia."],
[["Assinale a frase correta:",["Fazem três meses que estudo.","Faz três meses que estudo.","Haviam muitas pessoas.","Existe muitas dúvidas.","A lista de itens sumiram."],1,"\"Fazer\" indicando tempo é impessoal.",2],
["\"A coleção de vestidos ___ sucesso.\"",["fizeram","fez","fazemos","fazem","fizemos"],1,"O núcleo é \"coleção\".",2],
["Assinale a correta:",["Ela está meia triste.","Ela está meio triste.","Comi meio maçã.","É meio-dia e meio.","Ficou meios confusa."],1,"\"Meio\" = um pouco é invariável.",2],
["\"___ muitos erros na prova.\"",["Haviam","Havia","Houveram","Haverão","Hão"],1,"\"Haver\" = existir fica no singular.",3],
["\"Seguem ___ os documentos.\"",["anexo","anexa","anexos","anexas","em anexos"],2,"Concorda com \"os documentos\".",2]],
[["\"Houve\" ou \"houveram\" festas?","Houve."],["\"Existe\" ou \"existem\" opções?","Existem."],["\"Meio\" = um pouco varia?","Não."],["Sujeito composto antes do verbo pede?","Plural."],["\"Faz dez anos\": por que singular?","Fazer indicando tempo é impessoal."]]),
L("gra-reg","gra",1,"Regência e crase",
`## Regência
É a relação entre uma palavra e o complemento, com ou sem preposição.
- Assistir (ver): assistir ao filme.
- Obedecer: obedecer às regras.
- Preferir: preferir uma coisa a outra.
- Visar (ter como objetivo): visar ao sucesso (norma tradicional).
## Crase
É a fusão da preposição "a" com o artigo "a": à.
"Fui à feira." (fui a + a feira)
## Teste
Troque a palavra feminina por uma masculina. Se virar "ao", há crase: à feira / ao mercado.
## Sem crase
- Antes de palavra masculina: a pé.
- Antes de verbo: começou a chover.
- Antes de "ela", "você": disse a ela.
## Com crase
Horas determinadas (às 8h) e locuções femininas (à noite, às vezes, à medida que).`,
["Crase = a + a.","Teste do \"ao\".","Sem crase antes de verbo e de masculino."],
[["Assinale a correta:",["Vou à pé.","Começou à chover.","Fui à biblioteca.","Entreguei à ele.","Disse à você."],2,"Fui ao museu / fui à biblioteca.",1],
["\"A aula começa ___ 19h.\"",["a","as","às","à","há"],2,"Hora determinada leva crase.",1],
["\"Assistimos ___ desfile.\"",["o","ao","à","no","em"],1,"Assistir no sentido de ver pede \"a\".",2],
["\"Prefiro desenhar ___ costurar.\"",["do que","que","a","à","mais que"],2,"Preferir X a Y; antes de verbo não há crase.",3],
["\"Obedeça ___ instruções.\"",["as","às","a","há","à"],1,"Obedecer a + as instruções.",2]],
[["O que é crase?","Fusão de a (preposição) com a (artigo)."],["Teste prático?","Trocar por masculino e ver se aparece \"ao\"."],["Crase antes de verbo?","Não."],["\"A noite\" como tempo: \"saí ___ noite\"","à"],["Preferir pede qual preposição?","a"]]),
L("fis-cin","fis",1,"Cinemática",
`## O que estuda
O movimento, sem tratar das causas.
## Conceitos
- Deslocamento (Δs): posição final menos inicial.
- Velocidade média: v = Δs / Δt.
- Aceleração média: a = Δv / Δt, em m/s².
## Movimento uniforme (MU)
Velocidade constante: s = s0 + v·t.
## Movimento uniformemente variado (MUV)
Aceleração constante: v = v0 + a·t e s = s0 + v0·t + a·t²/2.
## Exemplo
Um carro parte do repouso com a = 2 m/s². Após 5 s: v = 0 + 2 × 5 = 10 m/s; distância = 2 × 25 / 2 = 25 m.
## Atenção
Converta unidades antes: km/h ÷ 3,6 = m/s.`,
["MU: velocidade constante.","MUV: v = v0 + at.","Use as mesmas unidades."],
[["Um ciclista anda a 5 m/s constantes por 40 s. Percorre:",["8 m","45 m","200 m","35 m","400 m"],2,"5 × 40 = 200.",1],
["72 km/h equivalem a:",["72 m/s","20 m/s","259 m/s","7,2 m/s","36 m/s"],1,"72 ÷ 3,6 = 20.",1],
["De 4 m/s para 16 m/s em 3 s. A aceleração é:",["4 m/s²","12 m/s²","6 m/s²","3 m/s²","5 m/s²"],0,"(16 - 4) ÷ 3 = 4.",2],
["Partindo do repouso com a = 3 m/s², a velocidade após 6 s é:",["2 m/s","9 m/s","18 m/s","54 m/s","36 m/s"],2,"v = 3 × 6 = 18.",2],
["Partindo do repouso com a = 4 m/s², a distância em 3 s é:",["12 m","18 m","36 m","6 m","24 m"],1,"4 × 9 / 2 = 18.",3],
["Metade de um trecho de 120 km é feita a 60 km/h e a outra metade a 30 km/h. A velocidade média é:",["45 km/h","40 km/h","50 km/h","90 km/h","35 km/h"],1,"Tempos 1 h e 2 h: 120 ÷ 3 = 40.",3]],
[["Fórmula da velocidade média?","Δs / Δt."],["Unidade de aceleração?","m/s²."],["No MU, a aceleração é?","Zero."],["v no MUV?","v0 + a·t."],["90 km/h em m/s?","25 m/s."]]),
L("fis-din","fis",1,"Dinâmica",
`## Força
Interação que pode mudar o movimento ou deformar um corpo. Unidade: newton (N).
## Leis de Newton
- 1ª (inércia): sem força resultante, o corpo fica parado ou em movimento retilíneo uniforme.
- 2ª: F = m · a (F é a força resultante).
- 3ª (ação e reação): forças de mesma intensidade, sentidos opostos, em corpos diferentes.
## Peso e massa
Massa é quantidade de matéria (kg). Peso é a força da gravidade: P = m · g. Perto da Terra, use g = 10 m/s² quando o enunciado permitir.
## Resultante
Forças no mesmo sentido somam; em sentidos opostos, subtraem.`,
["F = m·a.","Peso em N, massa em kg.","Ação e reação atuam em corpos diferentes."],
[["Uma força resultante age sobre 4 kg e produz 3 m/s². Ela vale:",["7 N","12 N","1,3 N","0,75 N","40 N"],1,"F = 4 × 3 = 12.",1],
["O peso de 5 kg, com g = 10 m/s², é:",["5 N","15 N","50 N","0,5 N","500 N"],2,"P = 5 × 10 = 50.",1],
["Quando o ônibus freia, o passageiro vai para a frente por causa da:",["inércia","ação e reação","gravidade","fusão","pressão do ar"],0,"Ele tende a manter o movimento.",2],
["Sobre 2 kg agem 10 N para a direita e 4 N para a esquerda. A aceleração é:",["7 m/s²","3 m/s²","5 m/s²","2 m/s²","14 m/s²"],1,"Resultante 6 N; 6 ÷ 2 = 3.",2],
["Ao empurrar a parede, ela empurra você. As duas forças:",["se anulam por estarem no mesmo corpo","atuam em corpos diferentes","têm intensidades diferentes","têm o mesmo sentido","só existem se houver movimento"],1,"Por isso não se anulam.",3]],
[["1ª lei?","Inércia."],["2ª lei?","F = m·a."],["3ª lei?","Ação e reação."],["Unidade de força?","Newton."],["Massa e peso são iguais?","Não: peso é força, P = m·g."]])
];

const TEMAS=[
["Caminhos para ampliar o acesso à cultura nas periferias brasileiras",["A Constituição de 1988, no art. 215, atribui ao Estado garantir a todos o pleno exercício dos direitos culturais.","Cinemas, teatros e museus costumam se concentrar em áreas centrais, o que soma ao preço do ingresso o custo e o tempo de deslocamento."]],
["O descarte de roupas e os desafios do consumo consciente no Brasil",["A moda rápida estimula coleções frequentes e peças de vida curta, muitas descartadas ainda em condições de uso.","Brechós, consertos e a reutilização de tecidos mostram que uma peça pode ter mais de um ciclo."]],
["Desafios para a permanência de jovens na escola",["O art. 205 da Constituição define a educação como direito de todos e dever do Estado e da família.","Necessidade de trabalhar, distância e falta de acolhimento estão entre os motivos que afastam estudantes."]],
["A desinformação nas redes sociais e seus efeitos na sociedade",["Conteúdos que provocam emoção tendem a ser compartilhados antes de serem verificados.","Educação midiática é a capacidade de avaliar fontes e intenções."]],
["A valorização dos saberes de povos indígenas no Brasil",["O art. 231 da Constituição reconhece aos indígenas organização social, costumes, línguas, crenças e tradições.","Grafismos, técnicas têxteis e conhecimentos sobre a floresta são parte do patrimônio cultural do país."]],
["Saúde mental e rotina de estudos na juventude",["A pressão por desempenho e a comparação constante podem afetar o bem-estar de estudantes.","Escuta, descanso e acesso a atendimento são parte do cuidado."]],
["Mobilidade urbana e direito à cidade",["O transporte foi incluído entre os direitos sociais do art. 6º da Constituição em 2015.","Longos trajetos diários reduzem o tempo para estudo, lazer e família."]],
["A importância das bibliotecas públicas na formação de leitores",["Para muitas pessoas, a biblioteca pública é o principal acesso gratuito a livros e a um lugar para estudar.","Acervo atualizado, horário amplo e atividades aproximam a comunidade."]]];
/* distribui a posição da resposta certa (sempre igual a cada abertura) */
AULAS.forEach((a,i)=>a.q.forEach((q,j)=>{const to=(i*3+j*2+1)%5,shift=(q[2]-to+5)%5;q[1]=q[1].slice(shift).concat(q[1].slice(0,shift));q[2]=to}));
