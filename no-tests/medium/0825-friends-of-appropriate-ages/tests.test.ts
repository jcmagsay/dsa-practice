import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 825,
  slug: "friends-of-appropriate-ages",
  title: "Friends Of Appropriate Ages",
  difficulty: "medium",
  url: "https://leetcode.com/problems/friends-of-appropriate-ages/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
