import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2759,
  slug: "convert-json-string-to-object",
  title: "Convert JSON String to Object",
  difficulty: "hard",
  url: "https://leetcode.com/problems/convert-json-string-to-object/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
