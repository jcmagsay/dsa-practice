import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2792,
  slug: "count-nodes-that-are-great-enough",
  title: "Count Nodes That Are Great Enough",
  difficulty: "hard",
  url: "https://leetcode.com/problems/count-nodes-that-are-great-enough/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
