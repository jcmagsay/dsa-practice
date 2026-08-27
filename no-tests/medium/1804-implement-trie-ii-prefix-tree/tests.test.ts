import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1804,
  slug: "implement-trie-ii-prefix-tree",
  title: "Implement Trie II (Prefix Tree)",
  difficulty: "medium",
  url: "https://leetcode.com/problems/implement-trie-ii-prefix-tree/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
