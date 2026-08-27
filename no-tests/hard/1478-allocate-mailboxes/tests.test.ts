import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1478,
  slug: "allocate-mailboxes",
  title: "Allocate Mailboxes",
  difficulty: "hard",
  url: "https://leetcode.com/problems/allocate-mailboxes/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
