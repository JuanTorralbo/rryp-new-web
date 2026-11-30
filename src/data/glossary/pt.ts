import type { GlossaryText } from "./index";

const pt: Record<string, GlossaryText> = {
  "residencia-habitual": {
    term: "Residência habitual",
    definition:
      "Lugar onde uma pessoa tem o centro estável da sua vida pessoal, familiar e profissional. É o principal critério de conexão dos regulamentos europeus de família e sucessões: decide que tribunais são competentes e, muitas vezes, que lei se aplica.",
    practice:
      "Não se determina apenas pelo registo de residência nem pela nacionalidade. Avaliam-se a duração e a intenção da estadia, a escolaridade dos filhos, o trabalho ou o domicílio fiscal, e uma mudança recente pode alterar o tribunal competente.",
  },
  "responsabilidad-parental": {
    term: "Responsabilidade parental",
    definition:
      "Conjunto de direitos e deveres sobre a pessoa e os bens de um menor: guarda, regime de visitas e decisões sobre a sua residência, educação ou saúde. No direito espanhol corresponde à patria potestad.",
    practice:
      "Quando a família vive em vários países, decidem sobre ela, em regra, os tribunais do Estado da residência habitual do menor, segundo o Regulamento (UE) 2019/1111 e a Convenção da Haia de 1996.",
  },
  "reglamento-bruselas-ii-ter": {
    term: "Regulamento Bruxelas II-B",
    definition:
      "Regulamento (UE) 2019/1111, relativo à competência, ao reconhecimento e à execução de decisões em matéria matrimonial e de responsabilidade parental e ao rapto internacional de crianças na União Europeia. Aplica-se aos processos iniciados a partir de 1 de agosto de 2022.",
    practice:
      "Substituiu o Regulamento Bruxelas II-A. Suprime o exequátur para as decisões de responsabilidade parental, reforça o direito da criança a ser ouvida e não se aplica na Dinamarca.",
  },
  "reglamento-roma-iii": {
    term: "Regulamento Roma III",
    definition:
      "Regulamento (UE) 1259/2010, que determina a lei aplicável ao divórcio e à separação judicial nos Estados da União que participam nesta cooperação reforçada, entre eles Espanha.",
    practice:
      "Os cônjuges podem escolher, de comum acordo, a lei aplicável, por exemplo a da sua residência habitual ou a da nacionalidade de um deles. Na falta de escolha, aplica-se em primeiro lugar a lei da residência habitual comum.",
  },
  "convenio-la-haya-1980-sustraccion-menores": {
    term: "Convenção da Haia de 1980 sobre o rapto de crianças",
    definition:
      "Tratado internacional de 25 de outubro de 1980 sobre os aspetos civis do rapto internacional de crianças. O seu objetivo é o regresso imediato da criança ilicitamente deslocada ou retida ao Estado da sua residência habitual.",
    practice:
      "Aplica-se a menores de 16 anos entre Estados contratantes. Se o pedido for apresentado antes de decorrer um ano desde a deslocação, o regresso é ordenado em regra e só pode ser recusado pelas exceções taxativas da Convenção, como o risco grave para a criança.",
  },
  "autoridad-central": {
    term: "Autoridade central",
    definition:
      "Organismo designado por cada Estado para cooperar no âmbito das convenções e regulamentos internacionais de família: recebe e tramita pedidos de regresso de crianças, de direito de visita ou de cobrança de alimentos. Em Espanha depende do ministério competente em matéria de justiça.",
    practice:
      "Ajuda a localizar a criança ou o devedor e promove soluções amigáveis, mas não substitui a representação por advogado no processo judicial, onde se decide o resultado.",
  },
  "pension-alimentos-internacional": {
    term: "Pensão de alimentos internacional",
    definition:
      "Obrigação de pagar alimentos a filhos, ex-cônjuge ou outros familiares quando credor e devedor vivem em países diferentes. Na União Europeia rege-se pelo Regulamento (CE) 4/2009 e, quanto à lei aplicável, pelo Protocolo da Haia de 2007.",
    practice:
      "As decisões proferidas num Estado vinculado pelo Protocolo são executadas nos restantes Estados-Membros sem exequátur, e as autoridades centrais colaboram para localizar o devedor e cobrar a dívida.",
  },
  "pension-compensatoria": {
    term: "Pensão compensatória",
    definition:
      "Prestação que pode reclamar o cônjuge a quem a separação ou o divórcio causa um desequilíbrio económico em relação ao outro e um agravamento da sua situação anterior (artigo 97 do Código Civil espanhol).",
    practice:
      "Pode ser fixada como pensão temporária, por tempo indeterminado ou como prestação única. Ponderam-se a idade, a dedicação à família, a duração do casamento e o património de ambos. Não é uma pensão de alimentos: depende do desequilíbrio, não da necessidade.",
  },
  "regimen-economico-matrimonial": {
    term: "Regime de bens do casamento",
    definition:
      "Conjunto de regras que ordena as relações patrimoniais dos cônjuges entre si e perante terceiros, como a comunhão de adquiridos ou a separação de bens. Nos casamentos internacionais celebrados desde 29 de janeiro de 2019, a lei aplicável é determinada pelo Regulamento (UE) 2016/1103.",
    practice:
      "Os cônjuges podem escolher a lei da residência habitual ou da nacionalidade de um deles. Na falta de escolha, aplica-se em primeiro lugar a lei da primeira residência habitual comum após o casamento.",
  },
  "capitulaciones-matrimoniales": {
    term: "Convenção antenupcial (capitulaciones matrimoniales)",
    definition:
      "Contrato celebrado por escritura pública pelo qual os cônjuges, antes ou depois de casar, estipulam, modificam ou substituem o seu regime de bens (artigos 1325.º e seguintes do Código Civil espanhol).",
    practice:
      "É especialmente útil em casamentos com elementos internacionais, porque permite fixar a lei aplicável e evitar conflitos na partilha do património. Para produzir efeitos perante terceiros deve ser inscrita no Registo Civil.",
  },
  "convenio-regulador": {
    term: "Acordo regulador (convenio regulador)",
    definition:
      "Documento em que os cônjuges acordam as medidas da sua separação ou divórcio: guarda e visitas dos filhos, uso da casa de morada de família, alimentos, pensão compensatória e partilha do regime de bens (artigo 90 do Código Civil espanhol).",
    practice:
      "Se houver filhos menores, tem de ser aprovado pelo juiz com intervenção do Ministério Público. Sem filhos menores, pode ser formalizado perante notário ou perante o oficial de justiça competente.",
  },
  "custodia-compartida": {
    term: "Guarda partilhada",
    definition:
      "Modalidade de guarda em que ambos os progenitores repartem periodicamente a convivência com os filhos após a rutura (artigo 92 do Código Civil espanhol).",
    practice:
      "O Supremo Tribunal espanhol considera-a normal e até desejável quando favorece o interesse da criança. Nos casos internacionais, a distância entre países condiciona a sua viabilidade e costuma exigir um plano parental detalhado.",
  },
  "divorcio-ante-notario": {
    term: "Divórcio perante notário",
    definition:
      "Divórcio por mútuo consentimento formalizado por escritura pública perante notário espanhol, sem processo judicial, possível desde a Lei 15/2015 da Jurisdição Voluntária (artigos 82.º e 87.º do Código Civil espanhol).",
    practice:
      "Só é possível se não houver filhos menores não emancipados nem filhos maiores com medidas de apoio a cargo dos progenitores, se tiverem passado pelo menos três meses desde o casamento e se ambos os cônjuges estiverem assistidos por advogado.",
  },
  exequatur: {
    term: "Exequátur",
    definition:
      "Procedimento pelo qual uma decisão judicial proferida noutro país é reconhecida e declarada executória em Espanha. Para decisões de Estados que não pertencem à União Europeia rege-se, salvo tratado, pela Lei espanhola 29/2015 de cooperação jurídica internacional em matéria civil.",
    practice:
      "Dentro da União, a maioria dos regulamentos, como Bruxelas I-A ou Bruxelas II-B, suprimiu-o: a decisão é executada diretamente, embora a outra parte possa opor-se por motivos taxativos.",
  },
  "reglamento-europeo-sucesiones": {
    term: "Regulamento europeu das sucessões",
    definition:
      "Regulamento (UE) 650/2012, que determina que tribunais são competentes e que lei se aplica às sucessões internacionais, e cria o certificado sucessório europeu. Aplica-se às sucessões de pessoas falecidas a partir de 17 de agosto de 2015.",
    practice:
      "Em regra, toda a sucessão rege-se pela lei do Estado da última residência habitual do falecido, independentemente do local dos bens, salvo se tiver escolhido a lei da sua nacionalidade. Não se aplica na Dinamarca nem na Irlanda.",
  },
  "certificado-sucesorio-europeo": {
    term: "Certificado sucessório europeu",
    definition:
      "Documento uniforme criado pelo Regulamento (UE) 650/2012 que permite a herdeiros, legatários, executores testamentários e administradores da herança provar a sua qualidade e os seus poderes noutro Estado-Membro.",
    practice:
      "Produz efeitos em todos os Estados-Membros sem qualquer procedimento especial e serve para registar os bens nos registos. Em Espanha é emitido por notários ou tribunais, consoante o caso.",
  },
  "eleccion-ley-sucesoria": {
    term: "Escolha da lei sucessória (professio iuris)",
    definition:
      "Faculdade de uma pessoa escolher que a sua sucessão se reja pela lei do Estado da sua nacionalidade, em vez da lei da sua última residência habitual (artigo 22.º do Regulamento (UE) 650/2012).",
    practice:
      "Deve ser feita expressamente numa disposição por morte, normalmente o testamento, ou resultar claramente dela. É um instrumento habitual para estrangeiros residentes em Espanha que querem que a sua herança siga a lei do seu país.",
  },
  legitima: {
    term: "Legítima",
    definition:
      "Parte da herança que a lei espanhola reserva a determinados herdeiros (descendentes, na sua falta ascendentes, e cônjuge sobrevivo) e de que o testador não pode dispor livremente (artigo 806.º do Código Civil espanhol).",
    practice:
      "No direito civil comum espanhol, a legítima dos descendentes corresponde a dois terços da herança, um deles destinado a melhorar algum deles. Várias comunidades autónomas com direito civil próprio regulam-na de forma diferente, e nas sucessões internacionais pode aplicar-se outra lei.",
  },
  "heredero-y-legatario": {
    term: "Herdeiro e legatário",
    definition:
      "O herdeiro sucede ao falecido a título universal: recebe o conjunto dos seus bens e direitos e também as suas dívidas. O legatário recebe bens ou direitos concretos a título particular.",
    practice:
      "A diferença é decisiva quanto às dívidas: o herdeiro que aceita pura e simplesmente responde também com o seu próprio património, enquanto o legatário, em regra, não responde por elas.",
  },
  "beneficio-de-inventario": {
    term: "Aceitação a benefício de inventário",
    definition:
      "Forma de aceitar a herança pela qual o herdeiro só responde pelas dívidas e encargos até ao valor dos bens herdados, sem comprometer o seu próprio património (artigos 1010.º e seguintes do Código Civil espanhol).",
    practice:
      "Exige elaborar um inventário nos prazos legais e pode ser tramitada perante notário. É aconselhável quando se desconhece o alcance das dívidas do falecido, também em heranças com bens em vários países.",
  },
  "declaracion-de-herederos": {
    term: "Habilitação de herdeiros na sucessão legítima",
    definition:
      "Ato pelo qual se determina quem são os herdeiros de uma pessoa falecida sem testamento, segundo a ordem de chamamento fixada pela lei.",
    practice:
      "Desde a Lei 15/2015, tramita-se perante notário quando os herdeiros são parentes do falecido; se o chamado for o Estado, a declaração cabe à Administração. Nas sucessões internacionais, é preciso saber primeiro que lei rege a herança.",
  },
  "testamento-olografo": {
    term: "Testamento ológrafo",
    definition:
      "Testamento escrito integralmente e assinado à mão pelo testador, com indicação do ano, mês e dia em que é feito (artigo 688.º do Código Civil espanhol). Só os maiores de idade o podem fazer.",
    practice:
      "Para produzir efeitos tem de ser validado e protocolado perante notário nos cinco anos seguintes ao falecimento. Como não intervém nenhum profissional, é mais fácil conter erros ou ser impugnado.",
  },
  "impuesto-sucesiones-no-residentes": {
    term: "Imposto sobre Sucessões espanhol para não residentes",
    definition:
      "Tributação em Espanha das heranças em que o falecido ou os herdeiros não residem em Espanha, regulada pela Lei 29/1987 do Imposto sobre Sucessões e Doações.",
    practice:
      "Após o acórdão do Tribunal de Justiça da União Europeia de 3 de setembro de 2014 (processo C-127/12), os não residentes podem aplicar a legislação autonómica, com as suas reduções e bonificações, em vez da estatal.",
  },
  trust: {
    term: "Trust",
    definition:
      "Figura do direito anglo-saxónico pela qual uma pessoa (settlor) transmite bens a um fiduciário (trustee) para que os administre em benefício de terceiros (beneficiaries).",
    practice:
      "O direito espanhol não regula o trust e Espanha não ratificou a Convenção da Haia de 1985 sobre a lei aplicável aos trusts. Quando um trust estrangeiro tem bens ou beneficiários em Espanha, há que analisar caso a caso os seus efeitos civis, registais e fiscais.",
  },
  "insolvencia-transfronteriza": {
    term: "Insolvência transfronteiriça",
    definition:
      "Insolvência de um devedor com bens, credores ou atividade em vários Estados. Na União Europeia é regulada pelo Regulamento (UE) 2015/848, que atribui o processo principal aos tribunais do Estado onde o devedor tem o centro dos seus interesses principais.",
    practice:
      "O processo principal produz efeitos em toda a União, embora possam abrir-se processos secundários onde o devedor tenha um estabelecimento. Fora da União aplica-se a Lei da Insolvência espanhola.",
  },
  "exoneracion-pasivo-insatisfecho": {
    term: "Exoneração do passivo restante (segunda oportunidade)",
    definition:
      "Mecanismo da insolvência que permite a uma pessoa singular devedora de boa-fé ficar liberta das dívidas que não conseguiu pagar. É regulado pela Lei da Insolvência espanhola, reformada pela Lei 16/2022.",
    practice:
      "Pode ser obtida após a liquidação dos bens ou através de um plano de pagamentos. Algumas dívidas, como os alimentos ou parte dos créditos públicos, não podem ser exoneradas ou apenas dentro de certos limites.",
  },
  "competencia-judicial-internacional": {
    term: "Competência judiciária internacional",
    definition:
      "Determina se os tribunais de um país podem conhecer de um caso com elementos estrangeiros. Em Espanha rege-se pelos regulamentos europeus, pelas convenções internacionais e, na sua falta, pela Lei Orgânica do Poder Judicial (artigos 22.º e seguintes).",
    practice:
      "É a primeira questão de qualquer litígio internacional: se a ação for proposta num tribunal incompetente, o processo pode terminar sem que se chegue a discutir o mérito.",
  },
  "reglamento-bruselas-i-bis": {
    term: "Regulamento Bruxelas I-A",
    definition:
      "Regulamento (UE) 1215/2012 relativo à competência judiciária, ao reconhecimento e à execução de decisões em matéria civil e comercial na União Europeia. Aplica-se às ações intentadas a partir de 10 de janeiro de 2015.",
    practice:
      "Em regra, a ação é proposta no Estado do domicílio do réu, com foros especiais para contratos, responsabilidade extracontratual e consumidores. As sentenças de um Estado-Membro são executadas nos outros sem exequátur.",
  },
  "reglamento-roma-i": {
    term: "Regulamento Roma I",
    definition:
      "Regulamento (CE) 593/2008 sobre a lei aplicável às obrigações contratuais nos Estados da União Europeia, exceto a Dinamarca.",
    practice:
      "As partes podem escolher a lei que rege o seu contrato. Na falta de escolha, o regulamento fixa regras por tipo de contrato (compra e venda, prestação de serviços, distribuição, franquia) e protege especialmente consumidores e trabalhadores.",
  },
  "reglamento-roma-ii": {
    term: "Regulamento Roma II",
    definition:
      "Regulamento (CE) 864/2007 sobre a lei aplicável às obrigações extracontratuais, como os danos, a concorrência desleal ou o enriquecimento sem causa.",
    practice:
      "A regra geral é a lei do país onde ocorre o dano, independentemente do local onde ocorreu o facto que lhe deu origem. Há regras especiais para a responsabilidade por produtos, a concorrência desleal ou os danos ambientais.",
  },
  "clausula-de-sumision": {
    term: "Pacto de jurisdição",
    definition:
      "Acordo pelo qual as partes de um contrato escolhem os tribunais que resolverão os seus litígios. Na União Europeia é regulado pelo artigo 25.º do Regulamento (UE) 1215/2012.",
    practice:
      "Deve constar por escrito ou numa forma admitida pelos usos do comércio internacional. Bem redigido, evita discussões sobre onde litigar e permite prever o custo e a duração de um eventual processo.",
  },
  "arbitraje-internacional": {
    term: "Arbitragem internacional",
    definition:
      "Método de resolução de litígios em que as partes confiam a decisão a um ou vários árbitros em vez dos tribunais. Em Espanha é regulado pela Lei 60/2003 de Arbitragem.",
    practice:
      "A sentença arbitral é definitiva e só admite uma ação de anulação por motivos taxativos. Graças à Convenção de Nova Iorque de 1958, pode ser executada na grande maioria dos países.",
  },
  "convenio-nueva-york-1958": {
    term: "Convenção de Nova Iorque de 1958",
    definition:
      "Convenção das Nações Unidas sobre o Reconhecimento e a Execução de Sentenças Arbitrais Estrangeiras, celebrada em Nova Iorque em 1958.",
    practice:
      "Obriga os Estados contratantes a respeitar as convenções de arbitragem e a executar as sentenças arbitrais estrangeiras, que só podem ser recusadas por motivos taxativos. Espanha aplica-a a todas as sentenças arbitrais estrangeiras, incluindo as proferidas em Estados não contratantes.",
  },
  "notificacion-internacional": {
    term: "Citação e notificação internacional",
    definition:
      "Entrega formal de petições e outros atos judiciais a uma pessoa que reside noutro país. Entre Estados da União Europeia rege-se pelo Regulamento (UE) 2020/1784; com outros países, pela Convenção da Haia de 1965 ou por tratados bilaterais.",
    practice:
      "Uma notificação defeituosa pode impedir mais tarde o reconhecimento da sentença no país do réu. Por isso convém planeá-la desde o início, incluindo a tradução dos documentos.",
  },
  "proceso-monitorio-europeo": {
    term: "Procedimento europeu de injunção de pagamento",
    definition:
      "Procedimento criado pelo Regulamento (CE) 1896/2006 para cobrar créditos pecuniários líquidos e exigíveis em casos transfronteiriços na União Europeia, através de formulários normalizados.",
    practice:
      "Se o devedor não deduzir oposição nos 30 dias seguintes à citação, a injunção é declarada executória e pode ser executada nos restantes Estados-Membros sem exequátur.",
  },
  "litispendencia-internacional": {
    term: "Litispendência internacional",
    definition:
      "Situação em que o mesmo litígio, entre as mesmas partes e com o mesmo objeto, está pendente nos tribunais de dois países diferentes.",
    practice:
      "Na União Europeia, o tribunal onde foi proposta a segunda ação suspende a instância até que o primeiro decida sobre a sua competência (artigo 29.º do Regulamento (UE) 1215/2012). Propor a ação primeiro pode ser decisivo.",
  },
  "medidas-cautelares": {
    term: "Providências cautelares",
    definition:
      "Decisões judiciais provisórias que garantem que a sentença futura possa ser cumprida, como o arresto, o registo preventivo da ação ou a proibição de dispor de bens (artigos 721.º e seguintes da Lei de Processo Civil espanhola).",
    practice:
      "Exigem demonstrar a aparência do direito e o perigo resultante da demora do processo e, normalmente, prestar caução. Em casos internacionais podem ser pedidas em Espanha mesmo que o mérito seja discutido noutro país.",
  },
  masc: {
    term: "Meios adequados de resolução de litígios (MASC)",
    definition:
      "Atividades de negociação anteriores ao processo civil, como a mediação, a conciliação ou a oferta vinculativa confidencial, reguladas pela Lei Orgânica espanhola 1/2025 de eficiência do Serviço Público de Justiça.",
    practice:
      "Desde 3 de abril de 2025, ter tentado um destes meios é, em regra, requisito para intentar uma ação civil ou comercial em Espanha, com as exceções previstas na lei.",
  },
  "competencia-desleal": {
    term: "Concorrência desleal",
    definition:
      "Condutas contrárias à boa-fé no mercado, como atos de confusão, engano, denegrição ou imitação e a violação de segredos comerciais, reguladas pela Lei espanhola 3/1991 da Concorrência Desleal.",
    practice:
      "Permite pedir a cessação da conduta, a remoção dos seus efeitos e a indemnização dos danos. Quando o concorrente atua a partir de outro país, a lei aplicável determina-se, em regra, pelo Regulamento Roma II.",
  },
  "orden-europea-detencion-entrega": {
    term: "Mandado de detenção europeu",
    definition:
      "Decisão judicial de um Estado-Membro da União Europeia para que outro Estado-Membro detenha e entregue uma pessoa para ser julgada ou cumprir uma pena. Substitui a extradição entre os Estados da União (Decisão-Quadro 2002/584/JAI).",
    practice:
      "Em Espanha é regulado pela Lei 23/2014 de reconhecimento mútuo e tramitado pela Audiencia Nacional. Os motivos de recusa são taxativos e, para uma lista de crimes, não se exige a dupla incriminação.",
  },
  "extradicion-pasiva": {
    term: "Extradição passiva a partir de Espanha",
    definition:
      "Procedimento pelo qual Espanha entrega a um Estado que não pertence à União Europeia uma pessoa procurada para ser julgada ou cumprir uma condenação. Rege-se pelos tratados aplicáveis e pela Lei 4/1985 de Extradição Passiva.",
    practice:
      "Tem uma fase judicial perante a Audiencia Nacional e uma decisão final do Governo. Pode ser recusada, entre outros motivos, por crimes políticos ou por falta de garantias quanto aos direitos fundamentais da pessoa procurada.",
  },
  "notificacion-roja-interpol": {
    term: "Difusão vermelha da Interpol",
    definition:
      "Pedido que a Interpol difunde, a solicitação de um país membro, para localizar uma pessoa e detê-la provisoriamente com vista à sua extradição ou entrega.",
    practice:
      "Não é um mandado de detenção internacional: cada Estado decide que efeitos lhe dá segundo o seu direito. Se não cumprir as regras da Interpol, pode pedir-se a sua revisão ou eliminação perante a Comissão de Controlo dos Ficheiros da Interpol.",
  },
  "responsabilidad-penal-persona-juridica": {
    term: "Responsabilidade penal das pessoas coletivas",
    definition:
      "Possibilidade de condenar penalmente uma empresa por determinados crimes cometidos em seu nome e em seu benefício pelos seus administradores ou trabalhadores (artigo 31.º bis do Código Penal espanhol).",
    practice:
      "A empresa pode ficar isenta se, antes do crime, tinha implementado um modelo de organização e gestão eficaz para o prevenir (compliance penal). As penas vão de multas e inibições até, nos casos mais graves, à dissolução.",
  },
  "blanqueo-de-capitales": {
    term: "Branqueamento de capitais",
    definition:
      "Crime que consiste em adquirir, possuir, utilizar, converter ou transmitir bens sabendo que provêm de uma atividade criminosa, ou em ocultar ou dissimular a sua origem (artigo 301.º do Código Penal espanhol).",
    practice:
      "Além do crime, a Lei 10/2010 impõe a bancos, notários e outras entidades obrigadas, incluindo advogados em determinadas operações, deveres de diligência e de comunicação de operações suspeitas.",
  },
  "traduccion-jurada": {
    term: "Tradução ajuramentada",
    definition:
      "Tradução assinada e carimbada por um tradutor-intérprete ajuramentado nomeado pelo Ministério dos Negócios Estrangeiros espanhol, que certifica a sua fidelidade e lhe dá validade oficial em Espanha.",
    practice:
      "Costuma ser exigida para apresentar documentos estrangeiros a tribunais, notários e registos. Antes da tradução, o documento pode precisar de apostila ou legalização que comprove a sua autenticidade.",
  },
};

export default pt;
