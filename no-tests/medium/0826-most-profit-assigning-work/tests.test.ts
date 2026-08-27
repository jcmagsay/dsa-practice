import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 826,
  slug: "most-profit-assigning-work",
  title: "Most Profit Assigning Work",
  difficulty: "medium",
  url: "https://leetcode.com/problems/most-profit-assigning-work/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
