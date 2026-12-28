// Short visual tasks for self-study. Spoken recitation still needs a listener.
export type ReadingCheck = { prompt: string; sample: string; explanation: string };

export const readingChecks: Record<string, ReadingCheck> = {
  fatha: {
    prompt: "Which sound is short, ba or bā? Point to it before reading.",
    sample: "بَ   بَا",
    explanation: "بَ is ba. In بَا the following Alif stretches the sound to bā. Try the pair again with تَ and تَا.",
  },
  kasra: {
    prompt: "Keep the letter the same. Which mark makes the sound bi?",
    sample: "بَ   بِ   بُ",
    explanation: "The short stroke below ب gives بِ, bi. Cover the dots on your worksheet only after checking which letter you are reading. The dot and the vowel mark do different jobs.",
  },
  damma: {
    prompt: "Find bu. Can you say it without holding the vowel?",
    sample: "بُو   بُ   بِ",
    explanation: "بُ is short. بُو has a Waw after the Damma and gives a longer bū. Keep your lips rounded for both.",
  },
  fathatain: {
    prompt: "In connected reading, which ending gives an rather than a?",
    sample: "كِتَابَ   كِتَابًا",
    explanation: "كِتَابًا ends in an when joined in this exercise. Look for two strokes. Ask your teacher to show you how the ending changes at a stop.",
  },
  kasratain: {
    prompt: "Which word ends in in when you keep reading?",
    sample: "بَيْتٍ   بَيْتِ",
    explanation: "بَيْتٍ has a double mark underneath. If both sound like bayti, point to the final marks and read the two endings separately.",
  },
  dammatain: {
    prompt: "Which ending adds an n sound in connected reading?",
    sample: "قَلَمُ   قَلَمٌ",
    explanation: "قَلَمٌ gives qalamun in this exercise. The final symbol adds the n sound. There is no written Noon to look for.",
  },
  sukoon: {
    prompt: "Can you finish this syllable without adding a vowel after the Noon?",
    sample: "مِنْ",
    explanation: "Read min. If you hear mina or mini, return to the small Sukoon above the Noon and try once more.",
  },
  shaddah: {
    prompt: "Which word asks you to hold the middle consonant together?",
    sample: "دَرَسَ   دَرَّسَ",
    explanation: "دَرَّسَ has a doubled rā. Hear the difference between darasa and darrasa. Keep the two parts joined without inserting another vowel.",
  },
  "madd-alif": {
    prompt: "Look for the Alif that takes a short a into a longer ā.",
    sample: "قَ   قَا   قَالَ",
    explanation: "Start with qa, then qā, then qāla. Hold the first vowel in قَالَ for two even counts and keep the last a short.",
  },
  "madd-waw": {
    prompt: "Both longer examples contain Waw. Which one sounds like ū?",
    sample: "نُ   نُو   نَوْ",
    explanation: "نُو is nū. Look back at the Damma on the Noon. نَوْ starts with Fatha and glides into aw. Try finding the same long ū in نُور.",
  },
  "madd-ya": {
    prompt: "Read the pair slowly. Where does the vowel stay steady instead of gliding?",
    sample: "فِي   فَيْ",
    explanation: "فِي is fī. The Kasra and Ya work together. فَيْ starts with Fatha and gives fay. Return to فِي and keep the long ī steady.",
  },
  "joining-letters": {
    prompt: "Where is the natural break in the pen stroke? Is this still one word?",
    sample: "سَلَام",
    explanation: "The Alif does not join to the following Meem. The gap is part of the spelling of one word, salām. Trace the letters from right to left.",
  },
  "word-reading": {
    prompt: "Hide the vowel marks for a moment. Can the consonants alone tell you which word to say?",
    sample: "كَتَبَ   كُتِبَ",
    explanation: "Both use kāf, tā and bā. Read the marks to get kataba and kutiba. If you guessed the second, begin with just كَ and كُ.",
  },
  "quranic-practice": {
    prompt: "Which letter closes the first word in the opening of Surah Al-Ikhlas?",
    sample: "قُلْ هُوَ",
    explanation: "The Lām closes qul. Go straight to the h sound of huwa. If you hear an extra vowel after Lām, practise just the join with a tutor.",
  },
  "muqattaat-letters": {
    prompt: "Do these opening letters in Surah Al-Baqarah form an ordinary word?",
    sample: "الم",
    explanation: "Read the letter names Alif, Lām, Mīm. Compare with a teacher’s recitation of 2:1 to hear the different lengths before attempting them.",
  },
  "mixed-movements-tanween": {
    prompt: "Which part stays the same as you move between these words?",
    sample: "قَلَمٌ   قَلَمًا   قَلَمٍ",
    explanation: "The opening qala stays the same. Read the connected endings mun, man and min. Then point to the words in a different order.",
  },
  "standing-vowels": {
    prompt: "Where is the long ā even though you cannot see an ordinary full Alif?",
    sample: "هَٰذَا",
    explanation: "The small upright Alif over the first letter lengthens hā. Compare its size with the full Alif at the end of the word.",
  },
  "madd-and-leen": {
    prompt: "Look at the mark before Waw. Which example has a glide?",
    sample: "نُور   يَوْم",
    explanation: "In يَوْم a Fatha comes before the still Waw, giving aw. In نُور the Damma supports a steady ū. Compare the middle sounds before practising stopping rules.",
  },
  "advanced-madd-causes": {
    prompt: "What follows the long vowel in each word?",
    sample: "قَالَ   جَاءَ",
    explanation: "In جَاءَ a Hamzah follows the Alif in the same word. In قَالَ the next letter is Lām. Ask your teacher to model the two lengths in the reading you follow.",
  },
  "sukoon-exercises": {
    prompt: "What changes between these two syllables?",
    sample: "مِنْ   مَنْ",
    explanation: "Both end on a still Noon. The first mark changes the opening from mi to ma. Read min and man in reverse order without adding a final vowel.",
  },
  "shaddah-exercises": {
    prompt: "Which letter needs doubling in each example?",
    sample: "إِنَّ   ثُمَّ",
    explanation: "Noon is doubled in the first word and Meem in the second. Listen to your teacher for the nasal sound in both.",
  },
  "shaddah-with-sukoon": {
    prompt: "Locate the Sukoon first. Which letter later in the word is doubled?",
    sample: "الْحَقّ",
    explanation: "The Lām has Sukoon and the Qāf has Shaddah. Point to each sign separately before hearing your teacher stop on the word.",
  },
  "shaddah-with-shaddah": {
    prompt: "Find both Shaddahs in this phrase. Which letter carries each one?",
    sample: "الرَّحْمَٰنِ الرَّحِيمِ",
    explanation: "Each word has a doubled rā. Follow both beginnings slowly and check that you can find the second Shaddah without starting over.",
  },
  "shaddah-with-madd": {
    prompt: "In this word, what do you double and what do you lengthen?",
    sample: "إِيَّاكَ",
    explanation: "The Ya has Shaddah and the following Alif carries the long ā. Listen to iyyāka in Al-Fatihah and point to each sign as you hear it.",
  },
  makharij: {
    prompt: "Which two letters share a shape but need different places of articulation?",
    sample: "حَ   خَ",
    explanation: "The dot identifies khā. The two throat sounds are distinct. Ask a tutor to alternate them while you point, then try a single gentle repetition.",
  },
  "noon-sakinah-tanween": {
    prompt: "What comes immediately after the still Noon when the words are joined?",
    sample: "مِنْ بَعْدِ",
    explanation: "The next letter is Bā. This is an example of Iqlab. Listen to the transition before attempting it, and compare it with a teacher’s example of a clear Noon.",
  },
  "meem-sakinah": {
    prompt: "Which next letter changes how the still Meem is read?",
    sample: "هُمْ بِهِ   هُمْ فِيهَا",
    explanation: "Bā follows the Meem in the first pair, an example of Ikhfa Shafawi. Fā follows in the second, where the Meem stays clear.",
  },
  madd: {
    prompt: "Can you match three long vowels with their preceding marks?",
    sample: "بَا   بُو   بِي",
    explanation: "Fatha with Alif gives bā, Damma with Waw gives bū, and Kasra with Ya gives bī. Compare all three with the short sounds ba, bu and bi.",
  },
  qalqalah: {
    prompt: "Which still letter should you listen for in the middle of this word?",
    sample: "يَجْعَلُ",
    explanation: "The Jīm has Sukoon. Listen for its release before the next letter. If you hear a whole new syllable, ask a tutor to model just the transition.",
  },
  ghunnah: {
    prompt: "Which sign tells you the Noon is doubled?",
    sample: "إِنَّ",
    explanation: "The Shaddah above Noon is the clue. Listen for a steady nasal sound before the last short vowel. Compare with ثُمَّ, which has a doubled Meem.",
  },
  waqf: {
    prompt: "At the end of this phrase, what happens to the last short vowel when you stop?",
    sample: "رَبِّ الْعَالَمِينَ",
    explanation: "At a stop here, the final Noon is still. Compare the end of Al-Fatihah 1:2 with a teacher joining into the next verse. Practise the restart too.",
  },
};
