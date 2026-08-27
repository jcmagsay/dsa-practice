import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2852,
  slug: "sum-of-remoteness-of-all-cells",
  title: "Sum of Remoteness of All Cells",
  difficulty: "medium",
  url: "https://leetcode.com/problems/sum-of-remoteness-of-all-cells/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
