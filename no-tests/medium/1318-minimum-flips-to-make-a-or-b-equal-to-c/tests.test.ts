import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1318,
  slug: "minimum-flips-to-make-a-or-b-equal-to-c",
  title: "Minimum Flips to Make a OR b Equal to c",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-flips-to-make-a-or-b-equal-to-c/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
