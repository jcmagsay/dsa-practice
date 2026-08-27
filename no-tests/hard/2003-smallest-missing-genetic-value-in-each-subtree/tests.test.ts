import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2003,
  slug: "smallest-missing-genetic-value-in-each-subtree",
  title: "Smallest Missing Genetic Value in Each Subtree",
  difficulty: "hard",
  url: "https://leetcode.com/problems/smallest-missing-genetic-value-in-each-subtree/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
