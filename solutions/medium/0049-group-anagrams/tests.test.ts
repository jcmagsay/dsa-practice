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
    ],
    edgeCases: [
      { name: "empty word", input: [[""]], expected: [[""]] },
      { name: "single word", input: [["a"]], expected: [["a"]] },
      {
        name: "keeps duplicates",
        input: [["ab", "ba", "ab"]],
        expected: [["ab", "ab", "ba"]],
      },
    ],
  },
};
DsaSolutions.register(s);
