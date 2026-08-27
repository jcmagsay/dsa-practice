import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2633,
  slug: "convert-object-to-json-string",
  title: "Convert Object to JSON String",
  difficulty: "medium",
  url: "https://leetcode.com/problems/convert-object-to-json-string/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
