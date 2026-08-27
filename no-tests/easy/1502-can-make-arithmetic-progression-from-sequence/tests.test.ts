import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1502,
  slug: "can-make-arithmetic-progression-from-sequence",
  title: "Can Make Arithmetic Progression From Sequence",
  difficulty: "easy",
  url: "https://leetcode.com/problems/can-make-arithmetic-progression-from-sequence/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
