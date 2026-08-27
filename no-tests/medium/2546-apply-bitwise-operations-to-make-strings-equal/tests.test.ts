import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2546,
  slug: "apply-bitwise-operations-to-make-strings-equal",
  title: "Apply Bitwise Operations to Make Strings Equal",
  difficulty: "medium",
  url: "https://leetcode.com/problems/apply-bitwise-operations-to-make-strings-equal/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
