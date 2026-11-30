import type { GlossaryText } from "./index";

const en: Record<string, GlossaryText> = {
  "residencia-habitual": {
    term: "Habitual residence",
    definition:
      "The place where a person has the stable centre of their personal, family and professional life. It is the main connecting factor in the EU family and succession regulations: it decides which courts have jurisdiction and, often, which law applies.",
    practice:
      "It is not determined only by local registration or nationality. Courts look at the length and purpose of the stay, the children's schooling, work and tax residence, and a recent move can change which court has jurisdiction.",
  },
  "responsabilidad-parental": {
    term: "Parental responsibility",
    definition:
      "All rights and duties relating to a child's person and property: custody, contact and decisions on the child's residence, education or health. Under Spanish law it corresponds to patria potestad.",
    practice:
      "When a family is spread across several countries, the courts of the child's habitual residence generally decide on it, under Regulation (EU) 2019/1111 and the 1996 Hague Convention.",
  },
  "reglamento-bruselas-ii-ter": {
    term: "Brussels II ter Regulation",
    definition:
      "Regulation (EU) 2019/1111 on jurisdiction, recognition and enforcement of decisions in matrimonial matters and matters of parental responsibility, and on international child abduction within the European Union. It applies to proceedings started on or after 1 August 2022.",
    practice:
      "It replaced the Brussels II bis Regulation. It abolishes exequatur for decisions on parental responsibility, strengthens the child's right to be heard and does not apply in Denmark.",
  },
  "reglamento-roma-iii": {
    term: "Rome III Regulation",
    definition:
      "Regulation (EU) 1259/2010, which determines the law applicable to divorce and legal separation in the EU Member States taking part in this enhanced cooperation, including Spain.",
    practice:
      "Spouses can agree on the applicable law, for example the law of their habitual residence or of the nationality of one of them. If they make no choice, the law of their common habitual residence applies first.",
  },
  "convenio-la-haya-1980-sustraccion-menores": {
    term: "1980 Hague Child Abduction Convention",
    definition:
      "International treaty of 25 October 1980 on the civil aspects of international child abduction. Its aim is the prompt return of a child wrongfully removed or retained to the State of their habitual residence.",
    practice:
      "It applies to children under 16 between Contracting States. If the application is made within one year of the removal, return is ordered as a rule and can only be refused on the limited grounds in the Convention, such as a grave risk to the child.",
  },
  "autoridad-central": {
    term: "Central Authority",
    definition:
      "Body designated by each State to cooperate under international family conventions and regulations: it receives and processes applications for the return of children, for contact or for the recovery of maintenance. In Spain it sits within the ministry responsible for justice.",
    practice:
      "It helps locate the child or the debtor and promotes amicable solutions, but it does not replace legal representation in the court proceedings, where the outcome is decided.",
  },
  "pension-alimentos-internacional": {
    term: "International child and spousal maintenance",
    definition:
      "The obligation to pay maintenance to children, a former spouse or other relatives when creditor and debtor live in different countries. In the EU it is governed by Regulation (EC) 4/2009 and, for the applicable law, by the 2007 Hague Protocol.",
    practice:
      "Decisions given in a State bound by the Protocol are enforced in the other Member States without exequatur, and Central Authorities cooperate to locate the debtor and recover the debt.",
  },
  "pension-compensatoria": {
    term: "Compensatory pension (pensión compensatoria)",
    definition:
      "A payment that a spouse may claim when separation or divorce leaves them economically unbalanced compared with the other spouse and worse off than during the marriage (Article 97 of the Spanish Civil Code).",
    practice:
      "It can be set for a limited time, indefinitely or as a lump sum. Age, dedication to the family, length of the marriage and both spouses' assets are taken into account. It is not maintenance: it depends on the imbalance, not on need.",
  },
  "regimen-economico-matrimonial": {
    term: "Matrimonial property regime",
    definition:
      "The rules governing spouses' property relations with each other and with third parties, such as community of property or separation of property. For international marriages entered into on or after 29 January 2019, the applicable law is determined by Regulation (EU) 2016/1103.",
    practice:
      "Spouses can choose the law of the habitual residence or nationality of either of them. If they make no choice, the law of their first common habitual residence after the marriage applies first.",
  },
  "capitulaciones-matrimoniales": {
    term: "Marital agreement (capitulaciones matrimoniales)",
    definition:
      "Agreement executed as a public deed by which spouses, before or after marrying, establish, change or replace their matrimonial property regime (Articles 1325 et seq. of the Spanish Civil Code).",
    practice:
      "It is especially useful in marriages with international elements, as it can fix the applicable law and avoid disputes when the assets are divided. To be effective against third parties it must be entered in the Civil Registry.",
  },
  "convenio-regulador": {
    term: "Separation or divorce agreement (convenio regulador)",
    definition:
      "Document in which spouses agree on the terms of their separation or divorce: custody and contact, use of the family home, maintenance, compensatory pension and division of the matrimonial property (Article 90 of the Spanish Civil Code).",
    practice:
      "If there are minor children it must be approved by a judge, with the Public Prosecutor taking part. Without minor children it can be formalised before a notary or a court clerk.",
  },
  "custodia-compartida": {
    term: "Joint custody",
    definition:
      "Custody arrangement in which both parents share time with the children on a regular rotating basis after the separation (Article 92 of the Spanish Civil Code).",
    practice:
      "The Spanish Supreme Court considers it normal and even desirable when it serves the child's best interests. In international cases, the distance between countries affects whether it is workable and usually calls for a detailed parenting plan.",
  },
  "divorcio-ante-notario": {
    term: "Divorce before a notary",
    definition:
      "Divorce by mutual consent executed as a public deed before a Spanish notary, without court proceedings, available since the Voluntary Jurisdiction Act 15/2015 (Articles 82 and 87 of the Spanish Civil Code).",
    practice:
      "It is only possible if there are no unemancipated minor children or adult children with support measures in their parents' care, at least three months have passed since the wedding and both spouses are assisted by a lawyer.",
  },
  exequatur: {
    term: "Exequatur",
    definition:
      "Procedure by which a judgment given in another country is recognised and declared enforceable in Spain. For judgments from non-EU States it is governed, unless a treaty applies, by Spanish Law 29/2015 on international legal cooperation in civil matters.",
    practice:
      "Within the EU most regulations, such as Brussels I bis and Brussels II ter, have abolished it: the judgment is enforced directly, although the other party can object on limited grounds.",
  },
  "reglamento-europeo-sucesiones": {
    term: "EU Succession Regulation",
    definition:
      "Regulation (EU) 650/2012, which determines which courts have jurisdiction and which law applies to cross-border successions, and creates the European Certificate of Succession. It applies to the estates of people who died on or after 17 August 2015.",
    practice:
      "As a rule, the whole succession is governed by the law of the State of the deceased's last habitual residence, wherever the assets are, unless they chose the law of their nationality. It does not apply in Denmark or Ireland.",
  },
  "certificado-sucesorio-europeo": {
    term: "European Certificate of Succession",
    definition:
      "Uniform document created by Regulation (EU) 650/2012 that allows heirs, legatees, executors and estate administrators to prove their status and powers in another Member State.",
    practice:
      "It takes effect in all Member States without any special procedure and can be used to register assets in property registers. In Spain it is issued by notaries or by the courts, depending on the case.",
  },
  "eleccion-ley-sucesoria": {
    term: "Choice of law for succession (professio iuris)",
    definition:
      "A person's right to choose that their succession be governed by the law of the State of their nationality instead of the law of their last habitual residence (Article 22 of Regulation (EU) 650/2012).",
    practice:
      "The choice must be made expressly in a disposition of property upon death, usually the will, or be clearly shown by its terms. It is a common tool for foreigners living in Spain who want their estate to follow the law of their own country.",
  },
  legitima: {
    term: "Forced heirship (legítima)",
    definition:
      "The share of an estate that Spanish law reserves for certain heirs (descendants, failing them ascendants, and the surviving spouse) and that the testator cannot freely dispose of (Article 806 of the Spanish Civil Code).",
    practice:
      "Under the common Spanish Civil Code, the descendants' share is two thirds of the estate, one third of which can be used to favour some of them. Several regions with their own civil law regulate it differently, and another law may apply in cross-border successions.",
  },
  "heredero-y-legatario": {
    term: "Heir and legatee",
    definition:
      "An heir succeeds the deceased universally, receiving all of their assets and rights and also their debts. A legatee receives specific assets or rights.",
    practice:
      "The difference matters for debts: an heir who accepts unconditionally is also liable with their own assets, while a legatee is, as a rule, not liable for them.",
  },
  "beneficio-de-inventario": {
    term: "Acceptance with benefit of inventory",
    definition:
      "Way of accepting an inheritance under which the heir is liable for debts and charges only up to the value of the inherited assets, without risking their own property (Articles 1010 et seq. of the Spanish Civil Code).",
    practice:
      "An inventory must be drawn up within the legal time limits and the procedure can be handled before a notary. It is advisable when the extent of the deceased's debts is unknown, including estates with assets in several countries.",
  },
  "declaracion-de-herederos": {
    term: "Declaration of heirs on intestacy",
    definition:
      "Act that establishes who the heirs are when a person dies without a will, according to the order of succession set by law.",
    practice:
      "Since Law 15/2015 it is handled before a notary when the heirs are relatives of the deceased; if the State inherits, the declaration is made by the public administration. In cross-border estates, the first step is to determine which law governs the succession.",
  },
  "testamento-olografo": {
    term: "Holographic will",
    definition:
      "A will written entirely and signed by hand by the testator, stating the year, month and day it was made (Article 688 of the Spanish Civil Code). Only adults can make one.",
    practice:
      "To take effect it must be verified and recorded before a notary within five years of the death. As no professional is involved, it is more likely to contain mistakes or be challenged.",
  },
  "impuesto-sucesiones-no-residentes": {
    term: "Spanish inheritance tax for non-residents",
    definition:
      "Taxation in Spain of estates where the deceased or the heirs are not resident in Spain, governed by Law 29/1987 on Inheritance and Gift Tax.",
    practice:
      "Following the judgment of the Court of Justice of the European Union of 3 September 2014 (Case C-127/12), non-residents can apply the regional rules, with their reductions and allowances, instead of the State rules.",
  },
  trust: {
    term: "Trust",
    definition:
      "Common law arrangement by which a person (the settlor) transfers assets to a trustee to manage for the benefit of others (the beneficiaries).",
    practice:
      "Spanish law does not regulate trusts and Spain has not ratified the 1985 Hague Trusts Convention. When a foreign trust holds assets or has beneficiaries in Spain, its civil, registration and tax effects must be analysed case by case.",
  },
  "insolvencia-transfronteriza": {
    term: "Cross-border insolvency",
    definition:
      "Insolvency of a debtor with assets, creditors or business in several States. In the EU it is governed by Regulation (EU) 2015/848, which gives jurisdiction for the main proceedings to the courts of the State where the debtor has its centre of main interests.",
    practice:
      "The main proceedings take effect throughout the EU, although secondary proceedings can be opened where the debtor has an establishment. Outside the EU, the Spanish Insolvency Act applies.",
  },
  "exoneracion-pasivo-insatisfecho": {
    term: "Debt discharge (second chance)",
    definition:
      "Insolvency mechanism that allows an individual debtor acting in good faith to be released from debts they could not pay. It is governed by the Spanish Insolvency Act, as amended by Law 16/2022.",
    practice:
      "It can be obtained after the assets are liquidated or through a payment plan. Some debts, such as maintenance or part of public-law claims, cannot be discharged or only within certain limits.",
  },
  "competencia-judicial-internacional": {
    term: "International jurisdiction",
    definition:
      "Determines whether a country's courts can hear a case with foreign elements. In Spain it is governed by EU regulations, international conventions and, failing these, the Judiciary Act (Articles 22 et seq.).",
    practice:
      "It is the first question in any cross-border dispute: if a claim is filed before a court without jurisdiction, the case can end without the merits ever being discussed.",
  },
  "reglamento-bruselas-i-bis": {
    term: "Brussels I bis Regulation",
    definition:
      "Regulation (EU) 1215/2012 on jurisdiction and the recognition and enforcement of judgments in civil and commercial matters within the European Union. It applies to claims filed on or after 10 January 2015.",
    practice:
      "As a rule, the defendant is sued in the State of their domicile, with special rules for contracts, torts and consumers. Judgments from one Member State are enforced in the others without exequatur.",
  },
  "reglamento-roma-i": {
    term: "Rome I Regulation",
    definition:
      "Regulation (EC) 593/2008 on the law applicable to contractual obligations in the EU Member States except Denmark.",
    practice:
      "The parties can choose the law governing their contract. If they do not, the Regulation sets rules by type of contract (sale, services, distribution, franchise) and gives special protection to consumers and employees.",
  },
  "reglamento-roma-ii": {
    term: "Rome II Regulation",
    definition:
      "Regulation (EC) 864/2007 on the law applicable to non-contractual obligations, such as torts, unfair competition or unjust enrichment.",
    practice:
      "The general rule is the law of the country where the damage occurs, regardless of where the event that caused it took place. There are special rules for product liability, unfair competition and environmental damage.",
  },
  "clausula-de-sumision": {
    term: "Jurisdiction clause",
    definition:
      "Agreement by which the parties to a contract choose the courts that will settle their disputes. In the EU it is governed by Article 25 of Regulation (EU) 1215/2012.",
    practice:
      "It must be in writing or in a form accepted by international trade usage. Well drafted, it avoids arguments about where to litigate and makes the cost and length of a possible lawsuit easier to predict.",
  },
  "arbitraje-internacional": {
    term: "International arbitration",
    definition:
      "Dispute resolution method in which the parties entrust the decision to one or more arbitrators instead of the courts. In Spain it is governed by the Arbitration Act 60/2003.",
    practice:
      "The award is final and can only be challenged through an annulment action on limited grounds. Thanks to the 1958 New York Convention, it can be enforced in the vast majority of countries.",
  },
  "convenio-nueva-york-1958": {
    term: "1958 New York Convention",
    definition:
      "United Nations Convention on the Recognition and Enforcement of Foreign Arbitral Awards, signed in New York in 1958.",
    practice:
      "It requires Contracting States to respect arbitration agreements and to enforce foreign awards, which can only be refused on limited grounds. Spain applies it to all foreign awards, including those made in non-Contracting States.",
  },
  "notificacion-internacional": {
    term: "Cross-border service of documents",
    definition:
      "Formal delivery of claims and other court documents to a person living in another country. Between EU Member States it is governed by Regulation (EU) 2020/1784; with other countries, by the 1965 Hague Service Convention or bilateral treaties.",
    practice:
      "Defective service can later prevent the judgment from being recognised in the defendant's country. It should therefore be planned from the outset, including the translation of documents.",
  },
  "proceso-monitorio-europeo": {
    term: "European order for payment procedure",
    definition:
      "Procedure created by Regulation (EC) 1896/2006 to recover uncontested, due and liquid monetary claims in cross-border cases within the EU, using standard forms.",
    practice:
      "If the debtor does not object within 30 days of service, the order is declared enforceable and can be enforced in the other Member States without exequatur.",
  },
  "litispendencia-internacional": {
    term: "International lis pendens",
    definition:
      "Situation in which the same dispute, between the same parties and with the same subject matter, is pending before the courts of two different countries.",
    practice:
      "In the EU, the court where the second claim was filed stays its proceedings until the first court decides on its jurisdiction (Article 29 of Regulation (EU) 1215/2012). Filing first can be decisive.",
  },
  "medidas-cautelares": {
    term: "Interim measures",
    definition:
      "Provisional court orders that ensure a future judgment can be enforced, such as a preventive attachment, a precautionary entry of the claim in a register or a ban on disposing of assets (Articles 721 et seq. of the Spanish Civil Procedure Act).",
    practice:
      "They require showing a good arguable case and a risk caused by the length of the proceedings, and usually providing security. In cross-border cases they can be sought in Spain even if the merits are heard in another country.",
  },
  masc: {
    term: "Appropriate dispute resolution methods (MASC)",
    definition:
      "Negotiation steps before civil proceedings, such as mediation, conciliation or a confidential binding offer, regulated by Spanish Organic Law 1/2025 on the efficiency of the public justice service.",
    practice:
      "Since 3 April 2025, having tried one of these methods is, as a general rule, a requirement for filing a civil or commercial claim in Spain, subject to the exceptions set out in the law.",
  },
  "competencia-desleal": {
    term: "Unfair competition",
    definition:
      "Conduct contrary to good faith in the market, such as acts of confusion, deception, denigration or imitation and the breach of trade secrets, governed by the Spanish Unfair Competition Act 3/1991.",
    practice:
      "It allows claims to stop the conduct, remove its effects and recover damages. When the competitor acts from another country, the applicable law is generally determined by the Rome II Regulation.",
  },
  "orden-europea-detencion-entrega": {
    term: "European Arrest Warrant (EAW)",
    definition:
      "Judicial decision by an EU Member State asking another Member State to arrest and surrender a person for prosecution or to serve a sentence. It replaces extradition between EU States (Framework Decision 2002/584/JHA).",
    practice:
      "In Spain it is governed by Law 23/2014 on mutual recognition and handled by the Audiencia Nacional. The grounds for refusal are limited and, for a list of offences, double criminality is not required.",
  },
  "extradicion-pasiva": {
    term: "Extradition from Spain (passive extradition)",
    definition:
      "Procedure by which Spain surrenders to a non-EU State a person wanted for trial or to serve a sentence. It is governed by the applicable treaties and by the Passive Extradition Act 4/1985.",
    practice:
      "It has a judicial phase before the Audiencia Nacional and a final decision by the Government. It can be refused, among other reasons, for political offences or where there are no guarantees for the fundamental rights of the person sought.",
  },
  "notificacion-roja-interpol": {
    term: "INTERPOL Red Notice",
    definition:
      "Request circulated by INTERPOL, at the request of a member country, to locate a person and arrest them provisionally pending extradition or surrender.",
    practice:
      "It is not an international arrest warrant: each State decides what effect to give it under its own law. If it does not comply with INTERPOL's rules, its review or deletion can be requested before the Commission for the Control of INTERPOL's Files.",
  },
  "responsabilidad-penal-persona-juridica": {
    term: "Corporate criminal liability",
    definition:
      "The possibility of convicting a company of certain offences committed on its behalf and for its benefit by its directors or employees (Article 31 bis of the Spanish Criminal Code).",
    practice:
      "The company may be exempt if, before the offence, it had an effective organisational and management model in place to prevent it (criminal compliance). Penalties range from fines and disqualifications to, in the most serious cases, dissolution.",
  },
  "blanqueo-de-capitales": {
    term: "Money laundering",
    definition:
      "Offence of acquiring, holding, using, converting or transferring assets knowing that they come from criminal activity, or of hiding or disguising their origin (Article 301 of the Spanish Criminal Code).",
    practice:
      "Beyond the offence itself, Law 10/2010 imposes due diligence and suspicious transaction reporting duties on banks, notaries and other obliged entities, including lawyers in certain transactions.",
  },
  "traduccion-jurada": {
    term: "Sworn translation",
    definition:
      "Translation signed and stamped by a sworn translator-interpreter appointed by the Spanish Ministry of Foreign Affairs, which certifies its accuracy and gives it official validity in Spain.",
    practice:
      "It is usually required to file foreign documents with courts, notaries and registries. Before translation, the document may need an apostille or legalisation to prove its authenticity.",
  },
};

export default en;
