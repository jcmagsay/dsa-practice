import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2645,
  slug: "minimum-additions-to-make-valid-string",
  title: "Minimum Additions to Make Valid String",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-additions-to-make-valid-string/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
