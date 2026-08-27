import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1766,
  slug: "tree-of-coprimes",
  title: "Tree of Coprimes",
  difficulty: "hard",
  url: "https://leetcode.com/problems/tree-of-coprimes/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
