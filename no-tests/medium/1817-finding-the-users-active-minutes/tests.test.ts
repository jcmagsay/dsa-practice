import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1817,
  slug: "finding-the-users-active-minutes",
  title: "Finding the Users Active Minutes",
  difficulty: "medium",
  url: "https://leetcode.com/problems/finding-the-users-active-minutes/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
