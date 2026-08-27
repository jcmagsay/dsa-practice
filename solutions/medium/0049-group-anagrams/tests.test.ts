import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type A, type R } from "./solution.ts";

const norm = (value: R) =>
  value
    .map((group) => [...group].sort())
    .sort((a, b) => a.join().localeCompare(b.join()));

const s: DsaSolution<A, R> = {
  id: 49,
  slug: "group-anagrams",
  title: "Group Anagrams",
  difficulty: "medium",
  url: "https://leetcode.com/problems/group-anagrams/",
  solve,
  normalize: norm,
  tests: {
    obvious: [
      {
        name: "groups words",
        input: [["eat", "tea", "tan", "ate", "nat", "bat"]],
        expected: [["bat"], ["nat", "tan"], ["ate", "eat", "tea"]],
      },
      {
        name: "groups two pairs",
        input: [["listen", "silent", "rat", "tar"]],
        expected: [
          ["listen", "silent"],
          ["rat", "tar"],
        ],
      },
      {
        name: "keeps unrelated words separate",
        input: [["abc", "de", "f"]],
        expected: [["abc"], ["de"], ["f"]],
      },
      {
        name: "groups by character multiplicity",
        input: [["aab", "aba", "baa", "abb"]],
        expected: [["aab", "aba", "baa"], ["abb"]],
      },
      {
        name: "groups several word lengths",
        input: [["no", "on", "stone", "tones", "x"]],
        expected: [["no", "on"], ["stone", "tones"], ["x"]],
      },
    ],
    edgeCases: [
      { name: "empty word", input: [[""]], expected: [[""]] },
      { name: "single word", input: [["a"]], expected: [["a"]] },
      {
        name: "keeps duplicates",
        input: [["ab", "ba", "ab"]],
        expected: [["ab", "ab", "ba"]],
      },
      {
        name: "keeps duplicate empty words",
        input: [["", ""]],
        expected: [["", ""]],
      },
      {
        name: "does not group equal-length non-anagrams",
        input: [["abc", "def", "ghi"]],
        expected: [["abc"], ["def"], ["ghi"]],
      },
    ],
  },
};
DsaSolutions.register(s);
