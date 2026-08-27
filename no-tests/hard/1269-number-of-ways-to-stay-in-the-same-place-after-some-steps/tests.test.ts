import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1269,
  slug: "number-of-ways-to-stay-in-the-same-place-after-some-steps",
  title: "Number of Ways to Stay in the Same Place After Some Steps",
  difficulty: "hard",
  url: "https://leetcode.com/problems/number-of-ways-to-stay-in-the-same-place-after-some-steps/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
