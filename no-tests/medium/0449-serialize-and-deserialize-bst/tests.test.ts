import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 449,
  slug: "serialize-and-deserialize-bst",
  title: "Serialize and Deserialize BST",
  difficulty: "medium",
  url: "https://leetcode.com/problems/serialize-and-deserialize-bst/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
