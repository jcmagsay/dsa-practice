import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1597,
  slug: "build-binary-expression-tree-from-infix-expression",
  title: "Build Binary Expression Tree From Infix Expression",
  difficulty: "hard",
  url: "https://leetcode.com/problems/build-binary-expression-tree-from-infix-expression/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
