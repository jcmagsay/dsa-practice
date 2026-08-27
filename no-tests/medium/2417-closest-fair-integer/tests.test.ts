import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2417,
  slug: "closest-fair-integer",
  title: "Closest Fair Integer",
  difficulty: "medium",
  url: "https://leetcode.com/problems/closest-fair-integer/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
