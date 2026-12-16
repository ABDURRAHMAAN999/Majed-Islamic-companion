export type NamazPostureId =
  | "TAKBIR"
  | "QIYAM"
  | "RUKU"
  | "SUJOOD"
  | "TASHAHHUD"
  | "SALAAM";

export interface NamazPostureStep {
  id: NamazPostureId;
  order: number;
  name: string;
  arabic: string;
  transliteration: string;
  instruction: string;
  kidTip: string;
  elderNote: string;
  durationSec: number;
}

export const NAMAZ_STEPS: NamazPostureStep[] = [
  {
    id: "TAKBIR",
    order: 1,
    name: "Takbir-e-Tahrimah",
    arabic: "اللَّهُ أَكْبَرُ",
    transliteration: "Allahu Akbar",
    instruction:
      "Face the Qibla calmly, raise both hands toward shoulders or ears, and say Allahu Akbar.",
    kidTip: "Stand tall and raise both hands neatly before folding them.",
    elderNote: "Raise hands comfortably without straining your shoulders.",
    durationSec: 4,
  },
  {
    id: "QIYAM",
    order: 2,
    name: "Qiyam (Standing)",
    arabic: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
    transliteration: "Bismillahir Rahmanir Rahim",
    instruction:
      "Stand upright, place your right hand over your left hand, and recite with focus.",
    kidTip: "Look gently toward the spot where your forehead will rest.",
    elderNote: "Sit on a chair if standing causes pain or dizziness.",
    durationSec: 6,
  },
  {
    id: "RUKU",
    order: 3,
    name: "Ruku (Bowing)",
    arabic: "سُبْحَانَ رَبِّيَ الْعَظِيمِ",
    transliteration: "Subhana Rabbiyal Azim",
    instruction:
      "Bow forward from the hips with your back steady and hands resting on your knees.",
    kidTip: "Keep your back flat and calm.",
    elderNote: "Bend only as comfortably as your back and balance allow.",
    durationSec: 5,
  },
  {
    id: "SUJOOD",
    order: 4,
    name: "Sujood (Prostration)",
    arabic: "سُبْحَانَ رَبِّيَ الْأَعْلَى",
    transliteration: "Subhana Rabbiyal A'la",
    instruction:
      "Lower into prostration with forehead, nose, palms, knees, and toes on the ground.",
    kidTip: "Lift your forearms off the floor.",
    elderNote: "Use extra mat padding under knees, or bow seated if needed.",
    durationSec: 6,
  },
  {
    id: "TASHAHHUD",
    order: 5,
    name: "Tashahhud (Sitting)",
    arabic: "التَّحِيَّاتُ لِلَّهِ",
    transliteration: "At-Tahiyyatu Lillahi",
    instruction:
      "Sit calmly with hands on your thighs while reciting Tashahhud and Durood.",
    kidTip: "Sit neatly and follow each phrase.",
    elderNote: "Choose whatever sitting position or chair supports your joints best.",
    durationSec: 6,
  },
  {
    id: "SALAAM",
    order: 6,
    name: "Salaam (Ending)",
    arabic: "السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ",
    transliteration: "Assalamu Alaikum wa Rahmatullah",
    instruction:
      "Turn your head right and then left to finish the prayer with Salaam.",
    kidTip: "Turn smoothly—first to the right, then to the left.",
    elderNote: "Turn your head gently within a comfortable range.",
    durationSec: 4,
  },
];