import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3147,
  slug: "taking-maximum-energy-from-the-mystic-dungeon",
  title: "Taking Maximum Energy From the Mystic Dungeon",
  difficulty: "medium",
  url: "https://leetcode.com/problems/taking-maximum-energy-from-the-mystic-dungeon/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
