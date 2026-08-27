import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2702,
  slug: "minimum-operations-to-make-numbers-non-positive",
  title: "Minimum Operations to Make Numbers Non-positive",
  difficulty: "hard",
  url: "https://leetcode.com/problems/minimum-operations-to-make-numbers-non-positive/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
