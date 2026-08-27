import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1981,
  slug: "minimize-the-difference-between-target-and-chosen-elements",
  title: "Minimize the Difference Between Target and Chosen Elements",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimize-the-difference-between-target-and-chosen-elements/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
