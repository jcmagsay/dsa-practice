import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3028,
  slug: "ant-on-the-boundary",
  title: "Ant on the Boundary",
  difficulty: "easy",
  url: "https://leetcode.com/problems/ant-on-the-boundary/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
