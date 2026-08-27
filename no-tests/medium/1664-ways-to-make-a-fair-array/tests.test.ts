import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1664,
  slug: "ways-to-make-a-fair-array",
  title: "Ways to Make a Fair Array",
  difficulty: "medium",
  url: "https://leetcode.com/problems/ways-to-make-a-fair-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
