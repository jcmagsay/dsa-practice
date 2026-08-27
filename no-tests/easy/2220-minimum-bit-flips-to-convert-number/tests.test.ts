import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2220,
  slug: "minimum-bit-flips-to-convert-number",
  title: "Minimum Bit Flips to Convert Number",
  difficulty: "easy",
  url: "https://leetcode.com/problems/minimum-bit-flips-to-convert-number/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
