import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2317,
  slug: "maximum-xor-after-operations",
  title: "Maximum XOR After Operations",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-xor-after-operations/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
