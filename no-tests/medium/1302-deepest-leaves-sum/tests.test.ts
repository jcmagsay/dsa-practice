import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1302,
  slug: "deepest-leaves-sum",
  title: "Deepest Leaves Sum",
  difficulty: "medium",
  url: "https://leetcode.com/problems/deepest-leaves-sum/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
