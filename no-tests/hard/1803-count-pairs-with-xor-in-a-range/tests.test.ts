import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1803,
  slug: "count-pairs-with-xor-in-a-range",
  title: "Count Pairs With XOR in a Range",
  difficulty: "hard",
  url: "https://leetcode.com/problems/count-pairs-with-xor-in-a-range/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
