import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2120,
  slug: "execution-of-all-suffix-instructions-staying-in-a-grid",
  title: "Execution of All Suffix Instructions Staying in a Grid",
  difficulty: "medium",
  url: "https://leetcode.com/problems/execution-of-all-suffix-instructions-staying-in-a-grid/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
