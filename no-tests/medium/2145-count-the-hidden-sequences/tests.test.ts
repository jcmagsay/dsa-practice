import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2145,
  slug: "count-the-hidden-sequences",
  title: "Count the Hidden Sequences",
  difficulty: "medium",
  url: "https://leetcode.com/problems/count-the-hidden-sequences/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
