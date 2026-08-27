import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1018,
  slug: "binary-prefix-divisible-by-5",
  title: "Binary Prefix Divisible By 5",
  difficulty: "easy",
  url: "https://leetcode.com/problems/binary-prefix-divisible-by-5/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
