import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2661,
  slug: "first-completely-painted-row-or-column",
  title: "First Completely Painted Row or Column",
  difficulty: "medium",
  url: "https://leetcode.com/problems/first-completely-painted-row-or-column/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
