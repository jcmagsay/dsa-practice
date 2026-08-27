import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2912,
  slug: "number-of-ways-to-reach-destination-in-the-grid",
  title: "Number of Ways to Reach Destination in the Grid",
  difficulty: "hard",
  url: "https://leetcode.com/problems/number-of-ways-to-reach-destination-in-the-grid/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
