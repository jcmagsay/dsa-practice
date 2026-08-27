import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 875,
  slug: "koko-eating-bananas",
  title: "Koko Eating Bananas",
  difficulty: "medium",
  url: "https://leetcode.com/problems/koko-eating-bananas/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
