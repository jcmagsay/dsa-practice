import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2646,
  slug: "minimize-the-total-price-of-the-trips",
  title: "Minimize the Total Price of the Trips",
  difficulty: "hard",
  url: "https://leetcode.com/problems/minimize-the-total-price-of-the-trips/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
