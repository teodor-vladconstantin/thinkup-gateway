// ponytail: static figures checked in the intranet; stage 3 fetches them instead.
export const IMPACT_CHECKED = "17 decembrie 2026";

export const IMPACT = [
  { id: "participants", value: "700", suffix: "+", label: "participanți", how: "Suma participanților din rapoartele a 7 proiecte care au raportat un număr." },
  { id: "schools", value: "25", suffix: "", label: "licee partenere", how: "Licee cu statut de partener în evidența ThinkUp." },
  { id: "counties", value: "12", suffix: "", label: "județe", how: "Județele în care avem licee partenere." },
  { id: "ambassadors", value: "25", suffix: "", label: "elevi ambasadori", how: "Elevi ambasadori activi." },
  { id: "projects", value: "20", suffix: "+", label: "proiecte", how: "Proiecte înscrise în cele două challenge-uri." },
] as const;

export const COUNTIES = [
  "Arad", "Brașov", "Buzău", "Cluj", "Dolj", "Gorj",
  "Hunedoara", "Mehedinți", "Mureș", "Olt", "Suceava", "Vrancea",
];

export const PROJECTS = [
  {
    title: "ThinkAI",
    participants: "aprox. 200",
    text: "Eveniment deschis despre inteligența artificială, la Casa de Cultură din Corabia. Participanții au discutat cu un invitat din antreprenoriat și marketing și au încercat pe loc instrumente AI.",
  },
  {
    title: "Dezbaterile. Primul pas spre viitorul tău",
    participants: "aprox. 230",
    text: "Sesiuni și meciuri de dezbateri într-un colegiu din Hunedoara. Elevii au învățat să își construiască argumentele, să asculte și să răspundă.",
  },
  {
    title: "Atelier de educație financiară",
    participants: "108",
    text: "Atelier interactiv despre gestionarea banilor. Peste 92% dintre participanți au dat calificativul excelent.",
  },
];
