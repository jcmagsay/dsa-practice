import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2445,
  slug: "number-of-nodes-with-value-one",
  title: "Number of Nodes With Value One",
  difficulty: "medium",
  url: "https://leetcode.com/problems/number-of-nodes-with-value-one/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
