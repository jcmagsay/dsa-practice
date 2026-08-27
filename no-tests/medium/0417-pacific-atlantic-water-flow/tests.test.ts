import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 417,
  slug: "pacific-atlantic-water-flow",
  title: "Pacific Atlantic Water Flow",
  difficulty: "medium",
  url: "https://leetcode.com/problems/pacific-atlantic-water-flow/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
