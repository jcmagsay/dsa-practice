import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2088,
  slug: "count-fertile-pyramids-in-a-land",
  title: "Count Fertile Pyramids in a Land",
  difficulty: "hard",
  url: "https://leetcode.com/problems/count-fertile-pyramids-in-a-land/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
