import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 332,
  slug: "reconstruct-itinerary",
  title: "Reconstruct Itinerary",
  difficulty: "hard",
  url: "https://leetcode.com/problems/reconstruct-itinerary/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
