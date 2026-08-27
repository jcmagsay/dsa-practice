import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2185,
  slug: "counting-words-with-a-given-prefix",
  title: "Counting Words With a Given Prefix",
  difficulty: "easy",
  url: "https://leetcode.com/problems/counting-words-with-a-given-prefix/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
