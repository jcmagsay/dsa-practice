import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1274,
  slug: "number-of-ships-in-a-rectangle",
  title: "Number of Ships in a Rectangle",
  difficulty: "hard",
  url: "https://leetcode.com/problems/number-of-ships-in-a-rectangle/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
