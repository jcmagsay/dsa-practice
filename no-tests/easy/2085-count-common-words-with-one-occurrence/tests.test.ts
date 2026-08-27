import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2085,
  slug: "count-common-words-with-one-occurrence",
  title: "Count Common Words With One Occurrence",
  difficulty: "easy",
  url: "https://leetcode.com/problems/count-common-words-with-one-occurrence/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
