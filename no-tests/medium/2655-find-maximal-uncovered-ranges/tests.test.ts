import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2655,
  slug: "find-maximal-uncovered-ranges",
  title: "Find Maximal Uncovered Ranges",
  difficulty: "medium",
  url: "https://leetcode.com/problems/find-maximal-uncovered-ranges/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
