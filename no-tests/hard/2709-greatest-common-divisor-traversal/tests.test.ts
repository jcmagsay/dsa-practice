import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2709,
  slug: "greatest-common-divisor-traversal",
  title: "Greatest Common Divisor Traversal",
  difficulty: "hard",
  url: "https://leetcode.com/problems/greatest-common-divisor-traversal/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
