import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 762,
  slug: "prime-number-of-set-bits-in-binary-representation",
  title: "Prime Number of Set Bits in Binary Representation",
  difficulty: "easy",
  url: "https://leetcode.com/problems/prime-number-of-set-bits-in-binary-representation/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
