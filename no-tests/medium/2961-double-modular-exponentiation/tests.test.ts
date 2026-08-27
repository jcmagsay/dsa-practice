import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2961,
  slug: "double-modular-exponentiation",
  title: "Double Modular Exponentiation",
  difficulty: "medium",
  url: "https://leetcode.com/problems/double-modular-exponentiation/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
