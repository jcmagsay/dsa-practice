import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 302,
  slug: "smallest-rectangle-enclosing-black-pixels",
  title: "Smallest Rectangle Enclosing Black Pixels",
  difficulty: "hard",
  url: "https://leetcode.com/problems/smallest-rectangle-enclosing-black-pixels/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
