import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2225,
  slug: "find-players-with-zero-or-one-losses",
  title: "Find Players With Zero or One Losses",
  difficulty: "medium",
  url: "https://leetcode.com/problems/find-players-with-zero-or-one-losses/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
