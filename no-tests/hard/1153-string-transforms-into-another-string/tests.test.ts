import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1153,
  slug: "string-transforms-into-another-string",
  title: "String Transforms Into Another String",
  difficulty: "hard",
  url: "https://leetcode.com/problems/string-transforms-into-another-string/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
