import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 804,
  slug: "unique-morse-code-words",
  title: "Unique Morse Code Words",
  difficulty: "easy",
  url: "https://leetcode.com/problems/unique-morse-code-words/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
