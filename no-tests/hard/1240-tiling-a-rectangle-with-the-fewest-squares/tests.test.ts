import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1240,
  slug: "tiling-a-rectangle-with-the-fewest-squares",
  title: "Tiling a Rectangle with the Fewest Squares",
  difficulty: "hard",
  url: "https://leetcode.com/problems/tiling-a-rectangle-with-the-fewest-squares/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
