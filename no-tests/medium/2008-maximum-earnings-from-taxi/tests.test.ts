import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2008,
  slug: "maximum-earnings-from-taxi",
  title: "Maximum Earnings From Taxi",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-earnings-from-taxi/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
