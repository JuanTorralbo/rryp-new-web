import type { GlossaryText } from "./index";

const fr: Record<string, GlossaryText> = {
  "residencia-habitual": {
    term: "Résidence habituelle",
    definition:
      "Lieu où une personne a le centre stable de sa vie personnelle, familiale et professionnelle. C’est le principal critère de rattachement des règlements européens en matière de famille et de successions : il détermine les tribunaux compétents et, souvent, la loi applicable.",
    practice:
      "Elle ne dépend pas seulement de l’inscription au registre municipal ni de la nationalité. On tient compte de la durée et de l’intention du séjour, de la scolarisation des enfants, du travail ou du domicile fiscal, et un déménagement récent peut changer le tribunal compétent.",
  },
  "responsabilidad-parental": {
    term: "Responsabilité parentale",
    definition:
      "Ensemble des droits et devoirs concernant la personne et les biens d’un enfant : garde, droit de visite et décisions sur sa résidence, son éducation ou sa santé. En droit espagnol, elle correspond à la patria potestad.",
    practice:
      "Lorsque la famille vit dans plusieurs pays, ce sont en principe les tribunaux de l’État de résidence habituelle de l’enfant qui statuent, selon le règlement (UE) 2019/1111 et la Convention de La Haye de 1996.",
  },
  "reglamento-bruselas-ii-ter": {
    term: "Règlement Bruxelles II ter",
    definition:
      "Règlement (UE) 2019/1111 relatif à la compétence, à la reconnaissance et à l’exécution des décisions en matière matrimoniale et de responsabilité parentale, ainsi qu’à l’enlèvement international d’enfants dans l’Union européenne. Il s’applique aux procédures engagées depuis le 1er août 2022.",
    practice:
      "Il a remplacé le règlement Bruxelles II bis. Il supprime l’exequatur pour les décisions de responsabilité parentale, renforce le droit de l’enfant d’être entendu et ne s’applique pas au Danemark.",
  },
  "reglamento-roma-iii": {
    term: "Règlement Rome III",
    definition:
      "Règlement (UE) 1259/2010, qui désigne la loi applicable au divorce et à la séparation de corps dans les États de l’Union participant à cette coopération renforcée, dont l’Espagne.",
    practice:
      "Les époux peuvent choisir d’un commun accord la loi applicable, par exemple celle de leur résidence habituelle ou celle de la nationalité de l’un d’eux. À défaut de choix, la loi de leur résidence habituelle commune s’applique en premier lieu.",
  },
  "convenio-la-haya-1980-sustraccion-menores": {
    term: "Convention de La Haye de 1980 sur l’enlèvement d’enfants",
    definition:
      "Traité international du 25 octobre 1980 sur les aspects civils de l’enlèvement international d’enfants. Son objectif est le retour immédiat de l’enfant illicitement déplacé ou retenu dans l’État de sa résidence habituelle.",
    practice:
      "Elle s’applique aux enfants de moins de 16 ans entre États contractants. Si la demande est présentée moins d’un an après le déplacement, le retour est ordonné en principe et ne peut être refusé que pour les exceptions limitatives de la Convention, comme un risque grave pour l’enfant.",
  },
  "autoridad-central": {
    term: "Autorité centrale",
    definition:
      "Organisme désigné par chaque État pour coopérer dans le cadre des conventions et règlements internationaux en matière familiale : il reçoit et traite les demandes de retour d’enfants, de droit de visite ou de recouvrement d’aliments. En Espagne, elle relève du ministère chargé de la justice.",
    practice:
      "Elle aide à localiser l’enfant ou le débiteur et favorise les solutions amiables, mais ne remplace pas l’avocat dans la procédure judiciaire, où se joue le résultat.",
  },
  "pension-alimentos-internacional": {
    term: "Pension alimentaire internationale",
    definition:
      "Obligation de verser des aliments à des enfants, à un ex-conjoint ou à d’autres membres de la famille lorsque le créancier et le débiteur vivent dans des pays différents. Dans l’Union européenne, elle relève du règlement (CE) 4/2009 et, pour la loi applicable, du Protocole de La Haye de 2007.",
    practice:
      "Les décisions rendues dans un État lié par le Protocole sont exécutées dans les autres États membres sans exequatur, et les autorités centrales coopèrent pour localiser le débiteur et recouvrer la dette.",
  },
  "pension-compensatoria": {
    term: "Pension compensatoire (pensión compensatoria)",
    definition:
      "Prestation que peut demander l’époux pour qui la séparation ou le divorce crée un déséquilibre économique par rapport à l’autre et une dégradation de sa situation antérieure (article 97 du Code civil espagnol).",
    practice:
      "Elle peut être fixée pour une durée limitée, sans limite de durée ou sous forme de capital. On tient compte de l’âge, du dévouement à la famille, de la durée du mariage et du patrimoine des deux époux. Ce n’est pas une pension alimentaire : elle dépend du déséquilibre, non du besoin.",
  },
  "regimen-economico-matrimonial": {
    term: "Régime matrimonial",
    definition:
      "Ensemble des règles qui organisent les relations patrimoniales des époux entre eux et avec les tiers, comme la communauté d’acquêts ou la séparation de biens. Pour les mariages internationaux célébrés depuis le 29 janvier 2019, la loi applicable est déterminée par le règlement (UE) 2016/1103.",
    practice:
      "Les époux peuvent choisir la loi de la résidence habituelle ou de la nationalité de l’un d’eux. À défaut de choix, s’applique en premier lieu la loi de leur première résidence habituelle commune après le mariage.",
  },
  "capitulaciones-matrimoniales": {
    term: "Contrat de mariage (capitulaciones matrimoniales)",
    definition:
      "Contrat passé par acte notarié par lequel les époux, avant ou après le mariage, établissent, modifient ou remplacent leur régime matrimonial (articles 1325 et suivants du Code civil espagnol).",
    practice:
      "Il est particulièrement utile dans les mariages comportant des éléments internationaux, car il permet de fixer la loi applicable et d’éviter des conflits lors de la liquidation du patrimoine. Pour être opposable aux tiers, il doit être inscrit au Registre civil.",
  },
  "convenio-regulador": {
    term: "Convention réglant les effets du divorce (convenio regulador)",
    definition:
      "Document dans lequel les époux conviennent des mesures de leur séparation ou de leur divorce : garde et droit de visite des enfants, usage du logement, aliments, pension compensatoire et liquidation du régime matrimonial (article 90 du Code civil espagnol).",
    practice:
      "S’il y a des enfants mineurs, elle doit être homologuée par le juge, avec l’intervention du ministère public. Sans enfants mineurs, elle peut être formalisée devant notaire ou devant le greffier.",
  },
  "custodia-compartida": {
    term: "Garde alternée",
    definition:
      "Mode de garde dans lequel les deux parents se partagent périodiquement la vie avec les enfants après la séparation (article 92 du Code civil espagnol).",
    practice:
      "La Cour suprême espagnole la considère comme normale, voire souhaitable, lorsqu’elle sert l’intérêt de l’enfant. Dans les affaires internationales, la distance entre les pays conditionne sa faisabilité et exige souvent un plan parental détaillé.",
  },
  "divorcio-ante-notario": {
    term: "Divorce devant notaire",
    definition:
      "Divorce par consentement mutuel formalisé par acte notarié devant un notaire espagnol, sans procédure judiciaire, possible depuis la loi 15/2015 sur la juridiction gracieuse (articles 82 et 87 du Code civil espagnol).",
    practice:
      "Il n’est possible que s’il n’y a pas d’enfants mineurs non émancipés ni d’enfants majeurs bénéficiant de mesures de soutien à la charge des parents, si au moins trois mois se sont écoulés depuis le mariage et si les deux époux sont assistés d’un avocat.",
  },
  exequatur: {
    term: "Exequatur",
    definition:
      "Procédure par laquelle une décision judiciaire rendue dans un autre pays est reconnue et déclarée exécutoire en Espagne. Pour les décisions d’États non membres de l’Union européenne, elle est régie, sauf traité, par la loi espagnole 29/2015 de coopération juridique internationale en matière civile.",
    practice:
      "Dans l’Union, la plupart des règlements, comme Bruxelles I bis ou Bruxelles II ter, l’ont supprimé : la décision est exécutée directement, même si l’autre partie peut s’y opposer pour des motifs limitatifs.",
  },
  "reglamento-europeo-sucesiones": {
    term: "Règlement européen sur les successions",
    definition:
      "Règlement (UE) 650/2012, qui détermine les tribunaux compétents et la loi applicable aux successions internationales et crée le certificat successoral européen. Il s’applique aux successions des personnes décédées depuis le 17 août 2015.",
    practice:
      "En principe, l’ensemble de la succession est régi par la loi de l’État de la dernière résidence habituelle du défunt, où que se trouvent les biens, sauf s’il a choisi la loi de sa nationalité. Il ne s’applique ni au Danemark ni en Irlande.",
  },
  "certificado-sucesorio-europeo": {
    term: "Certificat successoral européen",
    definition:
      "Document uniforme créé par le règlement (UE) 650/2012 qui permet aux héritiers, légataires, exécuteurs testamentaires et administrateurs de la succession de prouver leur qualité et leurs pouvoirs dans un autre État membre.",
    practice:
      "Il produit ses effets dans tous les États membres sans procédure particulière et permet d’inscrire les biens dans les registres. En Espagne, il est délivré par les notaires ou par les tribunaux, selon le cas.",
  },
  "eleccion-ley-sucesoria": {
    term: "Choix de la loi successorale (professio iuris)",
    definition:
      "Faculté d’une personne de choisir que sa succession soit régie par la loi de l’État dont elle a la nationalité, au lieu de celle de sa dernière résidence habituelle (article 22 du règlement (UE) 650/2012).",
    practice:
      "Le choix doit être exprès dans une disposition à cause de mort, généralement le testament, ou résulter clairement de ses termes. C’est un outil courant pour les étrangers résidant en Espagne qui souhaitent que leur succession suive la loi de leur pays.",
  },
  legitima: {
    term: "Réserve héréditaire (legítima)",
    definition:
      "Part de la succession que la loi espagnole réserve à certains héritiers (les descendants, à défaut les ascendants, et le conjoint survivant) et dont le testateur ne peut pas disposer librement (article 806 du Code civil espagnol).",
    practice:
      "En droit civil commun espagnol, la réserve des descendants représente deux tiers de la succession, dont un tiers peut servir à avantager certains d’entre eux. Plusieurs communautés autonomes dotées de leur propre droit civil la règlent autrement, et une autre loi peut s’appliquer dans les successions internationales.",
  },
  "heredero-y-legatario": {
    term: "Héritier et légataire",
    definition:
      "L’héritier succède au défunt à titre universel : il reçoit l’ensemble de ses biens et droits, mais aussi ses dettes. Le légataire reçoit des biens ou des droits déterminés à titre particulier.",
    practice:
      "La différence est décisive pour les dettes : l’héritier qui accepte purement et simplement en répond aussi sur son propre patrimoine, tandis que le légataire, en principe, n’en répond pas.",
  },
  "beneficio-de-inventario": {
    term: "Acceptation à concurrence de l’actif net",
    definition:
      "Mode d’acceptation de la succession par lequel l’héritier ne répond des dettes et charges que dans la limite des biens recueillis, sans engager son propre patrimoine (articles 1010 et suivants du Code civil espagnol).",
    practice:
      "Elle exige d’établir un inventaire dans les délais légaux et peut être traitée devant notaire. Elle est recommandée lorsque l’étendue des dettes du défunt est inconnue, y compris pour les successions comportant des biens dans plusieurs pays.",
  },
  "declaracion-de-herederos": {
    term: "Déclaration d’héritiers ab intestat",
    definition:
      "Acte qui détermine qui sont les héritiers d’une personne décédée sans testament, selon l’ordre successoral fixé par la loi.",
    practice:
      "Depuis la loi 15/2015, elle est établie devant notaire lorsque les héritiers sont des parents du défunt ; si l’héritier appelé est l’État, la déclaration relève de l’administration. Dans les successions internationales, il faut d’abord savoir quelle loi régit la succession.",
  },
  "testamento-olografo": {
    term: "Testament olographe",
    definition:
      "Testament entièrement écrit et signé de la main du testateur, avec l’indication de l’année, du mois et du jour où il est établi (article 688 du Code civil espagnol). Seuls les majeurs peuvent en établir un.",
    practice:
      "Pour produire ses effets, il doit être vérifié et déposé au rang des minutes d’un notaire dans les cinq ans suivant le décès. Comme aucun professionnel n’intervient, il est plus exposé aux erreurs et aux contestations.",
  },
  "impuesto-sucesiones-no-residentes": {
    term: "Impôt espagnol sur les successions des non-résidents",
    definition:
      "Imposition en Espagne des successions dans lesquelles le défunt ou les héritiers ne résident pas en Espagne, régie par la loi 29/1987 sur l’impôt sur les successions et donations.",
    practice:
      "Depuis l’arrêt de la Cour de justice de l’Union européenne du 3 septembre 2014 (affaire C-127/12), les non-résidents peuvent appliquer la réglementation de la communauté autonome, avec ses réductions et abattements, au lieu de la réglementation de l’État.",
  },
  trust: {
    term: "Trust",
    definition:
      "Institution de common law par laquelle une personne (settlor) transfère des biens à un fiduciaire (trustee) qui les administre au profit de tiers (beneficiaries).",
    practice:
      "Le droit espagnol ne réglemente pas le trust et l’Espagne n’a pas ratifié la Convention de La Haye de 1985 sur la loi applicable au trust. Lorsqu’un trust étranger détient des biens ou a des bénéficiaires en Espagne, ses effets civils, de publicité foncière et fiscaux doivent être analysés au cas par cas.",
  },
  "insolvencia-transfronteriza": {
    term: "Insolvabilité transfrontalière",
    definition:
      "Insolvabilité d’un débiteur ayant des biens, des créanciers ou une activité dans plusieurs États. Dans l’Union européenne, elle est régie par le règlement (UE) 2015/848, qui confie la procédure principale aux tribunaux de l’État où le débiteur a le centre de ses intérêts principaux.",
    practice:
      "La procédure principale produit ses effets dans toute l’Union, même si des procédures secondaires peuvent être ouvertes là où le débiteur a un établissement. Hors de l’Union, la loi espagnole sur l’insolvabilité s’applique.",
  },
  "exoneracion-pasivo-insatisfecho": {
    term: "Effacement des dettes (seconde chance)",
    definition:
      "Mécanisme de droit de l’insolvabilité qui permet à une personne physique débitrice de bonne foi d’être libérée des dettes qu’elle n’a pas pu payer. Il est régi par la loi espagnole sur l’insolvabilité, réformée par la loi 16/2022.",
    practice:
      "Il peut être obtenu après la liquidation des biens ou au moyen d’un plan de paiement. Certaines dettes, comme les aliments ou une partie des créances publiques, ne peuvent pas être effacées ou seulement dans certaines limites.",
  },
  "competencia-judicial-internacional": {
    term: "Compétence judiciaire internationale",
    definition:
      "Détermine si les tribunaux d’un pays peuvent connaître d’une affaire comportant des éléments étrangers. En Espagne, elle est régie par les règlements européens, les conventions internationales et, à défaut, par la loi organique du pouvoir judiciaire (articles 22 et suivants).",
    practice:
      "C’est la première question de tout litige international : si l’action est portée devant un tribunal incompétent, la procédure peut prendre fin sans que le fond soit examiné.",
  },
  "reglamento-bruselas-i-bis": {
    term: "Règlement Bruxelles I bis",
    definition:
      "Règlement (UE) 1215/2012 concernant la compétence judiciaire, la reconnaissance et l’exécution des décisions en matière civile et commerciale dans l’Union européenne. Il s’applique aux actions intentées depuis le 10 janvier 2015.",
    practice:
      "En principe, le défendeur est assigné dans l’État de son domicile, avec des règles spéciales pour les contrats, la responsabilité délictuelle et les consommateurs. Les jugements d’un État membre sont exécutés dans les autres sans exequatur.",
  },
  "reglamento-roma-i": {
    term: "Règlement Rome I",
    definition:
      "Règlement (CE) 593/2008 sur la loi applicable aux obligations contractuelles dans les États de l’Union européenne, à l’exception du Danemark.",
    practice:
      "Les parties peuvent choisir la loi qui régit leur contrat. À défaut de choix, le règlement fixe des règles selon le type de contrat (vente, services, distribution, franchise) et protège particulièrement les consommateurs et les travailleurs.",
  },
  "reglamento-roma-ii": {
    term: "Règlement Rome II",
    definition:
      "Règlement (CE) 864/2007 sur la loi applicable aux obligations non contractuelles, comme les dommages, la concurrence déloyale ou l’enrichissement sans cause.",
    practice:
      "La règle générale est la loi du pays où le dommage survient, quel que soit le lieu du fait qui l’a causé. Des règles spéciales existent pour la responsabilité du fait des produits, la concurrence déloyale et les atteintes à l’environnement.",
  },
  "clausula-de-sumision": {
    term: "Clause attributive de juridiction",
    definition:
      "Accord par lequel les parties à un contrat désignent les tribunaux qui trancheront leurs litiges. Dans l’Union européenne, elle est régie par l’article 25 du règlement (UE) 1215/2012.",
    practice:
      "Elle doit être conclue par écrit ou sous une forme admise par les usages du commerce international. Bien rédigée, elle évite les discussions sur le lieu du procès et permet d’anticiper le coût et la durée d’un éventuel litige.",
  },
  "arbitraje-internacional": {
    term: "Arbitrage international",
    definition:
      "Mode de règlement des différends dans lequel les parties confient la décision à un ou plusieurs arbitres plutôt qu’aux tribunaux. En Espagne, il est régi par la loi 60/2003 sur l’arbitrage.",
    practice:
      "La sentence est définitive et ne peut faire l’objet que d’un recours en annulation pour des motifs limitatifs. Grâce à la Convention de New York de 1958, elle peut être exécutée dans la grande majorité des pays.",
  },
  "convenio-nueva-york-1958": {
    term: "Convention de New York de 1958",
    definition:
      "Convention des Nations unies pour la reconnaissance et l’exécution des sentences arbitrales étrangères, conclue à New York en 1958.",
    practice:
      "Elle oblige les États contractants à respecter les conventions d’arbitrage et à exécuter les sentences étrangères, qui ne peuvent être refusées que pour des motifs limitatifs. L’Espagne l’applique à toutes les sentences étrangères, y compris celles rendues dans des États non contractants.",
  },
  "notificacion-internacional": {
    term: "Signification internationale",
    definition:
      "Remise formelle d’assignations et d’autres actes judiciaires à une personne résidant dans un autre pays. Entre États de l’Union européenne, elle est régie par le règlement (UE) 2020/1784 ; avec d’autres pays, par la Convention de La Haye de 1965 ou par des traités bilatéraux.",
    practice:
      "Une signification irrégulière peut ensuite empêcher la reconnaissance du jugement dans le pays du défendeur. Il convient donc de la planifier dès le départ, y compris la traduction des actes.",
  },
  "proceso-monitorio-europeo": {
    term: "Procédure européenne d’injonction de payer",
    definition:
      "Procédure créée par le règlement (CE) 1896/2006 pour recouvrer des créances pécuniaires liquides et exigibles dans les affaires transfrontalières au sein de l’Union européenne, au moyen de formulaires types.",
    practice:
      "Si le débiteur ne forme pas opposition dans les 30 jours suivant la signification, l’injonction est déclarée exécutoire et peut être exécutée dans les autres États membres sans exequatur.",
  },
  "litispendencia-internacional": {
    term: "Litispendance internationale",
    definition:
      "Situation dans laquelle le même litige, entre les mêmes parties et ayant le même objet, est pendant devant les tribunaux de deux pays différents.",
    practice:
      "Dans l’Union européenne, le tribunal saisi en second lieu sursoit à statuer jusqu’à ce que le premier se prononce sur sa compétence (article 29 du règlement (UE) 1215/2012). Saisir le juge le premier peut être décisif.",
  },
  "medidas-cautelares": {
    term: "Mesures conservatoires",
    definition:
      "Décisions judiciaires provisoires qui garantissent l’exécution de la décision à venir, comme la saisie conservatoire, l’inscription provisoire de la demande ou l’interdiction d’aliéner (articles 721 et suivants du Code de procédure civile espagnol).",
    practice:
      "Elles exigent de démontrer l’apparence de bon droit et le danger lié à la durée de la procédure, et généralement de constituer une garantie. Dans les affaires internationales, elles peuvent être demandées en Espagne même si le fond est jugé dans un autre pays.",
  },
  masc: {
    term: "Modes appropriés de règlement des différends (MASC)",
    definition:
      "Démarches de négociation préalables au procès civil, comme la médiation, la conciliation ou l’offre contraignante confidentielle, régies par la loi organique espagnole 1/2025 sur l’efficacité du service public de la justice.",
    practice:
      "Depuis le 3 avril 2025, avoir tenté l’un de ces modes est, en règle générale, une condition pour introduire une action civile ou commerciale en Espagne, sous réserve des exceptions prévues par la loi.",
  },
  "competencia-desleal": {
    term: "Concurrence déloyale",
    definition:
      "Comportements contraires à la bonne foi sur le marché, comme les actes de confusion, de tromperie, de dénigrement ou d’imitation et la violation de secrets d’affaires, régis par la loi espagnole 3/1991 sur la concurrence déloyale.",
    practice:
      "Elle permet de demander la cessation du comportement, la suppression de ses effets et la réparation du préjudice. Lorsque le concurrent agit depuis un autre pays, la loi applicable est en principe déterminée par le règlement Rome II.",
  },
  "orden-europea-detencion-entrega": {
    term: "Mandat d’arrêt européen (MAE)",
    definition:
      "Décision judiciaire d’un État de l’Union européenne demandant à un autre État membre d’arrêter et de lui remettre une personne aux fins de poursuites ou d’exécution d’une peine. Il remplace l’extradition entre les États de l’Union (décision-cadre 2002/584/JAI).",
    practice:
      "En Espagne, il est régi par la loi 23/2014 sur la reconnaissance mutuelle et traité par l’Audiencia Nacional. Les motifs de refus sont limitatifs et, pour une liste d’infractions, la double incrimination n’est pas exigée.",
  },
  "extradicion-pasiva": {
    term: "Extradition passive depuis l’Espagne",
    definition:
      "Procédure par laquelle l’Espagne remet à un État non membre de l’Union européenne une personne recherchée pour être jugée ou purger une peine. Elle est régie par les traités applicables et par la loi 4/1985 sur l’extradition passive.",
    practice:
      "Elle comporte une phase judiciaire devant l’Audiencia Nacional et une décision finale du gouvernement. Elle peut être refusée, entre autres, pour des infractions politiques ou en l’absence de garanties sur les droits fondamentaux de la personne réclamée.",
  },
  "notificacion-roja-interpol": {
    term: "Notice rouge d’INTERPOL",
    definition:
      "Demande diffusée par INTERPOL, à la requête d’un pays membre, pour localiser une personne et l’arrêter provisoirement en vue de son extradition ou de sa remise.",
    practice:
      "Ce n’est pas un mandat d’arrêt international : chaque État décide des effets qu’il lui donne selon son droit. Si elle ne respecte pas les règles d’INTERPOL, on peut demander son réexamen ou sa suppression à la Commission de contrôle des fichiers d’INTERPOL.",
  },
  "responsabilidad-penal-persona-juridica": {
    term: "Responsabilité pénale des personnes morales",
    definition:
      "Possibilité de condamner pénalement une entreprise pour certaines infractions commises en son nom et pour son compte par ses dirigeants ou ses salariés (article 31 bis du Code pénal espagnol).",
    practice:
      "L’entreprise peut être exonérée si, avant l’infraction, elle avait mis en place un modèle d’organisation et de gestion efficace pour la prévenir (compliance pénale). Les peines vont des amendes et interdictions jusqu’à la dissolution dans les cas les plus graves.",
  },
  "blanqueo-de-capitales": {
    term: "Blanchiment de capitaux",
    definition:
      "Infraction qui consiste à acquérir, détenir, utiliser, convertir ou transférer des biens en sachant qu’ils proviennent d’une activité criminelle, ou à dissimuler ou déguiser leur origine (article 301 du Code pénal espagnol).",
    practice:
      "Au-delà de l’infraction, la loi 10/2010 impose aux banques, aux notaires et à d’autres assujettis, dont les avocats pour certaines opérations, des obligations de vigilance et de déclaration des opérations suspectes.",
  },
  "traduccion-jurada": {
    term: "Traduction assermentée",
    definition:
      "Traduction signée et tamponnée par un traducteur-interprète assermenté nommé par le ministère espagnol des Affaires étrangères, qui en certifie la fidélité et lui confère une valeur officielle en Espagne.",
    practice:
      "Elle est généralement exigée pour présenter des documents étrangers aux tribunaux, aux notaires et aux registres. Avant la traduction, le document peut nécessiter une apostille ou une légalisation attestant son authenticité.",
  },
};

export default fr;
