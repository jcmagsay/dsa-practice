import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type A, type R } from "./solution.ts";

const s: DsaSolution<A, R> = {
  id: 5,
  slug: "longest-palindromic-substring",
  title: "Longest Palindromic Substring",
  difficulty: "medium",
  url: "https://leetcode.com/problems/longest-palindromic-substring/",
  solve,
  tests: {
    obvious: [
      { name: "even palindrome", input: ["cbbd"], expected: "bb" },
      { name: "whole string", input: ["racecar"], expected: "racecar" },
    ],
    edgeCases: [
      { name: "single character", input: ["a"], expected: "a" },
      { name: "palindrome at end", input: ["xyzzy"], expected: "yzzy" },
      { name: "repeated characters", input: ["aaaa"], expected: "aaaa" },
    ],
  },
};
DsaSolutions.register(s);
