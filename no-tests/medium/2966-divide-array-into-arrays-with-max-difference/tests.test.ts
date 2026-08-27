import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2966,
  slug: "divide-array-into-arrays-with-max-difference",
  title: "Divide Array Into Arrays With Max Difference",
  difficulty: "medium",
  url: "https://leetcode.com/problems/divide-array-into-arrays-with-max-difference/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
