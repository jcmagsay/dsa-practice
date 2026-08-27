import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2337,
  slug: "move-pieces-to-obtain-a-string",
  title: "Move Pieces to Obtain a String",
  difficulty: "medium",
  url: "https://leetcode.com/problems/move-pieces-to-obtain-a-string/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
