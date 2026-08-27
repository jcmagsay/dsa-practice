import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2318,
  slug: "number-of-distinct-roll-sequences",
  title: "Number of Distinct Roll Sequences",
  difficulty: "hard",
  url: "https://leetcode.com/problems/number-of-distinct-roll-sequences/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
