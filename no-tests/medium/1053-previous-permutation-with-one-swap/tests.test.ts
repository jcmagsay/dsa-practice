import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1053,
  slug: "previous-permutation-with-one-swap",
  title: "Previous Permutation With One Swap",
  difficulty: "medium",
  url: "https://leetcode.com/problems/previous-permutation-with-one-swap/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
