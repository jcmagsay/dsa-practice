import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 984,
  slug: "string-without-aaa-or-bbb",
  title: "String Without AAA or BBB",
  difficulty: "medium",
  url: "https://leetcode.com/problems/string-without-aaa-or-bbb/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
