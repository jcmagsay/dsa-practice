import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3416,
  slug: "subsequences-with-a-unique-middle-mode-ii",
  title: "Subsequences with a Unique Middle Mode II",
  difficulty: "hard",
  url: "https://leetcode.com/problems/subsequences-with-a-unique-middle-mode-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
