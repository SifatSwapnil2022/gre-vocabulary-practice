export interface VocabWord {
  word: string;
  pronunciation: string;
  definition: string;
  synonyms: string[];
  antonyms: string[];
  mnemonic: string;
  example: string;
  category: string;
  keyConcept: string;
  image?: string;
  groupId: number;
}

export interface UserStats {
  masteredCount: number;
  learningCount: number;
  bookmarkedCount: number;
  totalWords: number;
}
