import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2400,
  slug: "number-of-ways-to-reach-a-position-after-exactly-k-steps",
  title: "Number of Ways to Reach a Position After Exactly k Steps",
  difficulty: "medium",
  url: "https://leetcode.com/problems/number-of-ways-to-reach-a-position-after-exactly-k-steps/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
