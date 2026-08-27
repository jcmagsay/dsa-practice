import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 807,
  slug: "max-increase-to-keep-city-skyline",
  title: "Max Increase to Keep City Skyline",
  difficulty: "medium",
  url: "https://leetcode.com/problems/max-increase-to-keep-city-skyline/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
