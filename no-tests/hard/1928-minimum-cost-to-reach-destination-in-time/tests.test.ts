import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1928,
  slug: "minimum-cost-to-reach-destination-in-time",
  title: "Minimum Cost to Reach Destination in Time",
  difficulty: "hard",
  url: "https://leetcode.com/problems/minimum-cost-to-reach-destination-in-time/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
