import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2000,
  slug: "reverse-prefix-of-word",
  title: "Reverse Prefix of Word",
  difficulty: "easy",
  url: "https://leetcode.com/problems/reverse-prefix-of-word/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
