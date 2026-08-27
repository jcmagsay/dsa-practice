import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1707,
  slug: "maximum-xor-with-an-element-from-array",
  title: "Maximum XOR With an Element From Array",
  difficulty: "hard",
  url: "https://leetcode.com/problems/maximum-xor-with-an-element-from-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
