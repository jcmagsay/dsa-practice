import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1106,
  slug: "parsing-a-boolean-expression",
  title: "Parsing A Boolean Expression",
  difficulty: "hard",
  url: "https://leetcode.com/problems/parsing-a-boolean-expression/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
