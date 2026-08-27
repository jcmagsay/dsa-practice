import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1247,
  slug: "minimum-swaps-to-make-strings-equal",
  title: "Minimum Swaps to Make Strings Equal",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-swaps-to-make-strings-equal/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
