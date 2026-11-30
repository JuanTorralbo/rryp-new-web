import type { GlossaryText } from "./index";

const es: Record<string, GlossaryText> = {
  "residencia-habitual": {
    term: "Residencia habitual",
    definition:
      "Lugar donde una persona tiene el centro estable de su vida personal, familiar y profesional. Es el criterio de conexión principal de los reglamentos europeos de familia y sucesiones: decide qué tribunales son competentes y, a menudo, qué ley se aplica.",
    practice:
      "No se determina solo por el empadronamiento ni por la nacionalidad. Se valoran la duración y la intención de la estancia, la escolarización de los hijos, el trabajo o el domicilio fiscal, y un traslado reciente puede cambiar el tribunal competente.",
  },
  "responsabilidad-parental": {
    term: "Responsabilidad parental",
    definition:
      "Conjunto de derechos y deberes sobre la persona y los bienes de un menor: guarda, régimen de visitas y decisiones sobre su residencia, educación o salud. En el Derecho español se corresponde con la patria potestad.",
    practice:
      "Cuando la familia está repartida entre varios países, deciden sobre ella, como regla general, los tribunales del Estado de residencia habitual del menor, según el Reglamento (UE) 2019/1111 y el Convenio de La Haya de 1996.",
  },
  "reglamento-bruselas-ii-ter": {
    term: "Reglamento Bruselas II ter",
    definition:
      "Reglamento (UE) 2019/1111, que regula la competencia, el reconocimiento y la ejecución de resoluciones en materia matrimonial y de responsabilidad parental, así como la sustracción internacional de menores dentro de la Unión Europea. Se aplica a los procedimientos iniciados desde el 1 de agosto de 2022.",
    practice:
      "Sustituyó al Reglamento Bruselas II bis. Suprime el exequátur para las resoluciones de responsabilidad parental, refuerza el derecho del menor a ser oído y no se aplica en Dinamarca.",
  },
  "reglamento-roma-iii": {
    term: "Reglamento Roma III",
    definition:
      "Reglamento (UE) 1259/2010, que determina la ley aplicable al divorcio y a la separación judicial en los Estados de la Unión que participan en esta cooperación reforzada, entre ellos España.",
    practice:
      "Los cónyuges pueden elegir de mutuo acuerdo la ley aplicable, por ejemplo la de su residencia habitual o la de la nacionalidad de uno de ellos. Si no la eligen, se aplica en primer lugar la ley de su residencia habitual común.",
  },
  "convenio-la-haya-1980-sustraccion-menores": {
    term: "Convenio de La Haya de 1980 sobre sustracción de menores",
    definition:
      "Tratado internacional de 25 de octubre de 1980 sobre los aspectos civiles de la sustracción internacional de menores. Su objetivo es la restitución inmediata del menor trasladado o retenido ilícitamente al Estado de su residencia habitual.",
    practice:
      "Se aplica a menores de 16 años entre Estados parte. Si la solicitud se presenta antes de que pase un año desde el traslado, la restitución se ordena como regla general y solo puede denegarse por las excepciones tasadas del convenio, como el grave riesgo para el menor.",
  },
  "autoridad-central": {
    term: "Autoridad central",
    definition:
      "Organismo que cada Estado designa para cooperar en los convenios y reglamentos internacionales de familia: recibe y tramita solicitudes de restitución de menores, de derecho de visita o de cobro de alimentos. En España depende del ministerio competente en materia de justicia.",
    practice:
      "Ayuda a localizar al menor o al deudor y promueve soluciones amistosas, pero no sustituye a la defensa letrada en el procedimiento judicial, donde se juega el resultado.",
  },
  "pension-alimentos-internacional": {
    term: "Pensión de alimentos internacional",
    definition:
      "Obligación de pagar alimentos a hijos, excónyuge u otros familiares cuando el acreedor y el deudor viven en países distintos. En la Unión Europea se rige por el Reglamento (CE) 4/2009 y, para la ley aplicable, por el Protocolo de La Haya de 2007.",
    practice:
      "Las resoluciones dictadas en un Estado vinculado por el Protocolo se ejecutan en los demás Estados miembros sin exequátur, y las autoridades centrales colaboran para localizar al deudor y cobrar la deuda.",
  },
  "pension-compensatoria": {
    term: "Pensión compensatoria",
    definition:
      "Prestación que puede reclamar el cónyuge al que la separación o el divorcio produce un desequilibrio económico respecto de la posición del otro y un empeoramiento de su situación anterior (artículo 97 del Código Civil).",
    practice:
      "Puede fijarse como pensión temporal, indefinida o como prestación única. Se valoran la edad, la dedicación a la familia, la duración del matrimonio y el patrimonio de ambos. No es una pensión de alimentos: no depende de la necesidad, sino del desequilibrio.",
  },
  "regimen-economico-matrimonial": {
    term: "Régimen económico matrimonial",
    definition:
      "Conjunto de reglas que ordena las relaciones patrimoniales de los cónyuges entre sí y frente a terceros, como los gananciales o la separación de bienes. En los matrimonios internacionales celebrados desde el 29 de enero de 2019, la ley aplicable se determina por el Reglamento (UE) 2016/1103.",
    practice:
      "Los cónyuges pueden elegir la ley de la residencia habitual o de la nacionalidad de uno de ellos. Si no la eligen, rige en primer lugar la ley de su primera residencia habitual común después de casarse.",
  },
  "capitulaciones-matrimoniales": {
    term: "Capitulaciones matrimoniales",
    definition:
      "Contrato otorgado en escritura pública por el que los cónyuges, antes o después de casarse, estipulan, modifican o sustituyen su régimen económico matrimonial (artículos 1325 y siguientes del Código Civil).",
    practice:
      "Son especialmente útiles en matrimonios con elementos internacionales, porque permiten fijar la ley aplicable y evitar conflictos al liquidar el patrimonio. Para que produzcan efectos frente a terceros deben inscribirse en el Registro Civil.",
  },
  "convenio-regulador": {
    term: "Convenio regulador",
    definition:
      "Documento en el que los cónyuges acuerdan las medidas de su separación o divorcio: guarda y visitas de los hijos, uso de la vivienda, alimentos, pensión compensatoria y liquidación del régimen económico (artículo 90 del Código Civil).",
    practice:
      "Si hay hijos menores, debe aprobarlo el juez con intervención del Ministerio Fiscal. Sin hijos menores, puede formalizarse ante notario o ante el letrado de la Administración de Justicia.",
  },
  "custodia-compartida": {
    term: "Custodia compartida",
    definition:
      "Modalidad de guarda en la que ambos progenitores se reparten de forma periódica la convivencia con los hijos tras la ruptura (artículo 92 del Código Civil).",
    practice:
      "El Tribunal Supremo la considera normal e incluso deseable cuando favorece el interés del menor. En los casos internacionales, la distancia entre países condiciona su viabilidad y suele exigir un plan de parentalidad detallado.",
  },
  "divorcio-ante-notario": {
    term: "Divorcio ante notario",
    definition:
      "Divorcio de mutuo acuerdo formalizado en escritura pública ante notario, sin procedimiento judicial, posible desde la Ley 15/2015 de la Jurisdicción Voluntaria (artículos 82 y 87 del Código Civil).",
    practice:
      "Solo cabe si no hay hijos menores no emancipados ni hijos mayores con medidas de apoyo a cargo de los progenitores, si han pasado al menos tres meses desde la boda y si ambos cónyuges están asistidos por abogado.",
  },
  exequatur: {
    term: "Exequátur",
    definition:
      "Procedimiento por el que se reconoce y se declara ejecutable en España una resolución judicial dictada en otro país. Para resoluciones de Estados que no son de la Unión Europea se rige, salvo tratado, por la Ley 29/2015 de cooperación jurídica internacional en materia civil.",
    practice:
      "Dentro de la Unión, la mayoría de reglamentos, como Bruselas I bis o Bruselas II ter, lo han suprimido: la resolución se ejecuta directamente, aunque la otra parte puede oponerse por motivos tasados.",
  },
  "reglamento-europeo-sucesiones": {
    term: "Reglamento europeo de sucesiones",
    definition:
      "Reglamento (UE) 650/2012, que determina qué tribunales son competentes y qué ley se aplica a las sucesiones internacionales, y crea el certificado sucesorio europeo. Se aplica a las sucesiones de personas fallecidas desde el 17 de agosto de 2015.",
    practice:
      "Como regla general, toda la sucesión se rige por la ley del Estado de la última residencia habitual del causante, estén donde estén los bienes, salvo que haya elegido la ley de su nacionalidad. No se aplica en Dinamarca ni en Irlanda.",
  },
  "certificado-sucesorio-europeo": {
    term: "Certificado sucesorio europeo",
    definition:
      "Documento uniforme creado por el Reglamento (UE) 650/2012 que permite a herederos, legatarios, ejecutores testamentarios y administradores de la herencia acreditar su condición y sus facultades en otro Estado miembro.",
    practice:
      "Produce efectos en todos los Estados miembros sin necesidad de ningún procedimiento especial y sirve para inscribir los bienes en los registros. En España lo expiden los notarios o los tribunales, según el caso.",
  },
  "eleccion-ley-sucesoria": {
    term: "Elección de ley sucesoria (professio iuris)",
    definition:
      "Facultad de una persona de elegir que su sucesión se rija por la ley del Estado de su nacionalidad, en lugar de por la de su última residencia habitual (artículo 22 del Reglamento (UE) 650/2012).",
    practice:
      "Debe hacerse de forma expresa en una disposición por causa de muerte, normalmente el testamento, o resultar claramente de ella. Es una herramienta habitual para extranjeros que residen en España y quieren que su herencia siga la ley de su país.",
  },
  legitima: {
    term: "Legítima",
    definition:
      "Parte de la herencia que la ley reserva a determinados herederos (los descendientes, en su defecto los ascendientes, y el cónyuge viudo) y de la que el testador no puede disponer libremente (artículo 806 del Código Civil).",
    practice:
      "En el Derecho civil común, la legítima de los descendientes son dos tercios de la herencia, uno de ellos de mejora. Varias comunidades autónomas con Derecho civil propio la regulan de forma distinta, y en las sucesiones internacionales puede aplicarse otra ley.",
  },
  "heredero-y-legatario": {
    term: "Heredero y legatario",
    definition:
      "El heredero sucede al fallecido a título universal: recibe el conjunto de sus bienes y derechos y también sus deudas. El legatario recibe bienes o derechos concretos a título particular.",
    practice:
      "La diferencia es decisiva para las deudas: el heredero que acepta pura y simplemente responde también con su propio patrimonio, mientras que el legatario, como regla general, no responde de ellas.",
  },
  "beneficio-de-inventario": {
    term: "Aceptación a beneficio de inventario",
    definition:
      "Forma de aceptar la herencia por la que el heredero solo responde de las deudas y cargas hasta donde alcancen los bienes heredados, sin comprometer su propio patrimonio (artículos 1010 y siguientes del Código Civil).",
    practice:
      "Exige formar inventario en los plazos legales y puede tramitarse ante notario. Es aconsejable cuando no se conoce el alcance de las deudas del fallecido, también en herencias con bienes en varios países.",
  },
  "declaracion-de-herederos": {
    term: "Declaración de herederos abintestato",
    definition:
      "Acto por el que se determina quiénes son los herederos de una persona que ha fallecido sin testamento, según el orden de llamamientos que fija la ley.",
    practice:
      "Desde la Ley 15/2015 se tramita ante notario cuando los herederos son parientes del fallecido; si el llamado es el Estado, la declaración corresponde a la Administración. En las sucesiones internacionales, antes hay que saber qué ley rige la herencia.",
  },
  "testamento-olografo": {
    term: "Testamento ológrafo",
    definition:
      "Testamento escrito por entero y firmado a mano por el testador, con indicación del año, el mes y el día en que se otorga (artículo 688 del Código Civil). Solo pueden otorgarlo los mayores de edad.",
    practice:
      "Para que produzca efectos debe adverarse y protocolizarse ante notario dentro de los cinco años siguientes al fallecimiento. Al no intervenir un profesional, es más fácil que contenga errores o se impugne.",
  },
  "impuesto-sucesiones-no-residentes": {
    term: "Impuesto sobre Sucesiones de no residentes",
    definition:
      "Tributación en España de las herencias en las que el fallecido o los herederos no residen en España, regulada por la Ley 29/1987 del Impuesto sobre Sucesiones y Donaciones.",
    practice:
      "Tras la sentencia del Tribunal de Justicia de la Unión Europea de 3 de septiembre de 2014 (asunto C-127/12), los no residentes pueden aplicar la normativa autonómica, con sus reducciones y bonificaciones, en lugar de la estatal.",
  },
  trust: {
    term: "Trust",
    definition:
      "Figura del Derecho anglosajón por la que una persona (settlor) transmite bienes a un fiduciario (trustee) para que los administre en beneficio de terceros (beneficiaries).",
    practice:
      "El Derecho español no regula el trust y España no ha ratificado el Convenio de La Haya de 1985 sobre la ley aplicable al trust. Cuando un trust extranjero tiene bienes o beneficiarios en España, hay que analizar caso por caso sus efectos civiles, registrales y fiscales.",
  },
  "insolvencia-transfronteriza": {
    term: "Insolvencia transfronteriza",
    definition:
      "Insolvencia de un deudor con bienes, acreedores o actividad en varios Estados. En la Unión Europea la regula el Reglamento (UE) 2015/848, que atribuye el procedimiento principal a los tribunales del Estado donde el deudor tiene su centro de intereses principales.",
    practice:
      "El procedimiento principal produce efectos en toda la Unión, aunque pueden abrirse procedimientos secundarios donde el deudor tenga un establecimiento. Fuera de la Unión se aplica el texto refundido de la Ley Concursal.",
  },
  "exoneracion-pasivo-insatisfecho": {
    term: "Exoneración del pasivo insatisfecho (segunda oportunidad)",
    definition:
      "Mecanismo concursal que permite a una persona física deudora de buena fe quedar liberada de las deudas que no ha podido pagar. Lo regula el texto refundido de la Ley Concursal, reformado por la Ley 16/2022.",
    practice:
      "Puede obtenerse tras la liquidación de los bienes o mediante un plan de pagos. Algunas deudas, como los alimentos o parte de los créditos públicos, no se pueden exonerar o solo dentro de ciertos límites.",
  },
  "competencia-judicial-internacional": {
    term: "Competencia judicial internacional",
    definition:
      "Determina si los tribunales de un país pueden conocer de un asunto con elementos extranjeros. En España se rige por los reglamentos europeos, los convenios internacionales y, en su defecto, por la Ley Orgánica del Poder Judicial (artículos 22 y siguientes).",
    practice:
      "Es la primera cuestión de cualquier litigio internacional: si se demanda ante un tribunal que no es competente, el proceso puede terminar sin que se llegue a discutir el fondo.",
  },
  "reglamento-bruselas-i-bis": {
    term: "Reglamento Bruselas I bis",
    definition:
      "Reglamento (UE) 1215/2012 relativo a la competencia judicial, el reconocimiento y la ejecución de resoluciones en materia civil y mercantil dentro de la Unión Europea. Se aplica a las demandas presentadas desde el 10 de enero de 2015.",
    practice:
      "Como regla general se demanda en el Estado del domicilio del demandado, con foros especiales para contratos, daños y consumidores. Las sentencias de un Estado miembro se ejecutan en los demás sin exequátur.",
  },
  "reglamento-roma-i": {
    term: "Reglamento Roma I",
    definition:
      "Reglamento (CE) 593/2008 sobre la ley aplicable a las obligaciones contractuales en los Estados de la Unión Europea, salvo Dinamarca.",
    practice:
      "Las partes pueden elegir la ley que rige su contrato. Si no la eligen, el reglamento fija reglas según el tipo de contrato (compraventa, servicios, distribución, franquicia) y protege especialmente a consumidores y trabajadores.",
  },
  "reglamento-roma-ii": {
    term: "Reglamento Roma II",
    definition:
      "Reglamento (CE) 864/2007 sobre la ley aplicable a las obligaciones extracontractuales, como los daños, la competencia desleal o el enriquecimiento injusto.",
    practice:
      "La regla general es la ley del país donde se produce el daño, con independencia de dónde ocurrió el hecho que lo causó. Hay reglas especiales para la responsabilidad por productos, la competencia desleal o los daños medioambientales.",
  },
  "clausula-de-sumision": {
    term: "Cláusula de sumisión",
    definition:
      "Pacto por el que las partes de un contrato eligen los tribunales que resolverán sus disputas. En la Unión Europea la regula el artículo 25 del Reglamento (UE) 1215/2012.",
    practice:
      "Debe constar por escrito o en una forma admitida por los usos del comercio internacional. Bien redactada, evita discusiones sobre dónde litigar y permite prever el coste y la duración de un posible pleito.",
  },
  "arbitraje-internacional": {
    term: "Arbitraje internacional",
    definition:
      "Método de resolución de controversias en el que las partes encargan la decisión a uno o varios árbitros en lugar de a los tribunales. En España se regula en la Ley 60/2003 de Arbitraje.",
    practice:
      "El laudo es definitivo y solo admite una acción de anulación por motivos tasados. Gracias al Convenio de Nueva York de 1958, puede ejecutarse en la gran mayoría de los países.",
  },
  "convenio-nueva-york-1958": {
    term: "Convenio de Nueva York de 1958",
    definition:
      "Convención de las Naciones Unidas sobre el Reconocimiento y la Ejecución de las Sentencias Arbitrales Extranjeras, hecha en Nueva York en 1958.",
    practice:
      "Obliga a los Estados parte a respetar los acuerdos de arbitraje y a ejecutar los laudos extranjeros, que solo pueden rechazarse por motivos tasados. España la aplica a todos los laudos extranjeros, también a los dictados en Estados que no son parte.",
  },
  "notificacion-internacional": {
    term: "Notificación internacional",
    definition:
      "Entrega formal de demandas y otros documentos judiciales a una persona que reside en otro país. Entre Estados de la Unión Europea se rige por el Reglamento (UE) 2020/1784; con otros países, por el Convenio de La Haya de 1965 o por tratados bilaterales.",
    practice:
      "Una notificación defectuosa puede impedir después que la sentencia se reconozca en el país del demandado. Por eso conviene planificarla desde el principio, incluida la traducción de los documentos.",
  },
  "proceso-monitorio-europeo": {
    term: "Proceso monitorio europeo",
    definition:
      "Procedimiento creado por el Reglamento (CE) 1896/2006 para reclamar deudas de dinero líquidas y vencidas en asuntos transfronterizos dentro de la Unión Europea, mediante formularios normalizados.",
    practice:
      "Si el deudor no se opone en los 30 días siguientes a la notificación, el requerimiento se declara ejecutivo y puede ejecutarse en los demás Estados miembros sin exequátur.",
  },
  "litispendencia-internacional": {
    term: "Litispendencia internacional",
    definition:
      "Situación que se produce cuando el mismo litigio, entre las mismas partes y con el mismo objeto, está pendiente ante tribunales de dos países distintos.",
    practice:
      "En la Unión Europea, el tribunal ante el que se presentó la segunda demanda suspende el proceso hasta que el primero decida sobre su competencia (artículo 29 del Reglamento (UE) 1215/2012). Presentar la demanda primero puede ser decisivo.",
  },
  "medidas-cautelares": {
    term: "Medidas cautelares",
    definition:
      "Decisiones judiciales provisionales que aseguran que la sentencia que se dicte pueda cumplirse, como el embargo preventivo, la anotación preventiva de demanda o la prohibición de disponer (artículos 721 y siguientes de la Ley de Enjuiciamiento Civil).",
    practice:
      "Exigen acreditar apariencia de buen derecho y peligro por la demora del proceso, y normalmente prestar caución. En asuntos internacionales pueden pedirse en España aunque el fondo se discuta en otro país.",
  },
  masc: {
    term: "Medios adecuados de solución de controversias (MASC)",
    definition:
      "Actividades de negociación previas al proceso civil, como la mediación, la conciliación o la oferta vinculante confidencial, reguladas por la Ley Orgánica 1/2025 de medidas en materia de eficiencia del Servicio Público de Justicia.",
    practice:
      "Desde el 3 de abril de 2025, haber intentado uno de estos medios es, con carácter general, requisito para presentar una demanda civil o mercantil, con las excepciones que prevé la ley.",
  },
  "competencia-desleal": {
    term: "Competencia desleal",
    definition:
      "Conductas contrarias a la buena fe en el mercado, como los actos de confusión, engaño, denigración o imitación y la violación de secretos empresariales, reguladas por la Ley 3/1991 de Competencia Desleal.",
    practice:
      "Permite pedir que cese la conducta, que se eliminen sus efectos y que se indemnicen los daños. Cuando el competidor actúa desde otro país, la ley aplicable se determina, como regla general, por el Reglamento Roma II.",
  },
  "orden-europea-detencion-entrega": {
    term: "Orden europea de detención y entrega (OEDE)",
    definition:
      "Resolución judicial de un Estado de la Unión Europea para que otro Estado miembro detenga y le entregue a una persona para juzgarla o para que cumpla una pena. Sustituye a la extradición entre los Estados de la Unión (Decisión Marco 2002/584/JAI).",
    practice:
      "En España la regula la Ley 23/2014 de reconocimiento mutuo y la tramita la Audiencia Nacional. Los motivos para denegarla son tasados y, para una lista de delitos, no se exige que el hecho sea delito en ambos países.",
  },
  "extradicion-pasiva": {
    term: "Extradición pasiva",
    definition:
      "Procedimiento por el que España entrega a un Estado que no pertenece a la Unión Europea a una persona reclamada para ser juzgada o cumplir una condena. Se rige por los tratados aplicables y por la Ley 4/1985 de Extradición Pasiva.",
    practice:
      "Tiene una fase judicial ante la Audiencia Nacional y una decisión final del Gobierno. Puede denegarse, entre otros motivos, por tratarse de delitos políticos o por falta de garantías sobre los derechos fundamentales de la persona reclamada.",
  },
  "notificacion-roja-interpol": {
    term: "Notificación roja de Interpol",
    definition:
      "Solicitud que Interpol difunde, a petición de un país miembro, para localizar a una persona y detenerla provisionalmente con vistas a su extradición o entrega.",
    practice:
      "No es una orden internacional de detención: cada Estado decide qué efectos le da según su Derecho. Si no cumple las normas de Interpol, puede pedirse su revisión o supresión ante la Comisión de Control de los Ficheros de Interpol.",
  },
  "responsabilidad-penal-persona-juridica": {
    term: "Responsabilidad penal de la persona jurídica",
    definition:
      "Posibilidad de condenar penalmente a una empresa por determinados delitos cometidos en su nombre y en su beneficio por sus administradores o empleados (artículo 31 bis del Código Penal).",
    practice:
      "La empresa puede quedar exenta si, antes del delito, tenía implantado un modelo de organización y gestión eficaz para prevenirlo (compliance penal). Las penas van desde multas e inhabilitaciones hasta, en los casos más graves, la disolución.",
  },
  "blanqueo-de-capitales": {
    term: "Blanqueo de capitales",
    definition:
      "Delito que consiste en adquirir, poseer, utilizar, convertir o transmitir bienes sabiendo que proceden de una actividad delictiva, o en ocultar o encubrir su origen (artículo 301 del Código Penal).",
    practice:
      "Además del delito, la Ley 10/2010 impone a bancos, notarios y otros sujetos obligados, entre ellos los abogados en determinadas operaciones, deberes de diligencia debida y de comunicación de operaciones sospechosas.",
  },
  "traduccion-jurada": {
    term: "Traducción jurada",
    definition:
      "Traducción firmada y sellada por un traductor-intérprete jurado nombrado por el Ministerio de Asuntos Exteriores, que certifica su fidelidad y le da validez oficial en España.",
    practice:
      "Suele exigirse para presentar documentos extranjeros ante tribunales, notarías y registros. Antes de traducirlo, el documento puede necesitar la apostilla o la legalización que acredita su autenticidad.",
  },
};

export default es;
