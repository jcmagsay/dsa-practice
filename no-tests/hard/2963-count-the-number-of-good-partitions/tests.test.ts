import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2963,
  slug: "count-the-number-of-good-partitions",
  title: "Count the Number of Good Partitions",
  difficulty: "hard",
  url: "https://leetcode.com/problems/count-the-number-of-good-partitions/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
