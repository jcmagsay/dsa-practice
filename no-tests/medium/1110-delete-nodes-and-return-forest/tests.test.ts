import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1110,
  slug: "delete-nodes-and-return-forest",
  title: "Delete Nodes And Return Forest",
  difficulty: "medium",
  url: "https://leetcode.com/problems/delete-nodes-and-return-forest/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
