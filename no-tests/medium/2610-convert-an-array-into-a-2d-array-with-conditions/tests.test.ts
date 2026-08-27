import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2610,
  slug: "convert-an-array-into-a-2d-array-with-conditions",
  title: "Convert an Array Into a 2D Array With Conditions",
  difficulty: "medium",
  url: "https://leetcode.com/problems/convert-an-array-into-a-2d-array-with-conditions/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
