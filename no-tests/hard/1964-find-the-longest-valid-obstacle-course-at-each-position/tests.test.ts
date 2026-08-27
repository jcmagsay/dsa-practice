import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1964,
  slug: "find-the-longest-valid-obstacle-course-at-each-position",
  title: "Find the Longest Valid Obstacle Course at Each Position",
  difficulty: "hard",
  url: "https://leetcode.com/problems/find-the-longest-valid-obstacle-course-at-each-position/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
