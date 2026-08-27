import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 418,
  slug: "sentence-screen-fitting",
  title: "Sentence Screen Fitting",
  difficulty: "medium",
  url: "https://leetcode.com/problems/sentence-screen-fitting/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
