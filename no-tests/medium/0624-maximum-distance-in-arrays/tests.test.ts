import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 624,
  slug: "maximum-distance-in-arrays",
  title: "Maximum Distance in Arrays",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-distance-in-arrays/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
