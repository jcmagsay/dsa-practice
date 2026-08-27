import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 781,
  slug: "rabbits-in-forest",
  title: "Rabbits in Forest",
  difficulty: "medium",
  url: "https://leetcode.com/problems/rabbits-in-forest/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
