import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2138,
  slug: "divide-a-string-into-groups-of-size-k",
  title: "Divide a String Into Groups of Size k",
  difficulty: "easy",
  url: "https://leetcode.com/problems/divide-a-string-into-groups-of-size-k/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
