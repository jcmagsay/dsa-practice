import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2258,
  slug: "escape-the-spreading-fire",
  title: "Escape the Spreading Fire",
  difficulty: "hard",
  url: "https://leetcode.com/problems/escape-the-spreading-fire/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
