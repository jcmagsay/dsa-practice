import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3169,
  slug: "count-days-without-meetings",
  title: "Count Days Without Meetings",
  difficulty: "medium",
  url: "https://leetcode.com/problems/count-days-without-meetings/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
