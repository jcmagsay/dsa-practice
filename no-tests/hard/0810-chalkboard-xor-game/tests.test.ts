import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 810,
  slug: "chalkboard-xor-game",
  title: "Chalkboard XOR Game",
  difficulty: "hard",
  url: "https://leetcode.com/problems/chalkboard-xor-game/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
