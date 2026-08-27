import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2285,
  slug: "maximum-total-importance-of-roads",
  title: "Maximum Total Importance of Roads",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-total-importance-of-roads/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
