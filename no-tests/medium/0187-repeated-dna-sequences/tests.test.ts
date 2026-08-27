import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 187,
  slug: "repeated-dna-sequences",
  title: "Repeated DNA Sequences",
  difficulty: "medium",
  url: "https://leetcode.com/problems/repeated-dna-sequences/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
