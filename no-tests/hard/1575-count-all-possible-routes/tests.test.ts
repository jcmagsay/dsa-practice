import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1575,
  slug: "count-all-possible-routes",
  title: "Count All Possible Routes",
  difficulty: "hard",
  url: "https://leetcode.com/problems/count-all-possible-routes/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
