import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1267,
  slug: "count-servers-that-communicate",
  title: "Count Servers that Communicate",
  difficulty: "medium",
  url: "https://leetcode.com/problems/count-servers-that-communicate/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
