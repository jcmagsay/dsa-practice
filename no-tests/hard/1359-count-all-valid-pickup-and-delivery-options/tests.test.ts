import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1359,
  slug: "count-all-valid-pickup-and-delivery-options",
  title: "Count All Valid Pickup and Delivery Options",
  difficulty: "hard",
  url: "https://leetcode.com/problems/count-all-valid-pickup-and-delivery-options/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
