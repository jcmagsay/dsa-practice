import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3577,
  slug: "count-the-number-of-computer-unlocking-permutations",
  title: "Count the Number of Computer Unlocking Permutations",
  difficulty: "medium",
  url: "https://leetcode.com/problems/count-the-number-of-computer-unlocking-permutations/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
