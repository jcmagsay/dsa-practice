import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1055,
  slug: "shortest-way-to-form-string",
  title: "Shortest Way to Form String",
  difficulty: "medium",
  url: "https://leetcode.com/problems/shortest-way-to-form-string/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
