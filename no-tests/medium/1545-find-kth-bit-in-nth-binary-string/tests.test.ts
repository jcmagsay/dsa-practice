import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1545,
  slug: "find-kth-bit-in-nth-binary-string",
  title: "Find Kth Bit in Nth Binary String",
  difficulty: "medium",
  url: "https://leetcode.com/problems/find-kth-bit-in-nth-binary-string/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
