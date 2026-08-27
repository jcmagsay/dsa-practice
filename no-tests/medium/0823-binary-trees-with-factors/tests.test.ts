import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 823,
  slug: "binary-trees-with-factors",
  title: "Binary Trees With Factors",
  difficulty: "medium",
  url: "https://leetcode.com/problems/binary-trees-with-factors/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
