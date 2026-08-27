import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 895,
  slug: "maximum-frequency-stack",
  title: "Maximum Frequency Stack",
  difficulty: "hard",
  url: "https://leetcode.com/problems/maximum-frequency-stack/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
