import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2121,
  slug: "intervals-between-identical-elements",
  title: "Intervals Between Identical Elements",
  difficulty: "medium",
  url: "https://leetcode.com/problems/intervals-between-identical-elements/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
