import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 881,
  slug: "boats-to-save-people",
  title: "Boats to Save People",
  difficulty: "medium",
  url: "https://leetcode.com/problems/boats-to-save-people/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
