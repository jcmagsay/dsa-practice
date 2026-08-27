import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2209,
  slug: "minimum-white-tiles-after-covering-with-carpets",
  title: "Minimum White Tiles After Covering With Carpets",
  difficulty: "hard",
  url: "https://leetcode.com/problems/minimum-white-tiles-after-covering-with-carpets/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
