"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeadCell,
  TableRow,
} from "flowbite-react";

import { HiOutlineArrowRight } from "react-icons/hi";

export function ChallengesTable() {
  return (
    <div className="mt-8 overflow-x-auto">
      <Table hoverable className="bg-transparent dark:bg-transparent">
        <TableHead className="text-gray-400">
          <TableRow className="border-b border-gray-800 bg-transparent dark:bg-transparent">
            <TableHeadCell className="bg-gray-50 dark:bg-[#1A1A1C]">
              Challenge Name
            </TableHeadCell>
            <TableHeadCell className="bg-gray-50 dark:bg-[#1A1A1C]">
              Category
            </TableHeadCell>
            <TableHeadCell className="bg-gray-50 dark:bg-[#1A1A1C]">
              Difficulty
            </TableHeadCell>
            <TableHeadCell className="bg-gray-50 dark:bg-[#1A1A1C]">
              Points
            </TableHeadCell>
            <TableHeadCell className="bg-gray-50 dark:bg-[#1A1A1C]">
              <span className="sr-only">Start</span>
            </TableHeadCell>
          </TableRow>
        </TableHead>

        <TableBody className="divide-y divide-gray-800">
          {/* --- EXISTING EXAMPLES --- */}
          <TableRow className="bg-white dark:border-gray-700 dark:bg-[#121214]">
            <TableCell className="font-medium whitespace-nowrap text-gray-900 dark:text-white">
              Two Sum
            </TableCell>
            <TableCell>Array</TableCell>
            <TableCell className="text-green-400">Easy</TableCell>
            <TableCell>10 pts</TableCell>
            <TableCell>
              <a
                href="https://leetcode.com/problems/two-sum/description/"
                className="flex items-center gap-1 font-medium text-cyan-500 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Start <HiOutlineArrowRight className="h-3 w-3" />
              </a>
            </TableCell>
          </TableRow>

          {/* --- EASY CHALLENGES (10 pts) --- */}
          <TableRow className="bg-white dark:border-gray-700 dark:bg-[#121214]">
            <TableCell className="font-medium whitespace-nowrap text-gray-900 dark:text-white">
              Palindrome Number
            </TableCell>
            <TableCell>Math</TableCell>
            <TableCell className="text-green-400">Easy</TableCell>
            <TableCell>10 pts</TableCell>
            <TableCell>
              <a
                href="https://leetcode.com/problems/palindrome-number/description/"
                className="flex items-center gap-1 font-medium text-cyan-500 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Start <HiOutlineArrowRight className="h-3 w-3" />
              </a>
            </TableCell>
          </TableRow>

          <TableRow className="bg-white dark:border-gray-700 dark:bg-[#121214]">
            <TableCell className="font-medium whitespace-nowrap text-gray-900 dark:text-white">
              Valid Parentheses
            </TableCell>
            <TableCell>Stack</TableCell>
            <TableCell className="text-green-400">Easy</TableCell>
            <TableCell>10 pts</TableCell>
            <TableCell>
              <a
                href="https://leetcode.com/problems/valid-parentheses/description/"
                className="flex items-center gap-1 font-medium text-cyan-500 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Start <HiOutlineArrowRight className="h-3 w-3" />
              </a>
            </TableCell>
          </TableRow>

          <TableRow className="bg-white dark:border-gray-700 dark:bg-[#121214]">
            <TableCell className="font-medium whitespace-nowrap text-gray-900 dark:text-white">
              Merge Two Sorted Lists
            </TableCell>
            <TableCell>Linked List</TableCell>
            <TableCell className="text-green-400">Easy</TableCell>
            <TableCell>10 pts</TableCell>
            <TableCell>
              <a
                href="https://leetcode.com/problems/merge-two-sorted-lists/description/"
                className="flex items-center gap-1 font-medium text-cyan-500 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Start <HiOutlineArrowRight className="h-3 w-3" />
              </a>
            </TableCell>
          </TableRow>

          <TableRow className="bg-white dark:border-gray-700 dark:bg-[#121214]">
            <TableCell className="font-medium whitespace-nowrap text-gray-900 dark:text-white">
              Best Time to Buy and Sell Stock
            </TableCell>
            <TableCell>Array</TableCell>
            <TableCell className="text-green-400">Easy</TableCell>
            <TableCell>10 pts</TableCell>
            <TableCell>
              <a
                href="https://leetcode.com/problems/best-time-to-buy-and-sell-stock/description/"
                className="flex items-center gap-1 font-medium text-cyan-500 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Start <HiOutlineArrowRight className="h-3 w-3" />
              </a>
            </TableCell>
          </TableRow>

          <TableRow className="bg-white dark:border-gray-700 dark:bg-[#121214]">
            <TableCell className="font-medium whitespace-nowrap text-gray-900 dark:text-white">
              Valid Palindrome
            </TableCell>
            <TableCell>Two Pointers</TableCell>
            <TableCell className="text-green-400">Easy</TableCell>
            <TableCell>10 pts</TableCell>
            <TableCell>
              <a
                href="https://leetcode.com/problems/valid-palindrome/description/"
                className="flex items-center gap-1 font-medium text-cyan-500 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Start <HiOutlineArrowRight className="h-3 w-3" />
              </a>
            </TableCell>
          </TableRow>

          <TableRow className="bg-white dark:border-gray-700 dark:bg-[#121214]">
            <TableCell className="font-medium whitespace-nowrap text-gray-900 dark:text-white">
              Single Number
            </TableCell>
            <TableCell>Bit Manipulation</TableCell>
            <TableCell className="text-green-400">Easy</TableCell>
            <TableCell>10 pts</TableCell>
            <TableCell>
              <a
                href="https://leetcode.com/problems/single-number/description/"
                className="flex items-center gap-1 font-medium text-cyan-500 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Start <HiOutlineArrowRight className="h-3 w-3" />
              </a>
            </TableCell>
          </TableRow>

          <TableRow className="bg-white dark:border-gray-700 dark:bg-[#121214]">
            <TableCell className="font-medium whitespace-nowrap text-gray-900 dark:text-white">
              Climbing Stairs
            </TableCell>
            <TableCell>Dynamic Programming</TableCell>
            <TableCell className="text-green-400">Easy</TableCell>
            <TableCell>10 pts</TableCell>
            <TableCell>
              <a
                href="https://leetcode.com/problems/climbing-stairs/description/"
                className="flex items-center gap-1 font-medium text-cyan-500 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Start <HiOutlineArrowRight className="h-3 w-3" />
              </a>
            </TableCell>
          </TableRow>

          <TableRow className="bg-white dark:border-gray-700 dark:bg-[#121214]">
            <TableCell className="font-medium whitespace-nowrap text-gray-900 dark:text-white">
              Symmetric Tree
            </TableCell>
            <TableCell>Tree</TableCell>
            <TableCell className="text-green-400">Easy</TableCell>
            <TableCell>10 pts</TableCell>
            <TableCell>
              <a
                href="https://leetcode.com/problems/symmetric-tree/description/"
                className="flex items-center gap-1 font-medium text-cyan-500 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Start <HiOutlineArrowRight className="h-3 w-3" />
              </a>
            </TableCell>
          </TableRow>

          {/* --- MEDIUM CHALLENGES (50 pts) --- */}
          <TableRow className="bg-white dark:border-gray-700 dark:bg-[#121214]">
            <TableCell className="font-medium whitespace-nowrap text-gray-900 dark:text-white">
              Add Two Numbers
            </TableCell>
            <TableCell>Linked List</TableCell>
            <TableCell className="text-yellow-400">Medium</TableCell>
            <TableCell>50 pts</TableCell>
            <TableCell>
              <a
                href="https://leetcode.com/problems/add-two-numbers/description/"
                className="flex items-center gap-1 font-medium text-cyan-500 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Start <HiOutlineArrowRight className="h-3 w-3" />
              </a>
            </TableCell>
          </TableRow>

          <TableRow className="bg-white dark:border-gray-700 dark:bg-[#121214]">
            <TableCell className="font-medium whitespace-nowrap text-gray-900 dark:text-white">
              Longest Substring Without Repeating Characters
            </TableCell>
            <TableCell>String</TableCell>
            <TableCell className="text-yellow-400">Medium</TableCell>
            <TableCell>50 pts</TableCell>
            <TableCell>
              <a
                href="https://leetcode.com/problems/longest-substring-without-repeating-characters/description/"
                className="flex items-center gap-1 font-medium text-cyan-500 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Start <HiOutlineArrowRight className="h-3 w-3" />
              </a>
            </TableCell>
          </TableRow>

          <TableRow className="bg-white dark:border-gray-700 dark:bg-[#121214]">
            <TableCell className="font-medium whitespace-nowrap text-gray-900 dark:text-white">
              Longest Palindromic Substring
            </TableCell>
            <TableCell>Dynamic Programming</TableCell>
            <TableCell className="text-yellow-400">Medium</TableCell>
            <TableCell>50 pts</TableCell>
            <TableCell>
              <a
                href="https://leetcode.com/problems/longest-palindromic-substring/description/"
                className="flex items-center gap-1 font-medium text-cyan-500 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Start <HiOutlineArrowRight className="h-3 w-3" />
              </a>
            </TableCell>
          </TableRow>

          <TableRow className="bg-white dark:border-gray-700 dark:bg-[#121214]">
            <TableCell className="font-medium whitespace-nowrap text-gray-900 dark:text-white">
              Container With Most Water
            </TableCell>
            <TableCell>Two Pointers</TableCell>
            <TableCell className="text-yellow-400">Medium</TableCell>
            <TableCell>50 pts</TableCell>
            <TableCell>
              <a
                href="https://leetcode.com/problems/container-with-most-water/description/"
                className="flex items-center gap-1 font-medium text-cyan-500 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Start <HiOutlineArrowRight className="h-3 w-3" />
              </a>
            </TableCell>
          </TableRow>

          <TableRow className="bg-white dark:border-gray-700 dark:bg-[#121214]">
            <TableCell className="font-medium whitespace-nowrap text-gray-900 dark:text-white">
              3Sum
            </TableCell>
            <TableCell>Two Pointers</TableCell>
            <TableCell className="text-yellow-400">Medium</TableCell>
            <TableCell>50 pts</TableCell>
            <TableCell>
              <a
                href="https://leetcode.com/problems/3sum/description/"
                className="flex items-center gap-1 font-medium text-cyan-500 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Start <HiOutlineArrowRight className="h-3 w-3" />
              </a>
            </TableCell>
          </TableRow>

          <TableRow className="bg-white dark:border-gray-700 dark:bg-[#121214]">
            <TableCell className="font-medium whitespace-nowrap text-gray-900 dark:text-white">
              Letter Combinations of a Phone Number
            </TableCell>
            <TableCell>Backtracking</TableCell>
            <TableCell className="text-yellow-400">Medium</TableCell>
            <TableCell>50 pts</TableCell>
            <TableCell>
              <a
                href="https://leetcode.com/problems/letter-combinations-of-a-phone-number/description/"
                className="flex items-center gap-1 font-medium text-cyan-500 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Start <HiOutlineArrowRight className="h-3 w-3" />
              </a>
            </TableCell>
          </TableRow>

          <TableRow className="bg-white dark:border-gray-700 dark:bg-[#121214]">
            <TableCell className="font-medium whitespace-nowrap text-gray-900 dark:text-white">
              Remove Nth Node From End of List
            </TableCell>
            <TableCell>Linked List</TableCell>
            <TableCell className="text-yellow-400">Medium</TableCell>
            <TableCell>50 pts</TableCell>
            <TableCell>
              <a
                href="https://leetcode.com/problems/remove-nth-node-from-end-of-list/description/"
                className="flex items-center gap-1 font-medium text-cyan-500 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Start <HiOutlineArrowRight className="h-3 w-3" />
              </a>
            </TableCell>
          </TableRow>

          <TableRow className="bg-white dark:border-gray-700 dark:bg-[#121214]">
            <TableCell className="font-medium whitespace-nowrap text-gray-900 dark:text-white">
              Generate Parentheses
            </TableCell>
            <TableCell>Backtracking</TableCell>
            <TableCell className="text-yellow-400">Medium</TableCell>
            <TableCell>50 pts</TableCell>
            <TableCell>
              <a
                href="https://leetcode.com/problems/generate-parentheses/description/"
                className="flex items-center gap-1 font-medium text-cyan-500 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Start <HiOutlineArrowRight className="h-3 w-3" />
              </a>
            </TableCell>
          </TableRow>

          <TableRow className="bg-white dark:border-gray-700 dark:bg-[#121214]">
            <TableCell className="font-medium whitespace-nowrap text-gray-900 dark:text-white">
              Search in Rotated Sorted Array
            </TableCell>
            <TableCell>Binary Search</TableCell>
            <TableCell className="text-yellow-400">Medium</TableCell>
            <TableCell>50 pts</TableCell>
            <TableCell>
              <a
                href="https://leetcode.com/problems/search-in-rotated-sorted-array/description/"
                className="flex items-center gap-1 font-medium text-cyan-500 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Start <HiOutlineArrowRight className="h-3 w-3" />
              </a>
            </TableCell>
          </TableRow>

          <TableRow className="bg-white dark:border-gray-700 dark:bg-[#121214]">
            <TableCell className="font-medium whitespace-nowrap text-gray-900 dark:text-white">
              Group Anagrams
            </TableCell>
            <TableCell>String</TableCell>
            <TableCell className="text-yellow-400">Medium</TableCell>
            <TableCell>50 pts</TableCell>
            <TableCell>
              <a
                href="https://leetcode.com/problems/group-anagrams/description/"
                className="flex items-center gap-1 font-medium text-cyan-500 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Start <HiOutlineArrowRight className="h-3 w-3" />
              </a>
            </TableCell>
          </TableRow>

          <TableRow className="bg-white dark:border-gray-700 dark:bg-[#121214]">
            <TableCell className="font-medium whitespace-nowrap text-gray-900 dark:text-white">
              Jump Game
            </TableCell>
            <TableCell>Greedy</TableCell>
            <TableCell className="text-yellow-400">Medium</TableCell>
            <TableCell>50 pts</TableCell>
            <TableCell>
              <a
                href="https://leetcode.com/problems/jump-game/description/"
                className="flex items-center gap-1 font-medium text-cyan-500 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Start <HiOutlineArrowRight className="h-3 w-3" />
              </a>
            </TableCell>
          </TableRow>

          {/* --- HARD CHALLENGES (100 pts) --- */}
          <TableRow className="bg-white dark:border-gray-700 dark:bg-[#121214]">
            <TableCell className="font-medium whitespace-nowrap text-gray-900 dark:text-white">
              Median of Two Sorted Arrays
            </TableCell>
            <TableCell>Array</TableCell>
            <TableCell className="text-red-500">Hard</TableCell>
            <TableCell>100 pts</TableCell>
            <TableCell>
              <a
                href="https://leetcode.com/problems/median-of-two-sorted-arrays/description/"
                className="flex items-center gap-1 font-medium text-cyan-500 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Start <HiOutlineArrowRight className="h-3 w-3" />
              </a>
            </TableCell>
          </TableRow>

          <TableRow className="bg-white dark:border-gray-700 dark:bg-[#121214]">
            <TableCell className="font-medium whitespace-nowrap text-gray-900 dark:text-white">
              Trapping Rain Water
            </TableCell>
            <TableCell>Two Pointers</TableCell>
            <TableCell className="text-red-500">Hard</TableCell>
            <TableCell>100 pts</TableCell>
            <TableCell>
              <a
                href="https://leetcode.com/problems/trapping-rain-water/description/"
                className="flex items-center gap-1 font-medium text-cyan-500 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Start <HiOutlineArrowRight className="h-3 w-3" />
              </a>
            </TableCell>
          </TableRow>

          <TableRow className="bg-white dark:border-gray-700 dark:bg-[#121214]">
            <TableCell className="font-medium whitespace-nowrap text-gray-900 dark:text-white">
              Merge k Sorted Lists
            </TableCell>
            <TableCell>Linked List</TableCell>
            <TableCell className="text-red-500">Hard</TableCell>
            <TableCell>100 pts</TableCell>
            <TableCell>
              <a
                href="https://leetcode.com/problems/merge-k-sorted-lists/description/"
                className="flex items-center gap-1 font-medium text-cyan-500 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Start <HiOutlineArrowRight className="h-3 w-3" />
              </a>
            </TableCell>
          </TableRow>

          <TableRow className="bg-white dark:border-gray-700 dark:bg-[#121214]">
            <TableCell className="font-medium whitespace-nowrap text-gray-900 dark:text-white">
              Regular Expression Matching
            </TableCell>
            <TableCell>Dynamic Programming</TableCell>
            <TableCell className="text-red-500">Hard</TableCell>
            <TableCell>100 pts</TableCell>
            <TableCell>
              <a
                href="https://leetcode.com/problems/regular-expression-matching/description/"
                className="flex items-center gap-1 font-medium text-cyan-500 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Start <HiOutlineArrowRight className="h-3 w-3" />
              </a>
            </TableCell>
          </TableRow>

          <TableRow className="bg-white dark:border-gray-700 dark:bg-[#121214]">
            <TableCell className="font-medium whitespace-nowrap text-gray-900 dark:text-white">
              First Missing Positive
            </TableCell>
            <TableCell>Array</TableCell>
            <TableCell className="text-red-500">Hard</TableCell>
            <TableCell>100 pts</TableCell>
            <TableCell>
              <a
                href="https://leetcode.com/problems/first-missing-positive/description/"
                className="flex items-center gap-1 font-medium text-cyan-500 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Start <HiOutlineArrowRight className="h-3 w-3" />
              </a>
            </TableCell>
          </TableRow>

          <TableRow className="bg-white dark:border-gray-700 dark:bg-[#121214]">
            <TableCell className="font-medium whitespace-nowrap text-gray-900 dark:text-white">
              Valid Number
            </TableCell>
            <TableCell>String</TableCell>
            <TableCell className="text-red-500">Hard</TableCell>
            <TableCell>100 pts</TableCell>
            <TableCell>
              <a
                href="https://leetcode.com/problems/valid-number/description/"
                className="flex items-center gap-1 font-medium text-cyan-500 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Start <HiOutlineArrowRight className="h-3 w-3" />
              </a>
            </TableCell>
          </TableRow>

          <TableRow className="bg-white dark:border-gray-700 dark:bg-[#121214]">
            <TableCell className="font-medium whitespace-nowrap text-gray-900 dark:text-white">
              Edit Distance
            </TableCell>
            <TableCell>Dynamic Programming</TableCell>
            <TableCell className="text-red-500">Hard</TableCell>
            <TableCell>100 pts</TableCell>
            <TableCell>
              <a
                href="https://leetcode.com/problems/edit-distance/description/"
                className="flex items-center gap-1 font-medium text-cyan-500 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Start <HiOutlineArrowRight className="h-3 w-3" />
              </a>
            </TableCell>
          </TableRow>

          <TableRow className="bg-white dark:border-gray-700 dark:bg-[#121214]">
            <TableCell className="font-medium whitespace-nowrap text-gray-900 dark:text-white">
              Largest Rectangle in Histogram
            </TableCell>
            <TableCell>Stack</TableCell>
            <TableCell className="text-red-500">Hard</TableCell>
            <TableCell>100 pts</TableCell>
            <TableCell>
              <a
                href="https://leetcode.com/problems/largest-rectangle-in-histogram/description/"
                className="flex items-center gap-1 font-medium text-cyan-500 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Start <HiOutlineArrowRight className="h-3 w-3" />
              </a>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  );
}
