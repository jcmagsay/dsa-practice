import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1452,
  slug: "people-whose-list-of-favorite-companies-is-not-a-subset-of-another-list",
  title:
    "People Whose List of Favorite Companies Is Not a Subset of Another List",
  difficulty: "medium",
  url: "https://leetcode.com/problems/people-whose-list-of-favorite-companies-is-not-a-subset-of-another-list/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
