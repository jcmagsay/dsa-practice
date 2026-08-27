import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2754,
  slug: "bind-function-to-context",
  title: "Bind Function to Context",
  difficulty: "medium",
  url: "https://leetcode.com/problems/bind-function-to-context/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
