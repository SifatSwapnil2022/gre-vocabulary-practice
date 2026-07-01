import { VocabWord } from "./types";
import { groups_1_5 } from "./groups_1_5";
import { groups_6_10 } from "./groups_6_10";
import { groups_11_25 } from "./groups_11_25";

export const allVocabWords: VocabWord[] = [
  ...groups_1_5,
  ...groups_6_10,
  ...groups_11_25
];

export const getWordsByGroup = (groupId: number): VocabWord[] => {
  return allVocabWords.filter(w => w.groupId === groupId);
};

export const getGroupsList = (): number[] => {
  const groupsSet = new Set(allVocabWords.map(w => w.groupId));
  return Array.from(groupsSet).sort((a, b) => a - b);
};
