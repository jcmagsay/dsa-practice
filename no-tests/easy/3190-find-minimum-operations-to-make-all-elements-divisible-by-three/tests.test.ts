import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3190,
  slug: "find-minimum-operations-to-make-all-elements-divisible-by-three",
  title: "Find Minimum Operations to Make All Elements Divisible by Three",
  difficulty: "easy",
  url: "https://leetcode.com/problems/find-minimum-operations-to-make-all-elements-divisible-by-three/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
