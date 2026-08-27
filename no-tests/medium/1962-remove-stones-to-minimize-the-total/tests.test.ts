import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1962,
  slug: "remove-stones-to-minimize-the-total",
  title: "Remove Stones to Minimize the Total",
  difficulty: "medium",
  url: "https://leetcode.com/problems/remove-stones-to-minimize-the-total/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
