import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1377,
  slug: "frog-position-after-t-seconds",
  title: "Frog Position After T Seconds",
  difficulty: "hard",
  url: "https://leetcode.com/problems/frog-position-after-t-seconds/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
