import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1634,
  slug: "add-two-polynomials-represented-as-linked-lists",
  title: "Add Two Polynomials Represented as Linked Lists",
  difficulty: "medium",
  url: "https://leetcode.com/problems/add-two-polynomials-represented-as-linked-lists/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
