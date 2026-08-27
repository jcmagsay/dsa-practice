import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1560,
  slug: "most-visited-sector-in-a-circular-track",
  title: "Most Visited Sector in a Circular Track",
  difficulty: "easy",
  url: "https://leetcode.com/problems/most-visited-sector-in-a-circular-track/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
