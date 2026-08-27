import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2937,
  slug: "make-three-strings-equal",
  title: "Make Three Strings Equal",
  difficulty: "easy",
  url: "https://leetcode.com/problems/make-three-strings-equal/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
