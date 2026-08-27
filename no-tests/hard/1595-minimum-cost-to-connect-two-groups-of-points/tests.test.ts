import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1595,
  slug: "minimum-cost-to-connect-two-groups-of-points",
  title: "Minimum Cost to Connect Two Groups of Points",
  difficulty: "hard",
  url: "https://leetcode.com/problems/minimum-cost-to-connect-two-groups-of-points/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
