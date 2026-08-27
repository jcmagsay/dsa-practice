import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 271,
  slug: "encode-and-decode-strings",
  title: "Encode and Decode Strings",
  difficulty: "medium",
  url: "https://leetcode.com/problems/encode-and-decode-strings/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
