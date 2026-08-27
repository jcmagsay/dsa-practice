import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 917,
  slug: "reverse-only-letters",
  title: "Reverse Only Letters",
  difficulty: "easy",
  url: "https://leetcode.com/problems/reverse-only-letters/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
