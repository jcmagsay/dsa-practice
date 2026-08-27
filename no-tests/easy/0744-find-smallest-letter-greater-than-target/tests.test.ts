import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 744,
  slug: "find-smallest-letter-greater-than-target",
  title: "Find Smallest Letter Greater Than Target",
  difficulty: "easy",
  url: "https://leetcode.com/problems/find-smallest-letter-greater-than-target/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
