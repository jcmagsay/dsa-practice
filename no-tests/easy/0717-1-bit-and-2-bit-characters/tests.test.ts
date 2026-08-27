import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 717,
  slug: "1-bit-and-2-bit-characters",
  title: "1-bit and 2-bit Characters",
  difficulty: "easy",
  url: "https://leetcode.com/problems/1-bit-and-2-bit-characters/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
