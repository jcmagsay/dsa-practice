import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 354,
  slug: "russian-doll-envelopes",
  title: "Russian Doll Envelopes",
  difficulty: "hard",
  url: "https://leetcode.com/problems/russian-doll-envelopes/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
