import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1710,
  slug: "maximum-units-on-a-truck",
  title: "Maximum Units on a Truck",
  difficulty: "easy",
  url: "https://leetcode.com/problems/maximum-units-on-a-truck/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
