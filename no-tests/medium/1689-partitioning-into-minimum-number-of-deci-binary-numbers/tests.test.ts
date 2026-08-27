import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1689,
  slug: "partitioning-into-minimum-number-of-deci-binary-numbers",
  title: "Partitioning Into Minimum Number Of Deci-Binary Numbers",
  difficulty: "medium",
  url: "https://leetcode.com/problems/partitioning-into-minimum-number-of-deci-binary-numbers/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
