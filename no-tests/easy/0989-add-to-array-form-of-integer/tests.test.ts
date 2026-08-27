import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 989,
  slug: "add-to-array-form-of-integer",
  title: "Add to Array-Form of Integer",
  difficulty: "easy",
  url: "https://leetcode.com/problems/add-to-array-form-of-integer/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
