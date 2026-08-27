import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3083,
  slug: "existence-of-a-substring-in-a-string-and-its-reverse",
  title: "Existence of a Substring in a String and Its Reverse",
  difficulty: "easy",
  url: "https://leetcode.com/problems/existence-of-a-substring-in-a-string-and-its-reverse/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
