import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1584,
  slug: "min-cost-to-connect-all-points",
  title: "Min Cost to Connect All Points",
  difficulty: "medium",
  url: "https://leetcode.com/problems/min-cost-to-connect-all-points/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
