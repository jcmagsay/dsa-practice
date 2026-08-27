import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1381,
  slug: "design-a-stack-with-increment-operation",
  title: "Design a Stack With Increment Operation",
  difficulty: "medium",
  url: "https://leetcode.com/problems/design-a-stack-with-increment-operation/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
