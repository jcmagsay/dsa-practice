import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3480,
  slug: "maximize-subarrays-after-removing-one-conflicting-pair",
  title: "Maximize Subarrays After Removing One Conflicting Pair",
  difficulty: "hard",
  url: "https://leetcode.com/problems/maximize-subarrays-after-removing-one-conflicting-pair/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
