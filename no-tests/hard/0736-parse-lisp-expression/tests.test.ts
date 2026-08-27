import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 736,
  slug: "parse-lisp-expression",
  title: "Parse Lisp Expression",
  difficulty: "hard",
  url: "https://leetcode.com/problems/parse-lisp-expression/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
