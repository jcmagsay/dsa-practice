import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2819,
  slug: "minimum-relative-loss-after-buying-chocolates",
  title: "Minimum Relative Loss After Buying Chocolates",
  difficulty: "hard",
  url: "https://leetcode.com/problems/minimum-relative-loss-after-buying-chocolates/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
