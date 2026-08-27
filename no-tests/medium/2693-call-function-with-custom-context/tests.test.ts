import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2693,
  slug: "call-function-with-custom-context",
  title: "Call Function with Custom Context",
  difficulty: "medium",
  url: "https://leetcode.com/problems/call-function-with-custom-context/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
