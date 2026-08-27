import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1674,
  slug: "minimum-moves-to-make-array-complementary",
  title: "Minimum Moves to Make Array Complementary",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-moves-to-make-array-complementary/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
