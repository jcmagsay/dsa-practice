import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1744,
  slug: "can-you-eat-your-favorite-candy-on-your-favorite-day",
  title: "Can You Eat Your Favorite Candy on Your Favorite Day?",
  difficulty: "medium",
  url: "https://leetcode.com/problems/can-you-eat-your-favorite-candy-on-your-favorite-day/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
