import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1255,
  slug: "maximum-score-words-formed-by-letters",
  title: "Maximum Score Words Formed by Letters",
  difficulty: "hard",
  url: "https://leetcode.com/problems/maximum-score-words-formed-by-letters/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
