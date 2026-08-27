import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1469,
  slug: "find-all-the-lonely-nodes",
  title: "Find All The Lonely Nodes",
  difficulty: "easy",
  url: "https://leetcode.com/problems/find-all-the-lonely-nodes/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
