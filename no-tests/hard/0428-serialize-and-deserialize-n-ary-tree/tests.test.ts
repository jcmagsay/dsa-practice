import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 428,
  slug: "serialize-and-deserialize-n-ary-tree",
  title: "Serialize and Deserialize N-ary Tree",
  difficulty: "hard",
  url: "https://leetcode.com/problems/serialize-and-deserialize-n-ary-tree/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
