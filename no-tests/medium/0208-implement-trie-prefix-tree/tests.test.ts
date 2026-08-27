import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 208,
  slug: "implement-trie-prefix-tree",
  title: "Implement Trie (Prefix Tree)",
  difficulty: "medium",
  url: "https://leetcode.com/problems/implement-trie-prefix-tree/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
