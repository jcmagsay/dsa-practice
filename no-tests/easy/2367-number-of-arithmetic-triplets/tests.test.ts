import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2367,
  slug: "number-of-arithmetic-triplets",
  title: "Number of Arithmetic Triplets",
  difficulty: "easy",
  url: "https://leetcode.com/problems/number-of-arithmetic-triplets/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
