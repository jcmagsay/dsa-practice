import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 753,
  slug: "cracking-the-safe",
  title: "Cracking the Safe",
  difficulty: "hard",
  url: "https://leetcode.com/problems/cracking-the-safe/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
