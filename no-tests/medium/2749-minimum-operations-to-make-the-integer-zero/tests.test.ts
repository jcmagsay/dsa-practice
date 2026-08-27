import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2749,
  slug: "minimum-operations-to-make-the-integer-zero",
  title: "Minimum Operations to Make the Integer Zero",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-operations-to-make-the-integer-zero/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
