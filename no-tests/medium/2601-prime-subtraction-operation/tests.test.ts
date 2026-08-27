import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2601,
  slug: "prime-subtraction-operation",
  title: "Prime Subtraction Operation",
  difficulty: "medium",
  url: "https://leetcode.com/problems/prime-subtraction-operation/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
