import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1815,
  slug: "maximum-number-of-groups-getting-fresh-donuts",
  title: "Maximum Number of Groups Getting Fresh Donuts",
  difficulty: "hard",
  url: "https://leetcode.com/problems/maximum-number-of-groups-getting-fresh-donuts/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
