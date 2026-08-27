import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2568,
  slug: "minimum-impossible-or",
  title: "Minimum Impossible OR",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-impossible-or/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
