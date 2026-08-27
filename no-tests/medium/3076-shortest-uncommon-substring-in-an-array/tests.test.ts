import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3076,
  slug: "shortest-uncommon-substring-in-an-array",
  title: "Shortest Uncommon Substring in an Array",
  difficulty: "medium",
  url: "https://leetcode.com/problems/shortest-uncommon-substring-in-an-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
