import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 805,
  slug: "split-array-with-same-average",
  title: "Split Array With Same Average",
  difficulty: "hard",
  url: "https://leetcode.com/problems/split-array-with-same-average/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
