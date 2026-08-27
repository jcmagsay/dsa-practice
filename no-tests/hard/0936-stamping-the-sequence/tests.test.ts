import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 936,
  slug: "stamping-the-sequence",
  title: "Stamping The Sequence",
  difficulty: "hard",
  url: "https://leetcode.com/problems/stamping-the-sequence/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
