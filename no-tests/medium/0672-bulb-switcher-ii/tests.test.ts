import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 672,
  slug: "bulb-switcher-ii",
  title: "Bulb Switcher II",
  difficulty: "medium",
  url: "https://leetcode.com/problems/bulb-switcher-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
