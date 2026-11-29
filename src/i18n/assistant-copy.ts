import { getDictionary, type SiteDictionary } from "./index";
import type { AssistantLocale } from "./assistant-locales";
import type { MigratedLocale } from "../data/localized-routes";

type AssistantCopy = Pick<SiteDictionary,
  | "aiTitle" | "aiModeLive" | "aiModeLocal" | "aiUserRole" | "aiThinking" | "aiCitationsLabel"
  | "aiFallbackIntro" | "aiFallbackFollowup" | "aiPrivacyNote" | "aiWelcome1" | "aiWelcome2"
  | "ariaAiPrompts" | "ariaAiInput" | "aiInputPlaceholder" | "aiSubmitBtn"
  | "aiChip1Prompt" | "aiChip1Label" | "aiChip2Prompt" | "aiChip2Label"
  | "aiChip3Prompt" | "aiChip3Label" | "aiChip4Prompt" | "aiChip4Label"
  | "aiUrgentBadge" | "aiUrgentTitle" | "aiUrgentDesc" | "aiUrgentCta" | "aiUrgentSec"
  | "aiLegalBadge" | "aiLegalTitle" | "aiLegalDesc" | "aiLegalCta" | "aiLegalSec"
  | "aiInitBadge" | "aiInitTitle" | "aiInitDesc" | "aiInitCta" | "aiInitSec"
>;

const migratedCopy: Record<MigratedLocale, AssistantCopy> = {
  fr: {
    aiTitle: "Assistant juridique RRYP",
    aiModeLive: "Réponse générée par IA",
    aiModeLocal: "Recherche dans les publications",
    aiUserRole: "Vous",
    aiThinking: "Recherche en cours…",
    aiCitationsLabel: "Publications de RRYP",
    aiFallbackIntro: "Voici des publications du cabinet en rapport avec votre question.",
    aiFallbackFollowup: "Essayez un sujet plus précis, par exemple le divorce international, une succession ou un contrat.",
    aiPrivacyNote: "Posez une question générale sans noms, pièces ni informations confidentielles. Si l’assistant est disponible, la question est envoyée à Groq pour préparer la réponse.",
    aiWelcome1: "Posez une question générale sur une affaire internationale liée à l’Espagne.",
    aiWelcome2: "Vous pouvez consulter les publications du cabinet ou demander un rendez-vous. L’équipe reçoit en espagnol ou en anglais.",
    ariaAiPrompts: "Exemples de questions",
    ariaAiInput: "Votre question",
    aiInputPlaceholder: "Écrivez votre question",
    aiSubmitBtn: "Envoyer",
    aiChip1Label: "Divorce international",
    aiChip1Prompt: "Quelles questions faut-il examiner lors d’un divorce international lié à l’Espagne ?",
    aiChip2Label: "Succession internationale",
    aiChip2Prompt: "Comment aborder une succession internationale avec des biens en Espagne ?",
    aiChip3Label: "Garde d’un enfant",
    aiChip3Prompt: "Quelles questions se posent en cas de désaccord sur la garde d’un enfant entre deux pays ?",
    aiChip4Label: "Litige contractuel",
    aiChip4Prompt: "Quels éléments faut-il réunir avant d’examiner un litige contractuel international ?",
    aiUrgentBadge: "Échéance proche",
    aiUrgentTitle: "Consultation urgente (500 €)",
    aiUrgentDesc: "Si une échéance approche, vous pouvez demander une consultation urgente de 45 à 60 minutes.",
    aiUrgentCta: "Demander une consultation urgente",
    aiUrgentSec: "Contacter le cabinet sur WhatsApp",
    aiLegalBadge: "Consultation",
    aiLegalTitle: "Consultation juridique (350 €, TVA comprise)",
    aiLegalDesc: "Une consultation de 45 à 60 minutes pour examiner votre situation et discuter des prochaines démarches.",
    aiLegalCta: "Réserver une consultation",
    aiLegalSec: "Commencer par l’appel initial gratuit",
    aiInitBadge: "Premier contact",
    aiInitTitle: "Appel initial gratuit de 15 minutes",
    aiInitDesc: "L’équipe peut vous indiquer si votre demande relève de la pratique du cabinet.",
    aiInitCta: "Réserver un appel",
    aiInitSec: "Réserver une consultation juridique",
  },
  ar: {
    aiTitle: "المساعد القانوني من RRYP",
    aiModeLive: "إجابة مولّدة بالذكاء الاصطناعي",
    aiModeLocal: "البحث في منشورات المكتب",
    aiUserRole: "أنت",
    aiThinking: "جارٍ البحث…",
    aiCitationsLabel: "منشورات RRYP",
    aiFallbackIntro: "إليك منشورات من المكتب تتصل بموضوع سؤالك.",
    aiFallbackFollowup: "جرّب تحديد الموضوع أكثر، مثل الطلاق الدولي أو الميراث أو العقود.",
    aiPrivacyNote: "اطرح سؤالاً عاماً دون أسماء أو مستندات أو معلومات سرية. عندما تتوفر خدمة المساعد، يُرسل السؤال إلى Groq لإعداد الإجابة.",
    aiWelcome1: "اطرح سؤالاً عاماً عن قضية دولية مرتبطة بإسبانيا.",
    aiWelcome2: "يمكنك قراءة منشورات المكتب أو طلب موعد. تُجرى الاستشارات بالإسبانية أو الإنجليزية.",
    ariaAiPrompts: "أمثلة على الأسئلة",
    ariaAiInput: "سؤالك",
    aiInputPlaceholder: "اكتب سؤالك هنا",
    aiSubmitBtn: "إرسال",
    aiChip1Label: "الطلاق الدولي",
    aiChip1Prompt: "ما المسائل التي ينبغي دراستها في قضية طلاق دولي مرتبطة بإسبانيا؟",
    aiChip2Label: "الميراث الدولي",
    aiChip2Prompt: "كيف يمكن التعامل مع تركة دولية تضم أموالاً في إسبانيا؟",
    aiChip3Label: "حضانة الأطفال",
    aiChip3Prompt: "ما المسائل التي تطرح عند الخلاف على حضانة طفل بين بلدين؟",
    aiChip4Label: "نزاع تعاقدي",
    aiChip4Prompt: "ما المعلومات التي ينبغي جمعها قبل دراسة نزاع بشأن عقد دولي؟",
    aiUrgentBadge: "موعد نهائي قريب",
    aiUrgentTitle: "استشارة عاجلة (500 €)",
    aiUrgentDesc: "إذا كان هناك موعد نهائي قريب، يمكنك طلب استشارة عاجلة من 45 إلى 60 دقيقة.",
    aiUrgentCta: "اطلب استشارة عاجلة",
    aiUrgentSec: "تواصل عبر واتساب",
    aiLegalBadge: "استشارة",
    aiLegalTitle: "استشارة قانونية (350 € شاملة الضريبة)",
    aiLegalDesc: "استشارة من 45 إلى 60 دقيقة لتقييم وضعك ومناقشة الخطوات التالية.",
    aiLegalCta: "احجز استشارة",
    aiLegalSec: "ابدأ بمكالمة أولية مجانية",
    aiInitBadge: "التواصل الأول",
    aiInitTitle: "مكالمة أولية مجانية لمدة 15 دقيقة",
    aiInitDesc: "يمكن للفريق إرشادك إلى ما إذا كانت مسألتك تدخل ضمن اختصاص المكتب.",
    aiInitCta: "احجز مكالمة",
    aiInitSec: "احجز استشارة قانونية",
  },
};

export function getAssistantCopy(lang: AssistantLocale): AssistantCopy {
  return lang === "fr" || lang === "ar" ? migratedCopy[lang] : getDictionary(lang);
}
