import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 363,
  slug: "max-sum-of-rectangle-no-larger-than-k",
  title: "Max Sum of Rectangle No Larger Than K",
  difficulty: "hard",
  url: "https://leetcode.com/problems/max-sum-of-rectangle-no-larger-than-k/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
