import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 745,
  slug: "prefix-and-suffix-search",
  title: "Prefix and Suffix Search",
  difficulty: "hard",
  url: "https://leetcode.com/problems/prefix-and-suffix-search/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
