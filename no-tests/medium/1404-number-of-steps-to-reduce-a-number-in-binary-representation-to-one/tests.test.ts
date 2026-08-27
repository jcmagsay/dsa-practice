import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1404,
  slug: "number-of-steps-to-reduce-a-number-in-binary-representation-to-one",
  title: "Number of Steps to Reduce a Number in Binary Representation to One",
  difficulty: "medium",
  url: "https://leetcode.com/problems/number-of-steps-to-reduce-a-number-in-binary-representation-to-one/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
