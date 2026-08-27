import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2683,
  slug: "neighboring-bitwise-xor",
  title: "Neighboring Bitwise XOR",
  difficulty: "medium",
  url: "https://leetcode.com/problems/neighboring-bitwise-xor/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
