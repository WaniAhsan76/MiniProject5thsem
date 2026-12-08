export const patterns = [
  // ==========================================
  // LEVEL 1: DSA FUNDAMENTALS
  // ==========================================
  {
    name: 'Time and Space Complexity',
    slug: 'time-space-complexity',
    description: 'Master Big-O notation, asymptotic analysis, worst/average/best case analysis, and memory trade-offs.',
    level: 1,
    levelName: 'DSA Fundamentals',
    order: 1,
    icon: 'Clock',
    conceptExplanation: `Time and Space Complexity analysis allows software engineers to quantify algorithm performance without relying on machine hardware. Big-O notation characterizes functions according to their growth rate: how the run time or memory usage grows as the input size N increases.

Key notations:
- **O(1) Constant**: Operations unaffected by input size (e.g., hash map lookup, array index access).
- **O(log N) Logarithmic**: Cutting search space in half at each step (e.g., binary search).
- **O(N) Linear**: Scanning through the entire input once.
- **O(N log N) Linearithmic**: Optimal comparison-based sorting (Merge Sort, QuickSort).
- **O(N^2) Quadratic**: Nested loops comparing all pairs.
- **O(2^N) Exponential**: Generating all subsets.
- **O(N!) Factorial**: Generating all permutations.

Space complexity measures auxiliary memory allocated, excluding the input itself unless specifically requested as total space.`,
    whenToUse: `• Analyze every problem before writing code to evaluate if your proposed approach fits within the 1-2 second interview execution window.
• Whenever constraints specify N <= 10^5, aim for O(N) or O(N log N). When N <= 10^3, O(N^2) might pass. When N <= 20, exponential algorithms O(2^N) are expected.`,
    howToIdentify: `• Check problem constraints (N). If N = 10^5, nested loops will cause Time Limit Exceeded (TLE) as modern judges execute ~10^8 operations per second.`,
    importantObservations: `• Dropping constants: O(2N) simplifies to O(N).
• Dominant terms: O(N^2 + N) simplifies to O(N^2).
• Auxiliary vs Total space: Recursive call stack takes O(H) space where H is maximum tree/recursion depth.`,
    commonMistakes: `• Ignoring recursion stack space when calculating memory footprint.
• Assuming String concatenation in loops is O(1) when in Java/Python it can be O(N), turning an O(N) loop into O(N^2).`,
    timeComplexity: 'Varies by algorithm (O(1) to O(N!))',
    spaceComplexity: 'Varies by auxiliary storage (O(1) to O(N))',
    pseudocode: `function analyzeAlgorithm(input_size N):
    if operations = c * N: return "O(N)"
    if operations = c * log2(N): return "O(log N)"
    if operations = c * N^2: return "O(N^2)"`,
    pythonImplementation: `def binary_search_analysis(arr, target):
    # Time: O(log N) - divides search space in half
    # Space: O(1) - constant auxiliary memory
    left, right = 0, len(arr) - 1
    while left <= right:
        mid = left + (right - left) // 2
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return -1`,
    javaImplementation: `public class ComplexityDemo {
    // O(N) Time, O(1) Auxiliary Space
    public static int linearScan(int[] nums) {
        int maxVal = Integer.MIN_VALUE;
        for (int num : nums) {
            if (num > maxVal) maxVal = num;
        }
        return maxVal;
    }
}`,
    interviewQuestions: [
      'What is the difference between Big-O, Big-Theta, and Big-Omega?',
      'Why is QuickSort preferred over MergeSort for arrays despite worst-case O(N^2)?',
      'What is amortized time complexity, and how does it apply to dynamic arrays like ArrayList / vector?',
      'How does recursion depth affect space complexity?',
      'Given an array of size 10^6, what time complexities will pass within 1 second?',
    ],
  },
  {
    name: 'Arrays',
    slug: 'arrays',
    description: 'Fundamental contiguous data structure supporting O(1) random access, in-place mutations, and prefix arrays.',
    level: 1,
    levelName: 'DSA Fundamentals',
    order: 2,
    icon: 'LayoutList',
    conceptExplanation: `Arrays store elements in contiguous memory locations. Because memory addresses are contiguous, reading or updating an element at index i takes O(1) time through simple pointer arithmetic: \`Address = BaseAddress + i * ElementSize\`.

However, inserting or deleting an element at an arbitrary index requires shifting elements, resulting in O(N) time complexity. Arrays serve as the building block for Hash Tables, Heaps, and Matrix computations.`,
    whenToUse: `• When you need fast index-based lookups.
• In-place data transformations where memory overhead must remain strictly O(1).
• Tracking frequencies of bounded values (e.g., ASCII characters 0-127).`,
    howToIdentify: `• The problem presents a sequence of numbers, stock prices, or discrete intervals.
• The prompt asks to modify the sequence in-place without allocating extra arrays.`,
    importantObservations: `• Two-pointer scans and in-place swapping can partition or sort elements in O(N) time with O(1) space.`,
    commonMistakes: `• Off-by-one errors with array bounds index 0 to N-1.
• Modifying an array while iterating over it with dynamic indices.`,
    timeComplexity: 'Access: O(1), Search: O(N), Insert/Delete: O(N)',
    spaceComplexity: 'O(N) contiguous storage',
    pseudocode: `for i from 0 to N-1:
    process(arr[i])`,
    pythonImplementation: `def reverse_array_inplace(nums):
    left, right = 0, len(nums) - 1
    while left < right:
        nums[left], nums[right] = nums[right], nums[left]
        left += 1
        right -= 1
    return nums`,
    javaImplementation: `public class ArrayOps {
    public static void rotate(int[] nums, int k) {
        k %= nums.length;
        reverse(nums, 0, nums.length - 1);
        reverse(nums, 0, k - 1);
        reverse(nums, k, nums.length - 1);
    }
    private static void reverse(int[] nums, int start, int end) {
        while (start < end) {
            int temp = nums[start];
            nums[start++] = nums[end];
            nums[end--] = temp;
        }
    }
}`,
    interviewQuestions: [
      'How does an ArrayList dynamically resize under the hood?',
      'How do you find the duplicate number in an array of size N+1 with numbers from 1 to N?',
      'Explain Kadanes Algorithm for maximum subarray sum.',
      'How do you rotate an array by K steps in O(1) auxiliary space?',
      'How can an array be partitioned around a pivot in O(N) time?',
    ],
  },
  {
    name: 'Strings',
    slug: 'strings',
    description: 'Character arrays, immutability in Java/Python, anagrams, palindromes, and rolling hashes.',
    level: 1,
    levelName: 'DSA Fundamentals',
    order: 3,
    icon: 'Type',
    conceptExplanation: `Strings represent sequences of characters. In languages like Java and Python, Strings are immutable, meaning any modification generates a new string object, which costs O(N) time. Using mutable alternatives like StringBuilder in Java is critical for linear performance.

Key techniques:
- Frequency frequency array: \`int[26]\` or \`int[128]\` for character counting in O(1) space.
- Palindrome checks: expanding around center or two pointers from edges.
- Anagram checks: sorting in O(N log N) or hash map/counting in O(N) time.`,
    whenToUse: `• Pattern matching, parsing text, checking palindromes, validating anagrams, tokenization.`,
    howToIdentify: `• Input consists of words, sentences, or encoded formats like JSON/parentheses.`,
    importantObservations: `• A frequency array of size 26 or 128 has O(1) auxiliary space complexity because the alphabet size is constant.`,
    commonMistakes: `• String concatenation in a loop: \`s += char\` inside an N-iteration loop is O(N^2) in Java/Python.`,
    timeComplexity: 'Character lookup: O(1), Substring: O(K)',
    spaceComplexity: 'O(N) memory',
    pseudocode: `count = array of size 26
for char c in string:
    count[c - 'a']++`,
    pythonImplementation: `def is_palindrome(s: str) -> bool:
    left, right = 0, len(s) - 1
    while left < right:
        while left < right and not s[left].isalnum():
            left += 1
        while left < right and not s[right].isalnum():
            right -= 1
        if s[left].lower() != s[right].lower():
            return False
        left += 1
        right -= 1
    return True`,
    javaImplementation: `public class StringPatterns {
    public static boolean isAnagram(String s, String t) {
        if (s.length() != t.length()) return false;
        int[] counts = new int[26];
        for (char c : s.toCharArray()) counts[c - 'a']++;
        for (char c : t.toCharArray()) {
            if (--counts[c - 'a'] < 0) return false;
        }
        return true;
    }
}`,
    interviewQuestions: [
      'Why are Strings immutable in Java?',
      'How does the KMP algorithm perform string matching in O(N) time?',
      'How do you check if two strings are isomorphic?',
      'Explain the Rabin-Karp rolling hash algorithm.',
      'How do you find the longest palindromic substring in O(N) time?',
    ],
  },
  {
    name: 'Basic Mathematics',
    slug: 'basic-mathematics',
    description: 'Prime numbers, GCD/LCM, modular arithmetic, fast exponentiation, and number manipulation.',
    level: 1,
    levelName: 'DSA Fundamentals',
    order: 4,
    icon: 'Calculator',
    conceptExplanation: `Mathematical concepts frequently appear in technical interviews to test algorithmic efficiency.
Key principles:
- **Euclidean Algorithm**: Computing Greatest Common Divisor in O(log(min(a,b))).
- **Sieve of Eratosthenes**: Generating all primes up to N in O(N log(log N)).
- **Binary Exponentiation**: Computing x^n in O(log n) time.
- **Modulo Arithmetic**: \`(a + b) % M = ((a % M) + (b % M)) % M\`. Preventing integer overflow in large calculations.`,
    whenToUse: `• Problems dealing with factors, prime factorization, digit reversal, or combinatorics.`,
    howToIdentify: `• Questions asking for answers modulo 10^9 + 7, prime checks, or power calculations.`,
    importantObservations: `• Checking if a number N is prime requires checking divisors only up to \`sqrt(N)\`.`,
    commonMistakes: `• Integer overflow when computing large factorials or powers before applying modulo.`,
    timeComplexity: 'GCD: O(log(min(a,b))), Fast Power: O(log N)',
    spaceComplexity: 'O(1) auxiliary',
    pseudocode: `function gcd(a, b):
    while b != 0:
        a, b = b, a % b
    return a`,
    pythonImplementation: `def power(base, exp, mod=10**9 + 7):
    res = 1
    base %= mod
    while exp > 0:
        if exp % 2 == 1:
            res = (res * base) % mod
        base = (base * base) % mod
        exp //= 2
    return res`,
    javaImplementation: `public class MathUtils {
    public static int gcd(int a, int b) {
        return b == 0 ? a : gcd(b, a % b);
    }
}`,
    interviewQuestions: [
      'How does the Sieve of Eratosthenes find primes in O(N log log N)?',
      'Explain modular inverse and Fermats Little Theorem.',
      'How do you count trailing zeroes in N! in O(log5 N) time?',
      'Explain the Euclidean GCD algorithm proof of correctness.',
    ],
  },
  {
    name: 'Basic Recursion',
    slug: 'basic-recursion',
    description: 'Base cases, recursive call stack, recurrence relations, and call stack visualization.',
    level: 1,
    levelName: 'DSA Fundamentals',
    order: 5,
    icon: 'Repeat',
    conceptExplanation: `Recursion is the process where a function solves a problem by calling itself on smaller subproblems.
Every recursive function requires:
1. **Base Case**: The condition where recursion terminates without further recursive calls.
2. **Recursive Step**: Calling the function with parameters strictly moving closer to the base case.
3. **Combination / Return Step**: Processing subproblem answers to form the parent answer.`,
    whenToUse: `• Tree traversals, divide-and-conquer algorithms, permutations, subset generation.`,
    howToIdentify: `• Problems that can be naturally decomposed into identical subproblems with smaller parameters.`,
    importantObservations: `• Each recursive call adds a stack frame. Excessive depth causes StackOverflowError.`,
    commonMistakes: `• Missing or incorrect base cases leading to infinite recursion.`,
    timeComplexity: 'Depends on branching factor b and depth d: O(b^d)',
    spaceComplexity: 'O(d) recursion stack space',
    pseudocode: `function solve(state):
    if is_base_case(state): return base_value
    return combine(solve(state_next))`,
    pythonImplementation: `def factorial(n):
    if n <= 1:
        return 1
    return n * factorial(n - 1)`,
    javaImplementation: `public class RecursionBasics {
    public static int fib(int n) {
        if (n <= 1) return n;
        return fib(n - 1) + fib(n - 2);
    }
}`,
    interviewQuestions: [
      'What is tail call optimization and does Java/Python support it?',
      'How do you convert any recursive algorithm to an iterative one using a Stack?',
      'Explain the Master Theorem for solving recurrence relations.',
    ],
  },

  // ==========================================
  // LEVEL 2: IMPORTANT PROBLEM-SOLVING PATTERNS
  // ==========================================
  {
    name: 'Two Pointers',
    slug: 'two-pointers',
    description: 'Scan or converge two indices across sorted or paired collections to solve problems in O(N) time with O(1) space.',
    level: 2,
    levelName: 'Important Problem-Solving Patterns',
    order: 6,
    icon: 'ArrowLeftRight',
    conceptExplanation: `The Two Pointers pattern involves iterating two pointers through an iterable simultaneously.
Common variants:
1. **Opposite Direction (Converging)**: One pointer starts at index 0, the other at N-1. They move toward each other (e.g., Two Sum on sorted array, Container With Most Water, Valid Palindrome).
2. **Same Direction (Slow & Fast)**: Both pointers start at index 0, but one moves faster or conditionally (e.g., Remove Duplicates, Partitioning).
3. **Two Arrays**: Scanning two sorted arrays simultaneously (e.g., Merge Sorted Array, Intersection of Two Arrays).`,
    whenToUse: `• Array or string is sorted (or sorting it first does not violate complexity).
• Searching for pairs or triplets meeting a target sum or constraint.
• In-place array transformations with O(1) space.`,
    howToIdentify: `• Looking for pairs whose sum/difference matches target in a sorted collection.
• Reversing, trapping water, or calculating maximum area between endpoints.`,
    importantObservations: `• Eliminates an entire dimension of brute-force search: drops O(N^2) to O(N) because moving a pointer deterministically discards non-viable candidate pairs.`,
    commonMistakes: `• Applying two pointers on unsorted data where moving pointers does not guarantee monotonic changes in sum/condition.`,
    timeComplexity: 'O(N) linear time (or O(N log N) if sorting needed)',
    spaceComplexity: 'O(1) auxiliary space',
    pseudocode: `left = 0, right = N - 1
while left < right:
    current_sum = arr[left] + arr[right]
    if current_sum == target: return (left, right)
    elif current_sum < target: left++
    else: right--`,
    pythonImplementation: `def two_sum_sorted(numbers, target):
    left, right = 0, len(numbers) - 1
    while left < right:
        total = numbers[left] + numbers[right]
        if total == target:
            return [left + 1, right + 1]
        elif total < target:
            left += 1
        else:
            right -= 1
    return []`,
    javaImplementation: `public class TwoPointers {
    public static int maxArea(int[] height) {
        int max = 0, left = 0, right = height.length - 1;
        while (left < right) {
            int h = Math.min(height[left], height[right]);
            max = Math.max(max, h * (right - left));
            if (height[left] < height[right]) left++;
            else right--;
        }
        return max;
    }
}`,
    interviewQuestions: [
      'Explain how 3Sum is solved using Two Pointers in O(N^2) time.',
      'How does Trapping Rain Water achieve O(N) time and O(1) space using two pointers?',
      'Why must the array be sorted for converging two pointers to work on Two Sum?',
    ],
  },
  {
    name: 'Sliding Window',
    slug: 'sliding-window',
    description: 'Maintain a contiguous subarray or substring window that dynamically expands and contracts to satisfy constraints in O(N) time.',
    level: 2,
    levelName: 'Important Problem-Solving Patterns',
    order: 7,
    icon: 'PanelLeft',
    conceptExplanation: `The Sliding Window pattern is used to perform operations on a specific window size of a given array or string.
Window types:
1. **Fixed Size Window**: Window size K is constant. Add the incoming element \`arr[right]\`, subtract outgoing \`arr[left]\`, and slide both rightwards.
2. **Dynamic / Flexible Window**: Window expands with the right pointer to include elements until a condition is violated, then the left pointer contracts until validity is restored.

Because each element enters the window once and leaves at most once, the amortized time is strictly O(N).`,
    whenToUse: `• Contiguous sequence problems (longest/shortest subarray or substring satisfying condition).
• Calculating running averages, maximum sums of size K, or anagram matches.`,
    howToIdentify: `• Keywords: "contiguous subarray", "longest substring without repeating characters", "minimum window substring".`,
    importantObservations: `• Both pointers only move forward. Do NOT reset the left pointer to the beginning of the array.`,
    commonMistakes: `• Forgetting to remove the left element from frequency hash maps when contracting.`,
    timeComplexity: 'O(N) linear time',
    spaceComplexity: 'O(K) where K is number of unique elements in window',
    pseudocode: `left = 0
for right from 0 to N-1:
    add arr[right] to window_state
    while window_is_invalid():
        remove arr[left] from window_state
        left++
    update_best_result()`,
    pythonImplementation: `def length_of_longest_substring(s: str) -> int:
    char_map = {}
    left = 0
    max_len = 0
    for right, char in enumerate(s):
        if char in char_map and char_map[char] >= left:
            left = char_map[char] + 1
        char_map[char] = right
        max_len = max(max_len, right - left + 1)
    return max_len`,
    javaImplementation: `public class SlidingWindow {
    public static int minSubArrayLen(int target, int[] nums) {
        int left = 0, sum = 0, minLen = Integer.MAX_VALUE;
        for (int right = 0; right < nums.length; right++) {
            sum += nums[right];
            while (sum >= target) {
                minLen = Math.min(minLen, right - left + 1);
                sum -= nums[left++];
            }
        }
        return minLen == Integer.MAX_VALUE ? 0 : minLen;
    }
}`,
    interviewQuestions: [
      'How does Minimum Window Substring maintain frequency counts efficiently?',
      'What is the difference between fixed-size and dynamic sliding window?',
      'How can you solve Longest Repeating Character Replacement using a sliding window in O(N)?',
    ],
  },
  {
    name: 'Binary Search',
    slug: 'binary-search',
    description: 'Logarithmic search dividing the search space by half on sorted arrays or monotonic answer spaces.',
    level: 2,
    levelName: 'Important Problem-Solving Patterns',
    order: 8,
    icon: 'Search',
    conceptExplanation: `Binary Search finds an item or boundary in a sorted collection in O(log N) time.
Core applications:
1. **Classic Lookup**: Finding index of target in sorted array.
2. **Search in Rotated Sorted Array**: Identifying which half is sorted to eliminate the other.
3. **Binary Search on Answer**: When the answer space is monotonic (if X is possible, all values > X or < X are also possible/impossible). E.g., Koko Eating Bananas, Capacity to Ship Packages.`,
    whenToUse: `• Searching in sorted arrays or rotated sorted arrays.
• Optimization problems asking for "minimum possible maximum" or "maximum possible minimum".`,
    howToIdentify: `• Sorted input or an answer range \`[low, high]\` where a predicate \`isPossible(mid)\` is monotonic.`,
    importantObservations: `• Compute mid using \`mid = low + (high - low) / 2\` to avoid integer overflow.`,
    commonMistakes: `• Infinite loops caused by incorrect \`low <= high\` condition vs \`low < high\` and \`low = mid\` vs \`low = mid + 1\`.`,
    timeComplexity: 'O(log N)',
    spaceComplexity: 'O(1) auxiliary space',
    pseudocode: `low = 0, high = N - 1
while low <= high:
    mid = low + (high - low) / 2
    if arr[mid] == target: return mid
    elif arr[mid] < target: low = mid + 1
    else: high = mid - 1
return -1`,
    pythonImplementation: `def binary_search(nums, target):
    low, high = 0, len(nums) - 1
    while low <= high:
        mid = low + (high - low) // 2
        if nums[mid] == target:
            return mid
        elif nums[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return -1`,
    javaImplementation: `public class BinarySearchPatterns {
    public static int searchRotated(int[] nums, int target) {
        int low = 0, high = nums.length - 1;
        while (low <= high) {
            int mid = low + (high - low) / 2;
            if (nums[mid] == target) return mid;
            if (nums[low] <= nums[mid]) {
                if (target >= nums[low] && target < nums[mid]) high = mid - 1;
                else low = mid + 1;
            } else {
                if (target > nums[mid] && target <= nums[high]) low = mid + 1;
                else high = mid - 1;
            }
        }
        return -1;
    }
}`,
    interviewQuestions: [
      'How does binary search on answer work for Koko Eating Bananas?',
      'How do you find the first and last position of an element in a sorted array in O(log N)?',
      'Explain how to find a peak element in an unsorted array in O(log N).',
    ],
  },
  {
    name: 'Prefix Sum',
    slug: 'prefix-sum',
    description: 'Precompute cumulative sums to answer range query questions in O(1) time and find subarray sums matching target in O(N).',
    level: 2,
    levelName: 'Important Problem-Solving Patterns',
    order: 9,
    icon: 'Plus',
    conceptExplanation: `Prefix Sum precomputes cumulative sums where \`prefix[i] = nums[0] + ... + nums[i-1]\`.
The sum of any subarray \`nums[i..j]\` can be computed in O(1) time: \`sum = prefix[j+1] - prefix[i]\`.
Combined with a Hash Map storing previous prefix sums, one can count subarrays summing to K in O(N) time.`,
    whenToUse: `• Answering repeated range sum queries.
• Finding subarrays whose sum equals K or is divisible by K.`,
    howToIdentify: `• Problem mentions contiguous subarray sums without negative constraints or with negative numbers.`,
    importantObservations: `• \`map.put(0, 1)\` must be initialized so subarrays starting at index 0 that sum to K are counted.`,
    commonMistakes: `• Using sliding window when array contains negative numbers (window sum is not monotonic). Use Prefix Sum + Hash Map instead!`,
    timeComplexity: 'Precompute: O(N), Query: O(1)',
    spaceComplexity: 'O(N) for prefix table/hash map',
    pseudocode: `prefix = [0]
for num in nums:
    prefix.append(prefix[-1] + num)
range_sum(i, j) = prefix[j+1] - prefix[i]`,
    pythonImplementation: `def subarray_sum_equals_k(nums, k):
    count = 0
    cur_sum = 0
    prefix_counts = {0: 1}
    for num in nums:
        cur_sum += num
        if cur_sum - k in prefix_counts:
            count += prefix_counts[cur_sum - k]
        prefix_counts[cur_sum] = prefix_counts.get(cur_sum, 0) + 1
    return count`,
    javaImplementation: `import java.util.HashMap;
public class PrefixSumDemo {
    public static int subarraySum(int[] nums, int k) {
        int count = 0, sum = 0;
        HashMap<Integer, Integer> map = new HashMap<>();
        map.put(0, 1);
        for (int num : nums) {
            sum += num;
            if (map.containsKey(sum - k)) count += map.get(sum - k);
            map.put(sum, map.getOrDefault(sum, 0) + 1);
        }
        return count;
    }
}`,
    interviewQuestions: [
      'Why does sliding window fail when negative numbers are present in subarray sum problems?',
      'How can 2D prefix sums answer rectangle sum queries in O(1) time?',
      'How do you find the longest subarray with equal numbers of 0s and 1s?',
    ],
  },
  {
    name: 'Hashing',
    slug: 'hashing',
    description: 'Hash Tables and Hash Sets for O(1) average time lookups, duplicate detection, grouping, and frequency tracking.',
    level: 2,
    levelName: 'Important Problem-Solving Patterns',
    order: 10,
    icon: 'Hash',
    conceptExplanation: `Hashing maps keys to memory buckets using a hash function. Provides O(1) average time for insertion, deletion, and lookup.
Key patterns:
- Two Sum: store \`target - num\` in map.
- Group Anagrams: use sorted string or tuple of character counts as hash keys.
- Longest Consecutive Sequence: use HashSet to check if \`num - 1\` exists to find sequence starts.`,
    whenToUse: `• When you need instantaneous O(1) check of whether an item was previously seen.
• Counting frequencies or grouping items by equivalence relations.`,
    howToIdentify: `• Looking for pairs, checking duplicates, finding frequencies.`,
    importantObservations: `• Worst-case time is O(N) during severe hash collision, but average is O(1).`,
    commonMistakes: `• Using mutable objects (like lists) as hash map keys without proper hashing.`,
    timeComplexity: 'O(1) average per operation, O(N) overall',
    spaceComplexity: 'O(N) storage',
    pseudocode: `seen = set()
for x in arr:
    if target - x in seen: return true
    seen.add(x)`,
    pythonImplementation: `def group_anagrams(strs):
    from collections import defaultdict
    groups = defaultdict(list)
    for s in strs:
        key = ''.join(sorted(s))
        groups[key].append(s)
    return list(groups.values())`,
    javaImplementation: `import java.util.*;
public class HashingDemo {
    public static int[] twoSum(int[] nums, int target) {
        Map<Integer, Integer> map = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            int complement = target - nums[i];
            if (map.containsKey(complement)) {
                return new int[] { map.get(complement), i };
            }
            map.put(nums[i], i);
        }
        return new int[0];
    }
}`,
    interviewQuestions: [
      'How are hash collisions resolved in Java HashMap vs Python dict?',
      'How do you achieve O(N) time for Longest Consecutive Sequence using a HashSet?',
      'What makes a good hash function?',
    ],
  },
  {
    name: 'Sorting and Searching',
    slug: 'sorting-searching',
    description: 'Merge Sort, Quick Sort, Custom Comparators, and QuickSelect for O(N) median/k-th element retrieval.',
    level: 2,
    levelName: 'Important Problem-Solving Patterns',
    order: 11,
    icon: 'ArrowUpDown',
    conceptExplanation: `Sorting rearranges items into monotonic order, simplifying subsequent operations like binary search or two pointers.
Algorithms:
- **Merge Sort**: Stable, guaranteed O(N log N) time, O(N) space.
- **Quick Sort**: In-place, O(N log N) average, O(N^2) worst case.
- **QuickSelect**: O(N) average time for finding Kth smallest/largest element without sorting the entire array.`,
    whenToUse: `• When grouping, removing duplicates, or interval merging becomes trivial once sorted.`,
    howToIdentify: `• Reordering items simplifies the problem or constraints ask for Kth rank.`,
    importantObservations: `• QuickSelect achieves linear O(N) average time by only recursing on one partition half.`,
    commonMistakes: `• Inconsistent custom comparator violating transitivity, causing sort crashes.`,
    timeComplexity: 'O(N log N) for full sort, O(N) for QuickSelect',
    spaceComplexity: 'O(1) in-place or O(N)',
    pseudocode: `sort(arr)
apply_linear_scan(arr)`,
    pythonImplementation: `def merge_intervals(intervals):
    intervals.sort(key=lambda x: x[0])
    merged = []
    for interval in intervals:
        if not merged or merged[-1][1] < interval[0]:
            merged.append(interval)
        else:
            merged[-1][1] = max(merged[-1][1], interval[1])
    return merged`,
    javaImplementation: `import java.util.Arrays;
public class SortingPatterns {
    public static int[][] merge(int[][] intervals) {
        Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));
        java.util.List<int[]> res = new java.util.ArrayList<>();
        for (int[] interval : intervals) {
            if (res.isEmpty() || res.get(res.size() - 1)[1] < interval[0]) {
                res.add(interval);
            } else {
                res.get(res.size() - 1)[1] = Math.max(res.get(res.size() - 1)[1], interval[1]);
            }
        }
        return res.toArray(new int[res.size()][]);
    }
}`,
    interviewQuestions: [
      'Explain the difference between stable and unstable sorting algorithms.',
      'How does QuickSelect find the K-th largest element in O(N) average time?',
      'When is TimSort chosen over traditional QuickSort?',
    ],
  },
  {
    name: 'Fast and Slow Pointers',
    slug: 'fast-slow-pointers',
    description: 'Hare and Tortoise algorithm for cycle detection, finding the middle of linked lists, and circular array loops.',
    level: 2,
    levelName: 'Important Problem-Solving Patterns',
    order: 12,
    icon: 'Rabbit',
    conceptExplanation: `Floyd's Cycle-Finding Algorithm uses two pointers moving at different speeds:
- \`slow\` moves 1 step per iteration.
- \`fast\` moves 2 steps per iteration.
If a cycle exists, the fast pointer will inevitably lap and meet the slow pointer in O(N) time with O(1) memory.
Once they meet, resetting one pointer to the head and moving both at 1 step locates the exact cycle start node.`,
    whenToUse: `• Detecting cycles in Linked Lists or implicit graph state transitions (e.g., Happy Number, Find Duplicate Number).
• Finding the midpoint of a linked list in a single pass.`,
    howToIdentify: `• Linked list problems or problems where each element points to a next element.`,
    importantObservations: `• The distance from head to cycle start equals the distance from meeting point to cycle start.`,
    commonMistakes: `• Null pointer exceptions when checking \`fast.next\` before checking \`fast != null\`.`,
    timeComplexity: 'O(N) linear time',
    spaceComplexity: 'O(1) constant auxiliary space',
    pseudocode: `slow = head, fast = head
while fast and fast.next:
    slow = slow.next
    fast = fast.next.next
    if slow == fast: return true
return false`,
    pythonImplementation: `def has_cycle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow == fast:
            return True
    return False`,
    javaImplementation: `public class CycleDetection {
    public static boolean hasCycle(ListNode head) {
        if (head == null) return false;
        ListNode slow = head, fast = head;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
            if (slow == fast) return true;
        }
        return false;
    }
}`,
    interviewQuestions: [
      'Provide mathematical proof of why Floyds algorithm detects the cycle entry node.',
      'How do you find the middle of a linked list in one pass using fast and slow pointers?',
      'How can Find the Duplicate Number in an array be mapped to cycle detection?',
    ],
  },
  {
    name: "Kadane's Algorithm",
    slug: 'kadanes-algorithm',
    description: 'Dynamic programming technique to compute the maximum contiguous subarray sum in a single O(N) pass with O(1) space.',
    level: 2,
    levelName: 'Important Problem-Solving Patterns',
    order: 13,
    icon: 'TrendingUp',
    conceptExplanation: `Kadane's Algorithm finds the maximum sum contiguous subarray within a one-dimensional numeric array.
At each index \`i\`, the maximum subarray sum ending at \`i\` is:
\`maxEndingHere = max(nums[i], maxEndingHere + nums[i])\`.
This represents a choice: either extend the previous subarray sum or start fresh from the current element.`,
    whenToUse: `• Maximum subarray sum problems, maximum circular subarray sum, maximum product subarray (with sign tracking).`,
    howToIdentify: `• Keywords: "contiguous subarray with maximum sum".`,
    importantObservations: `• If all numbers are negative, the result is simply the largest single element.`,
    commonMistakes: `• Initializing \`maxSoFar = 0\` instead of \`nums[0]\` or \`-Infinity\`, failing when all numbers are negative.`,
    timeComplexity: 'O(N) single pass',
    spaceComplexity: 'O(1) memory',
    pseudocode: `max_so_far = nums[0]
cur_max = nums[0]
for i from 1 to N-1:
    cur_max = max(nums[i], cur_max + nums[i])
    max_so_far = max(max_so_far, cur_max)
return max_so_far`,
    pythonImplementation: `def max_sub_array(nums):
    max_so_far = cur_max = nums[0]
    for x in nums[1:]:
        cur_max = max(x, cur_max + x)
        max_so_far = max(max_so_far, cur_max)
    return max_so_far`,
    javaImplementation: `public class KadaneDemo {
    public static int maxSubArray(int[] nums) {
        int maxSoFar = nums[0], curMax = nums[0];
        for (int i = 1; i < nums.length; i++) {
            curMax = Math.max(nums[i], curMax + nums[i]);
            maxSoFar = Math.max(maxSoFar, curMax);
        }
        return maxSoFar;
    }
}`,
    interviewQuestions: [
      'How can Kadanes algorithm be modified to return the starting and ending indices of the subarray?',
      'How do you solve Maximum Product Subarray where negative numbers flip signs?',
      'How do you adapt Kadane to solve Maximum Circular Subarray Sum?',
    ],
  },

  // ==========================================
  // LEVEL 3: ADVANCED PATTERNS
  // ==========================================
  {
    name: 'Recursion and Backtracking',
    slug: 'recursion-backtracking',
    description: 'Systematic exploration of all candidate solutions by building solutions incrementally and abandoning invalid paths.',
    level: 3,
    levelName: 'Advanced Patterns',
    order: 14,
    icon: 'GitBranch',
    conceptExplanation: `Backtracking builds candidate solutions incrementally. When a candidate cannot possibly be extended to a valid solution, the algorithm backtracks by undoing the choice and exploring the next alternative.
Pattern template:
1. Base case: Is current state a valid complete solution? If yes, record it.
2. Iterate through choices:
   a. Check if choice is valid (pruning).
   b. Apply choice (make move).
   c. Recurse.
   d. Undo choice (backtrack).`,
    whenToUse: `• Generating subsets, combinations, permutations, solving Sudoku, N-Queens, Word Search.`,
    howToIdentify: `• "Return all possible combinations / permutations", "Find all valid configurations".`,
    importantObservations: `• Pruning early prevents exploring entire branches of the state space tree, significantly improving runtime.`,
    commonMistakes: `• Forgetting to revert state in the backtrack step (e.g., forgetting \`path.pop()\` or unmarking visited cells).`,
    timeComplexity: 'Exponential: O(2^N) or O(N!)',
    spaceComplexity: 'O(N) for recursion depth',
    pseudocode: `function backtrack(candidate):
    if is_solution(candidate):
        output(candidate)
        return
    for choice in choices:
        if is_valid(choice):
            make_choice(choice)
            backtrack(candidate)
            undo_choice(choice)`,
    pythonImplementation: `def subsets(nums):
    result = []
    def backtrack(start, path):
        result.append(list(path))
        for i in range(start, len(nums)):
            path.append(nums[i])
            backtrack(i + 1, path)
            path.pop()
    backtrack(0, [])
    return result`,
    javaImplementation: `import java.util.*;
public class BacktrackDemo {
    public static List<List<Integer>> permute(int[] nums) {
        List<List<Integer>> res = new ArrayList<>();
        backtrack(nums, new ArrayList<>(), new boolean[nums.length], res);
        return res;
    }
    private static void backtrack(int[] nums, List<Integer> path, boolean[] used, List<List<Integer>> res) {
        if (path.size() == nums.length) {
            res.add(new ArrayList<>(path));
            return;
        }
        for (int i = 0; i < nums.length; i++) {
            if (used[i]) continue;
            used[i] = true;
            path.add(nums[i]);
            backtrack(nums, path, used, res);
            path.remove(path.size() - 1);
            used[i] = false;
        }
    }
}`,
    interviewQuestions: [
      'How does pruning turn an otherwise infeasible N-Queens search into a fast algorithm?',
      'How do you avoid generating duplicate subsets when the input array contains duplicates?',
      'Explain how backtracking is used in Sudoku solvers.',
    ],
  },
  {
    name: 'Linked Lists',
    slug: 'linked-lists',
    description: 'Singly and doubly linked lists, dummy heads, in-place pointer manipulation, reversal, and merge patterns.',
    level: 3,
    levelName: 'Advanced Patterns',
    order: 15,
    icon: 'Link',
    conceptExplanation: `Linked Lists consist of nodes containing data and reference pointers to the next (and previous) nodes.
Key techniques:
- **Dummy / Sentinel Node**: Adding a fake head node \`dummy = ListNode(0, head)\` eliminates edge cases when inserting/deleting the true head.
- **In-place Reversal**: Maintain \`prev\`, \`curr\`, and \`next_temp\` pointers to reverse links in O(N) time and O(1) space.`,
    whenToUse: `• Constant-time O(1) insertions/deletions once a node pointer is given.
• Implementing LRU Caches (combined with Hash Map).`,
    howToIdentify: `• Input node has \`val\` and \`next\` properties.`,
    importantObservations: `• Always save the \`curr.next\` pointer before modifying it, otherwise you lose the rest of the list!`,
    commonMistakes: `• Losing reference to head or creating circular references accidentally.`,
    timeComplexity: 'Traversal: O(N), Insert/Delete at known pointer: O(1)',
    spaceComplexity: 'O(1) auxiliary space for pointer manipulation',
    pseudocode: `prev = null, curr = head
while curr:
    next_node = curr.next
    curr.next = prev
    prev = curr
    curr = next_node
return prev`,
    pythonImplementation: `def reverse_list(head):
    prev = None
    curr = head
    while curr:
        nxt = curr.next
        curr.next = prev
        prev = curr
        curr = nxt
    return prev`,
    javaImplementation: `public class LinkedListOps {
    public static ListNode mergeTwoLists(ListNode l1, ListNode l2) {
        ListNode dummy = new ListNode(0);
        ListNode curr = dummy;
        while (l1 != null && l2 != null) {
            if (l1.val <= l2.val) { curr.next = l1; l1 = l1.next; }
            else { curr.next = l2; l2 = l2.next; }
            curr = curr.next;
        }
        curr.next = (l1 != null) ? l1 : l2;
        return dummy.next;
    }
}`,
    interviewQuestions: [
      'How does an LRU Cache combine a Doubly Linked List with a Hash Map?',
      'How do you reverse nodes in K-group?',
      'How do you reorder a linked list in O(N) time and O(1) space?',
    ],
  },
  {
    name: 'Stacks',
    slug: 'stacks',
    description: 'LIFO (Last-In First-Out) data structure for expression evaluation, parenthesis matching, and undo systems.',
    level: 3,
    levelName: 'Advanced Patterns',
    order: 16,
    icon: 'Layers',
    conceptExplanation: `Stacks operate on the Last-In First-Out (LIFO) principle. Elements can only be added (push) and removed (pop) from the top in O(1) time.
Primary applications:
- Validating nested structures (balanced parentheses, HTML tags).
- Evaluating postfix/infix arithmetic expressions.
- Function call emulation and DFS.`,
    whenToUse: `• When the most recently observed element must be processed before older elements.`,
    howToIdentify: `• Nested syntax, backtracking history, parsing mathematical expressions.`,
    importantObservations: `• Stacks turn nested linear verification problems into clean O(N) single-pass algorithms.`,
    commonMistakes: `• Calling \`pop()\` or \`peek()\` on an empty stack without checking \`!isEmpty()\`.`,
    timeComplexity: 'Push: O(1), Pop: O(1), Top: O(1)',
    spaceComplexity: 'O(N) memory',
    pseudocode: `stack = []
for char in s:
    if is_open(char): stack.push(char)
    else if stack.empty() or not match(stack.pop(), char): return false
return stack.empty()`,
    pythonImplementation: `def is_valid_parentheses(s: str) -> bool:
    stack = []
    mapping = {')': '(', '}': '{', ']': '['}
    for char in s:
        if char in mapping:
            top = stack.pop() if stack else '#'
            if mapping[char] != top:
                return False
        else:
            stack.append(char)
    return not stack`,
    javaImplementation: `import java.util.Stack;
public class StackDemo {
    public static int evalRPN(String[] tokens) {
        Stack<Integer> stack = new Stack<>();
        for (String t : tokens) {
            if ("+-*/".contains(t)) {
                int b = stack.pop(), a = stack.pop();
                if (t.equals("+")) stack.push(a + b);
                else if (t.equals("-")) stack.push(a - b);
                else if (t.equals("*")) stack.push(a * b);
                else stack.push(a / b);
            } else {
                stack.push(Integer.parseInt(t));
            }
        }
        return stack.pop();
    }
}`,
    interviewQuestions: [
      'How do you design a MinStack that supports push, pop, top, and getMin in O(1) time?',
      'How do you implement a Queue using two Stacks?',
      'How do you convert infix mathematical expressions to postfix (Shunting Yard)?',
    ],
  },
  {
    name: 'Queues',
    slug: 'queues',
    description: 'FIFO (First-In First-Out) data structure for breadth-first search, buffering, and scheduling.',
    level: 3,
    levelName: 'Advanced Patterns',
    order: 17,
    icon: 'ListOrdered',
    conceptExplanation: `Queues operate on First-In First-Out (FIFO) principle. Elements enter at the back (enqueue) and exit from the front (dequeue) in O(1) time.
Queues are the engine of Breadth-First Search (BFS) in trees and graphs, guaranteeing that nodes are processed in order of shortest distance from the source.`,
    whenToUse: `• Level-order tree traversal, graph BFS, rate limiting buffers, sliding window tracking.`,
    howToIdentify: `• Finding shortest path in unweighted graphs or processing items in order of arrival.`,
    importantObservations: `• In Python, use \`collections.deque\` instead of \`list\` because \`list.pop(0)\` is O(N) due to memory shifting.`,
    commonMistakes: `• Using an array without circular pointers in Java/C++, causing O(N) dequeue operations.`,
    timeComplexity: 'Enqueue: O(1), Dequeue: O(1)',
    spaceComplexity: 'O(W) where W is max level width',
    pseudocode: `queue.push(root)
while not queue.empty():
    node = queue.pop()
    for child in node.children: queue.push(child)`,
    pythonImplementation: `from collections import deque
def level_order(root):
    if not root: return []
    res, q = [], deque([root])
    while q:
        level = []
        for _ in range(len(q)):
            node = q.popleft()
            level.append(node.val)
            if node.left: q.append(node.left)
            if node.right: q.append(node.right)
        res.append(level)
    return res`,
    javaImplementation: `import java.util.*;
public class QueueDemo {
    public static List<List<Integer>> levelOrder(TreeNode root) {
        List<List<Integer>> res = new ArrayList<>();
        if (root == null) return res;
        Queue<TreeNode> q = new LinkedList<>();
        q.offer(root);
        while (!q.isEmpty()) {
            int size = q.size();
            List<Integer> level = new ArrayList<>();
            for (int i = 0; i < size; i++) {
                TreeNode curr = q.poll();
                level.add(curr.val);
                if (curr.left != null) q.offer(curr.left);
                if (curr.right != null) q.offer(curr.right);
            }
            res.add(level);
        }
        return res;
    }
}`,
    interviewQuestions: [
      'How does a circular queue avoid shifting elements upon dequeue?',
      'How do you implement a Stack using Queues?',
      'Why is BFS optimal for finding shortest paths in unweighted graphs?',
    ],
  },
  {
    name: 'Monotonic Stack',
    slug: 'monotonic-stack',
    description: 'Stack preserving strictly increasing or decreasing order to find the Next Greater or Previous Smaller Element in O(N).',
    level: 3,
    levelName: 'Advanced Patterns',
    order: 18,
    icon: 'BarChart',
    conceptExplanation: `A Monotonic Stack maintains its elements in monotonic (strictly increasing or decreasing) order.
When an incoming element violates the monotonicity condition, elements are popped from the stack until the invariant is restored.
Each element is pushed once and popped at most once, providing optimal O(N) time for "Next Greater Element", "Daily Temperatures", and "Largest Rectangle in Histogram".`,
    whenToUse: `• Finding next greater element, next smaller element, previous greater, or previous smaller element for all indices.
• Computing bounding histogram areas or stock span.`,
    howToIdentify: `• Keywords: "Next greater element", "days until warmer temperature", "maximum rectangular area".`,
    importantObservations: `• Storing indices on the stack rather than raw values allows you to determine both distances and values in O(1).`,
    commonMistakes: `• Misidentifying whether a monotonic increasing or monotonic decreasing stack is required.`,
    timeComplexity: 'O(N) amortized linear time',
    spaceComplexity: 'O(N) memory',
    pseudocode: `stack = []
for i from 0 to N-1:
    while stack and arr[stack.top] < arr[i]:
        prev_idx = stack.pop()
        res[prev_idx] = arr[i]
    stack.push(i)`,
    pythonImplementation: `def daily_temperatures(temperatures):
    n = len(temperatures)
    ans = [0] * n
    stack = [] # indices
    for i, t in enumerate(temperatures):
        while stack and temperatures[stack[-1]] < t:
            prev = stack.pop()
            ans[prev] = i - prev
        stack.append(i)
    return ans`,
    javaImplementation: `import java.util.Stack;
public class MonotonicStackDemo {
    public static int largestRectangleArea(int[] heights) {
        Stack<Integer> stack = new Stack<>();
        int maxArea = 0, n = heights.length;
        for (int i = 0; i <= n; i++) {
            int h = (i == n) ? 0 : heights[i];
            while (!stack.isEmpty() && heights[stack.peek()] >= h) {
                int height = heights[stack.pop()];
                int width = stack.isEmpty() ? i : i - 1 - stack.peek();
                maxArea = Math.max(maxArea, height * width);
            }
            stack.push(i);
        }
        return maxArea;
    }
}`,
    interviewQuestions: [
      'Explain how Largest Rectangle in Histogram achieves O(N) using a monotonic stack.',
      'How does Next Greater Element II handle circular arrays using a monotonic stack?',
    ],
  },
  {
    name: 'Monotonic Queue',
    slug: 'monotonic-queue',
    description: 'Double-ended queue (deque) maintaining monotonic values for O(1) sliding window maximum or minimum retrieval.',
    level: 3,
    levelName: 'Advanced Patterns',
    order: 19,
    icon: 'BarChart3',
    conceptExplanation: `A Monotonic Queue (typically implemented via a \`deque\`) maintains values in sorted order.
It allows:
1. Pushing an element: Popping elements from the back that are smaller than the incoming element.
2. Querying maximum: Front of the deque is always the window maximum in O(1).
3. Expiring elements: Popping from the front if the element has slid outside the window.`,
    whenToUse: `• Finding sliding window maximum or minimum in O(N) total time.`,
    howToIdentify: `• "Find the maximum in every sliding window of size K".`,
    importantObservations: `• Storing indices in the deque allows instant expiration checking: \`if deque.front() <= i - K: deque.pop_front()\`.`,
    commonMistakes: `• Using a priority queue (Heap) which takes O(N log K) instead of the optimal O(N) with a monotonic deque.`,
    timeComplexity: 'O(N) overall, O(1) amortized per element',
    spaceComplexity: 'O(K) window size',
    pseudocode: `deque = []
for i from 0 to N-1:
    if deque.front() <= i - K: deque.pop_front()
    while deque and arr[deque.back()] < arr[i]: deque.pop_back()
    deque.push_back(i)
    if i >= K - 1: result.append(arr[deque.front()])`,
    pythonImplementation: `from collections import deque
def max_sliding_window(nums, k):
    q = deque()
    res = []
    for i, n in enumerate(nums):
        while q and q[0] <= i - k:
            q.popleft()
        while q and nums[q[-1]] < n:
            q.pop()
        q.append(i)
        if i >= k - 1:
            res.append(nums[q[0]])
    return res`,
    javaImplementation: `import java.util.*;
public class MonotonicQueueDemo {
    public static int[] maxSlidingWindow(int[] nums, int k) {
        int n = nums.length;
        int[] res = new int[n - k + 1];
        Deque<Integer> q = new ArrayDeque<>();
        for (int i = 0; i < n; i++) {
            while (!q.isEmpty() && q.peekFirst() <= i - k) q.pollFirst();
            while (!q.isEmpty() && nums[q.peekLast()] < nums[i]) q.pollLast();
            q.offerLast(i);
            if (i >= k - 1) res[i - k + 1] = nums[q.peekFirst()];
        }
        return res;
    }
}`,
    interviewQuestions: [
      'Why is a Monotonic Deque O(N) while a Max-Heap is O(N log K) for sliding window maximum?',
      'How can a Monotonic Queue optimize 1D Dynamic Programming transitions?',
    ],
  },
  {
    name: 'Trees',
    slug: 'trees',
    description: 'Hierarchical node structures, binary trees, DFS (Pre, In, Post-order), BFS, tree diameters, and LCA.',
    level: 3,
    levelName: 'Advanced Patterns',
    order: 20,
    icon: 'GitFork',
    conceptExplanation: `A tree is a non-linear hierarchical data structure consisting of nodes connected by edges without cycles.
Traversals:
- **Pre-order**: Node -> Left -> Right (used for serialization, cloning).
- **In-order**: Left -> Node -> Right (produces sorted order in BST).
- **Post-order**: Left -> Right -> Node (used for deletion, bottom-up calculations like tree height/diameter).
- **Level-order (BFS)**: Row by row using a Queue.`,
    whenToUse: `• Hierarchical data, document object models (DOM), syntax trees, fast lookups.`,
    howToIdentify: `• Node has \`left\` and \`right\` pointers.`,
    importantObservations: `• Most tree problems are solved recursively using post-order: compute child answers first, then synthesize root answer.`,
    commonMistakes: `• Forgetting the null check base case: \`if (!root) return 0;\`.`,
    timeComplexity: 'O(N) visiting each node once',
    spaceComplexity: 'O(H) recursion stack where H is tree height (log N balanced, N skewed)',
    pseudocode: `function dfs(node):
    if not node: return 0
    left_h = dfs(node.left)
    right_h = dfs(node.right)
    return 1 + max(left_h, right_h)`,
    pythonImplementation: `def max_depth(root):
    if not root:
        return 0
    return 1 + max(max_depth(root.left), max_depth(root.right))`,
    javaImplementation: `public class TreeTraversals {
    public static TreeNode invertTree(TreeNode root) {
        if (root == null) return null;
        TreeNode left = invertTree(root.left);
        TreeNode right = invertTree(root.right);
        root.left = right;
        root.right = left;
        return root;
    }
}`,
    interviewQuestions: [
      'How do you find the Lowest Common Ancestor (LCA) in a Binary Tree?',
      'Explain how to calculate the Diameter of a Binary Tree in O(N) time.',
      'How do you serialize and deserialize a binary tree?',
    ],
  },
  {
    name: 'Binary Search Trees',
    slug: 'binary-search-trees',
    description: 'BST property (left < root < right), balanced trees (AVL, Red-Black), range queries, and validation.',
    level: 3,
    levelName: 'Advanced Patterns',
    order: 21,
    icon: 'TreeDeciduous',
    conceptExplanation: `A Binary Search Tree (BST) enforces that for any node:
- All values in the left subtree are strictly less than node.val.
- All values in the right subtree are strictly greater than node.val.
This property enables logarithmic O(log N) search, insertion, and deletion when balanced. In-order traversal of a BST always yields sorted ascending values.`,
    whenToUse: `• Maintaining a dynamically sorted collection with fast lookups and range queries.`,
    howToIdentify: `• Problem states "Binary Search Tree", asks for Kth smallest element, or range sum in BST.`,
    importantObservations: `• To validate a BST, every node must satisfy a valid range \`(low, high)\` passed down from ancestors, not just direct parent comparison!`,
    commonMistakes: `• Checking only that \`node.left.val < node.val < node.right.val\` which fails to catch invalid deeper descendants.`,
    timeComplexity: 'O(log N) balanced, O(N) worst-case degenerate',
    spaceComplexity: 'O(H) recursion depth',
    pseudocode: `function validate(node, min_val, max_val):
    if not node: return true
    if node.val <= min_val or node.val >= max_val: return false
    return validate(node.left, min_val, node.val) and validate(node.right, node.val, max_val)`,
    pythonImplementation: `def is_valid_bst(root):
    def validate(node, low, high):
        if not node: return True
        if node.val <= low or node.val >= high: return False
        return validate(node.left, low, node.val) and validate(node.right, node.val, high)
    return validate(root, float('-inf'), float('inf'))`,
    javaImplementation: `public class BSTValidator {
    public static boolean isValidBST(TreeNode root) {
        return helper(root, Long.MIN_VALUE, Long.MAX_VALUE);
    }
    private static boolean helper(TreeNode node, long min, long max) {
        if (node == null) return true;
        if (node.val <= min || node.val >= max) return false;
        return helper(node.left, min, node.val) && helper(node.right, node.val, max);
    }
}`,
    interviewQuestions: [
      'How do you find the K-th smallest element in a BST without traversing the entire tree?',
      'How do you delete a node with two children in a BST?',
      'What is an AVL tree and how do tree rotations restore balance?',
    ],
  },
  {
    name: 'Heaps and Priority Queues',
    slug: 'heaps',
    description: 'Binary heaps, min-heaps, max-heaps, top-K frequent elements, and finding medians in continuous data streams.',
    level: 3,
    levelName: 'Advanced Patterns',
    order: 22,
    icon: 'Triangle',
    conceptExplanation: `A Heap is a complete binary tree satisfying the heap property:
- Min-Heap: Root holds the minimum element (\`parent <= children\`).
- Max-Heap: Root holds the maximum element (\`parent >= children\`).
Operations:
- Peek min/max: O(1).
- Push / Pop: O(log K).
- Heapify an array: O(N) linear time!
Maintains the top K elements in O(N log K) time without sorting the entire array.`,
    whenToUse: `• Top-K problems, merge K sorted lists, dynamic median finding, Dijkstra's algorithm.`,
    howToIdentify: `• Keywords: "Find Kth largest", "Top K frequent", "median from stream".`,
    importantObservations: `• To find the Kth largest element, use a Min-Heap of size K! The root will be the Kth largest.`,
    commonMistakes: `• In Python, \`heapq\` is min-heap by default. To make a max-heap, multiply numbers by -1.`,
    timeComplexity: 'Push/Pop: O(log K), Peek: O(1)',
    spaceComplexity: 'O(K) storage',
    pseudocode: `min_heap = []
for x in nums:
    heap.push(x)
    if heap.size > K: heap.pop()
return heap.peek()`,
    pythonImplementation: `import heapq
def find_kth_largest(nums, k):
    heap = []
    for num in nums:
        heapq.heappush(heap, num)
        if len(heap) > k:
            heapq.heappop(heap)
    return heap[0]`,
    javaImplementation: `import java.util.PriorityQueue;
public class HeapDemo {
    public static int findKthLargest(int[] nums, int k) {
        PriorityQueue<Integer> minHeap = new PriorityQueue<>();
        for (int num : nums) {
            minHeap.offer(num);
            if (minHeap.size() > k) minHeap.poll();
        }
        return minHeap.peek();
    }
}`,
    interviewQuestions: [
      'How does the two-heap approach (max-heap + min-heap) find median from a data stream in O(1) peek time?',
      'How do you merge K sorted linked lists using a min-heap in O(N log K)?',
      'Why is building a heap from an array of size N an O(N) operation instead of O(N log N)?',
    ],
  },
  {
    name: 'Greedy Algorithms',
    slug: 'greedy',
    description: 'Making locally optimal choices at each stage with the hope of finding a global optimum.',
    level: 3,
    levelName: 'Advanced Patterns',
    order: 23,
    icon: 'Zap',
    conceptExplanation: `A greedy algorithm makes the locally best choice at each step without ever backtracking.
Greedy choice property: A global optimum can be reached by selecting the local optimum.
Optimal substructure: An optimal solution contains optimal solutions to its subproblems.
Standard examples: Interval scheduling, Jump Game, Gas Station, Huffman coding.`,
    whenToUse: `• Scheduling non-overlapping intervals, coin change when denominations are canonical, reachability problems.`,
    howToIdentify: `• When sorting elements first allows simple left-to-right greedy choices that never need to be reconsidered.`,
    importantObservations: `• Greedy doesn't work for all optimization problems (e.g., general 0/1 Knapsack requires Dynamic Programming). Prove greedy choice first!`,
    commonMistakes: `• Assuming greedy works without verifying counterexamples.`,
    timeComplexity: 'Often O(N log N) due to initial sort, then O(N) greedy pass',
    spaceComplexity: 'O(1) to O(N)',
    pseudocode: `sort_by_criteria(items)
for item in items:
    if is_compatible(item): select(item)`,
    pythonImplementation: `def can_jump(nums):
    max_reach = 0
    for i, jump in enumerate(nums):
        if i > max_reach: return False
        max_reach = max(max_reach, i + jump)
    return True`,
    javaImplementation: `public class GreedyJump {
    public static boolean canJump(int[] nums) {
        int reachable = 0;
        for (int i = 0; i < nums.length; i++) {
            if (i > reachable) return false;
            reachable = Math.max(reachable, i + nums[i]);
        }
        return true;
    }
}`,
    interviewQuestions: [
      'How does interval scheduling greedy strategy prove optimality by ending time?',
      'Explain the difference between 0/1 Knapsack (DP) and Fractional Knapsack (Greedy).',
      'Explain the greedy gas station complete circuit proof.',
    ],
  },
  {
    name: 'Intervals',
    slug: 'intervals',
    description: 'Merging overlapping intervals, inserting intervals, finding non-overlapping intervals, and meeting rooms.',
    level: 3,
    levelName: 'Advanced Patterns',
    order: 24,
    icon: 'Calendar',
    conceptExplanation: `Interval problems involve pairs of start and end times \`[start, end]\`.
Key steps:
1. Sort intervals by start time (or sometimes end time).
2. Compare the current interval with the previous:
   - If \`current.start <= prev.end\`, they overlap! Merge them: \`prev.end = max(prev.end, current.end)\`.
   - Else, no overlap: add current to results.`,
    whenToUse: `• Meeting rooms, calendar conflicts, scheduling, range merges.`,
    howToIdentify: `• Input consists of 2D arrays like \`[[1, 3], [2, 6], [8, 10]]\`.`,
    importantObservations: `• Sorting by start time transforms 2D interval overlap questions into 1D linear scans.`,
    commonMistakes: `• Forgetting \`max(prev.end, curr.end)\` when merging; curr.end may be smaller if interval is completely inside previous!`,
    timeComplexity: 'O(N log N) sorting + O(N) scan',
    spaceComplexity: 'O(N) for output array',
    pseudocode: `sort intervals by start
merged = [intervals[0]]
for curr in intervals[1:]:
    if curr.start <= merged.last.end:
        merged.last.end = max(merged.last.end, curr.end)
    else: merged.append(curr)`,
    pythonImplementation: `def insert(intervals, new_interval):
    res = []
    i = 0
    n = len(intervals)
    while i < n and intervals[i][1] < new_interval[0]:
        res.append(intervals[i])
        i += 1
    while i < n and intervals[i][0] <= new_interval[1]:
        new_interval[0] = min(new_interval[0], intervals[i][0])
        new_interval[1] = max(new_interval[1], intervals[i][1])
        i += 1
    res.append(new_interval)
    while i < n:
        res.append(intervals[i])
        i += 1
    return res`,
    javaImplementation: `import java.util.*;
public class IntervalDemo {
    public static int minMeetingRooms(int[][] intervals) {
        if (intervals.length == 0) return 0;
        int[] starts = new int[intervals.length];
        int[] ends = new int[intervals.length];
        for (int i = 0; i < intervals.length; i++) {
            starts[i] = intervals[i][0];
            ends[i] = intervals[i][1];
        }
        Arrays.sort(starts);
        Arrays.sort(ends);
        int rooms = 0, endIdx = 0;
        for (int start : starts) {
            if (start < ends[endIdx]) rooms++;
            else endIdx++;
        }
        return rooms;
    }
}`,
    interviewQuestions: [
      'How does Meeting Rooms II use a Min-Heap or two sorted arrays to count concurrent rooms in O(N log N)?',
      'How do you merge intervals in an already sorted stream of intervals?',
    ],
  },
  {
    name: 'Bit Manipulation',
    slug: 'bit-manipulation',
    description: 'Binary representations, bitwise operators (&, |, ^, ~, <<, >>), bitmasks, and Brian Kernighans algorithm.',
    level: 3,
    levelName: 'Advanced Patterns',
    order: 25,
    icon: 'Binary',
    conceptExplanation: `Bit manipulation operates directly on binary integer representations at machine speed.
Key bitwise tricks:
- \`x ^ x = 0\`, \`x ^ 0 = x\` (XOR cancellation).
- Check if i-th bit is set: \`(n & (1 << i)) != 0\`.
- Set i-th bit: \`n |= (1 << i)\`.
- Clear i-th bit: \`n &= ~(1 << i)\`.
- Clear lowest set bit: \`n & (n - 1)\` (Brian Kernighan's algorithm for counting 1-bits).
- Check power of two: \`n > 0 && (n & (n - 1)) == 0\`.`,
    whenToUse: `• Finding single non-paired numbers, counting set bits, state representation (bitmasks for up to 30 items).`,
    howToIdentify: `• Problem mentions O(1) space, binary representations, or subset masks.`,
    importantObservations: `• Bitmask DP can replace set objects with a single integer, running exponentially faster with negligible memory.`,
    commonMistakes: `• Operator precedence: bitwise operators (\`&\`, \`|\`, \`^\`) have lower precedence than \`==\` and \`+\`. Always use parentheses! \`((n & 1) == 0)\`.`,
    timeComplexity: 'O(1) machine operations',
    spaceComplexity: 'O(1) memory',
    pseudocode: `count = 0
while n > 0:
    n = n & (n - 1)
    count++
return count`,
    pythonImplementation: `def single_number(nums):
    res = 0
    for num in nums:
        res ^= num
    return res`,
    javaImplementation: `public class BitOperations {
    public static int hammingWeight(int n) {
        int count = 0;
        while (n != 0) {
            n &= (n - 1);
            count++;
        }
        return count;
    }
}`,
    interviewQuestions: [
      'How does XOR solve Single Number in O(N) time and O(1) space?',
      'How do you find the two non-repeating numbers in an array where every other number appears twice?',
      'Explain how bitmasks represent states in TSP (Traveling Salesperson) Dynamic Programming.',
    ],
  },

  // ==========================================
  // LEVEL 4: ADVANCED DATA STRUCTURES AND ALGORITHMS
  // ==========================================
  {
    name: 'Graphs',
    slug: 'graphs',
    description: 'Vertices and edges, adjacency lists vs matrices, directed/undirected graphs, and bipartite graphs.',
    level: 4,
    levelName: 'Advanced Data Structures and Algorithms',
    order: 26,
    icon: 'Share2',
    conceptExplanation: `Graphs model relationships between entities (vertices V and edges E).
Representations:
- **Adjacency List**: \`Map<Integer, List<Integer>>\`. Space: O(V + E). Preferred for sparse graphs.
- **Adjacency Matrix**: \`int[V][V]\`. Space: O(V^2). O(1) edge lookup, better for dense graphs.
Types: Directed (DAG), Undirected, Weighted, Cyclic/Acyclic, Bipartite.`,
    whenToUse: `• Networks, social connections, state transitions, dependencies, grid maps.`,
    howToIdentify: `• Entities connected by relationships, matrices representing maps, dependencies between tasks.`,
    importantObservations: `• In 2D grids, each cell \`(r, c)\` can be viewed as a graph vertex with up to 4 edges to adjacent neighbors.`,
    commonMistakes: `• Forgetting to track \`visited\` set in cyclic graphs leading to infinite loops.`,
    timeComplexity: 'O(V + E) traversal',
    spaceComplexity: 'O(V + E) for adjacency list + visited set',
    pseudocode: `adj = map of lists
for u, v in edges:
    adj[u].append(v)
    adj[v].append(u)`,
    pythonImplementation: `def build_graph(num_nodes, edges):
    from collections import defaultdict
    adj = defaultdict(list)
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)
    return adj`,
    javaImplementation: `import java.util.*;
public class GraphBasics {
    public static Map<Integer, List<Integer>> buildGraph(int n, int[][] edges) {
        Map<Integer, List<Integer>> adj = new HashMap<>();
        for (int i = 0; i < n; i++) adj.put(i, new ArrayList<>());
        for (int[] edge : edges) {
            adj.get(edge[0]).add(edge[1]);
            adj.get(edge[1]).add(edge[0]);
        }
        return adj;
    }
}`,
    interviewQuestions: [
      'When is an adjacency matrix preferred over an adjacency list?',
      'How do you check if an undirected graph is bipartite using 2-coloring?',
      'How do you detect a cycle in a directed vs undirected graph?',
    ],
  },
  {
    name: 'Graph Traversal (BFS and DFS)',
    slug: 'graph-traversal',
    description: 'Breadth-First Search (shortest path in unweighted graph) and Depth-First Search (connected components, cycle detection).',
    level: 4,
    levelName: 'Advanced Data Structures and Algorithms',
    order: 27,
    icon: 'Route',
    conceptExplanation: `Traversal systematically visits every reachable vertex in a graph:
- **BFS (Queue)**: Explores concentric circles layer-by-layer. Guarantees finding the minimum number of edges (shortest path) from source in unweighted graphs.
- **DFS (Stack/Recursion)**: Explores deep along a path until blocked, then backtracks. Ideal for connected components, topological sorting, and cycle detection.`,
    whenToUse: `• Number of Islands (flood fill), Word Ladder (BFS shortest path), Clone Graph, Course Schedule.`,
    howToIdentify: `• Connected regions on grids or shortest step questions.`,
    importantObservations: `• Mark nodes as visited immediately upon adding to BFS queue, NOT when dequeuing, to prevent adding duplicate nodes.`,
    commonMistakes: `• Stack overflow in DFS on deep graphs. Use BFS or iterative stack when V is large.`,
    timeComplexity: 'O(V + E) time',
    spaceComplexity: 'O(V) for visited set and queue/stack',
    pseudocode: `q = [start]
visited.add(start)
while q:
    node = q.pop(0)
    for neighbor in adj[node]:
        if neighbor not in visited:
            visited.add(neighbor)
            q.append(neighbor)`,
    pythonImplementation: `def num_islands(grid):
    if not grid: return 0
    rows, cols = len(grid), len(grid[0])
    islands = 0
    def dfs(r, c):
        if r < 0 or c < 0 or r >= rows or c >= cols or grid[r][c] != '1':
            return
        grid[r][c] = '0' # mark visited
        dfs(r + 1, c); dfs(r - 1, c); dfs(r, c + 1); dfs(r, c - 1)
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == '1':
                islands += 1
                dfs(r, c)
    return islands`,
    javaImplementation: `public class IslandCounter {
    public int numIslands(char[][] grid) {
        int count = 0;
        for (int r = 0; r < grid.length; r++) {
            for (int c = 0; c < grid[0].length; c++) {
                if (grid[r][c] == '1') {
                    count++;
                    dfs(grid, r, c);
                }
            }
        }
        return count;
    }
    private void dfs(char[][] g, int r, int c) {
        if (r < 0 || c < 0 || r >= g.length || c >= g[0].length || g[r][c] != '1') return;
        g[r][c] = '0';
        dfs(g, r+1, c); dfs(g, r-1, c); dfs(g, r, c+1); dfs(g, r, c-1);
    }
}`,
    interviewQuestions: [
      'Why does Word Ladder use BFS instead of DFS for minimum transformations?',
      'How does bidirectional BFS optimize search time from O(B^D) to O(B^(D/2))?',
      'How do you find connected components in a disjoint graph?',
    ],
  },
  {
    name: 'Topological Sorting',
    slug: 'topological-sorting',
    description: 'Linear ordering of vertices in a Directed Acyclic Graph (DAG) such that for every edge u -> v, u appears before v.',
    level: 4,
    levelName: 'Advanced Data Structures and Algorithms',
    order: 28,
    icon: 'ArrowDown',
    conceptExplanation: `Topological Sort orders vertices in a DAG such that dependencies are satisfied before dependents.
Algorithms:
1. **Kahns Algorithm (BFS)**:
   - Compute in-degrees of all vertices.
   - Enqueue all vertices with in-degree 0.
   - Dequeue vertex, decrement neighbor in-degrees. If neighbor reaches 0, enqueue it.
   - If total processed != V, a cycle exists!
2. **DFS with Post-order**: Run DFS and push to stack upon exit. Reverse gives topological order.`,
    whenToUse: `• Build systems, task scheduling with prerequisites (Course Schedule), package managers (npm/pip).`,
    howToIdentify: `• "Task A must be completed before Task B", "Prerequisites", "Order of compilation".`,
    importantObservations: `• Topological sorting is ONLY possible on Directed Acyclic Graphs (DAG). Any cycle makes topological ordering impossible.`,
    commonMistakes: `• Forgetting to detect cycles when resolving dependencies.`,
    timeComplexity: 'O(V + E) linear time',
    spaceComplexity: 'O(V + E) for graph and in-degree array',
    pseudocode: `in_degree = [0] * V
q = [v for v in V if in_degree[v] == 0]
order = []
while q:
    u = q.pop()
    order.append(u)
    for v in adj[u]:
        in_degree[v]--
        if in_degree[v] == 0: q.append(v)
return order if len(order) == V else []`,
    pythonImplementation: `from collections import deque, defaultdict
def find_order(num_courses, prerequisites):
    adj = defaultdict(list)
    in_degree = [0] * num_courses
    for dest, src in prerequisites:
        adj[src].append(dest)
        in_degree[dest] += 1
    q = deque([i for i in range(num_courses) if in_degree[i] == 0])
    order = []
    while q:
        curr = q.popleft()
        order.append(curr)
        for neighbor in adj[curr]:
            in_degree[neighbor] -= 1
            if in_degree[neighbor] == 0:
                q.append(neighbor)
    return order if len(order) == num_courses else []`,
    javaImplementation: `import java.util.*;
public class TopoSort {
    public static int[] findOrder(int numCourses, int[][] prerequisites) {
        int[] inDegree = new int[numCourses];
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < numCourses; i++) adj.add(new ArrayList<>());
        for (int[] p : prerequisites) {
            adj.get(p[1]).add(p[0]);
            inDegree[p[0]]++;
        }
        Queue<Integer> q = new LinkedList<>();
        for (int i = 0; i < numCourses; i++) if (inDegree[i] == 0) q.offer(i);
        int[] order = new int[numCourses];
        int idx = 0;
        while (!q.isEmpty()) {
            int curr = q.poll();
            order[idx++] = curr;
            for (int next : adj.get(curr)) {
                if (--inDegree[next] == 0) q.offer(next);
            }
        }
        return idx == numCourses ? order : new int[0];
    }
}`,
    interviewQuestions: [
      'How does Kahns algorithm detect cycles during topological sort?',
      'How does DFS with 3-color tracking (White, Gray, Black) detect cycles in directed graphs?',
    ],
  },
  {
    name: 'Union Find',
    slug: 'union-find',
    description: 'Disjoint Set Union (DSU) data structure with path compression and union by rank for near-constant time component queries.',
    level: 4,
    levelName: 'Advanced Data Structures and Algorithms',
    order: 29,
    icon: 'Merge',
    conceptExplanation: `Disjoint Set Union (DSU) tracks elements partitioned into disjoint subsets.
Key operations:
- \`find(x)\`: Determines which subset element \`x\` belongs to.
- \`union(x, y)\`: Merges the subsets containing \`x\` and \`y\`.
Optimizations:
1. **Path Compression**: \`parent[x] = find(parent[x])\` flattens tree during find.
2. **Union by Rank**: Attach shorter tree under root of taller tree.
With both optimizations, operations run in nearly O(1) time: \`O(alpha(N))\` where alpha is the inverse Ackermann function.`,
    whenToUse: `• Kruskals Minimum Spanning Tree, dynamic connectivity, detecting cycles in undirected graphs.`,
    howToIdentify: `• Elements continuously connecting, checking if two nodes belong to the same connected component.`,
    importantObservations: `• \`union(u, v)\` returning false signifies an edge connecting two already-connected nodes: that edge creates a cycle!`,
    commonMistakes: `• Omitting path compression, which can degenerate trees into O(N) linked lists.`,
    timeComplexity: 'O(alpha(N)) ~ O(1) amortized per operation',
    spaceComplexity: 'O(N) for parent and rank arrays',
    pseudocode: `class DSU:
    parent = [0..N-1], rank = [0..N-1]
    find(x):
        if parent[x] != x: parent[x] = find(parent[x])
        return parent[x]
    union(x, y):
        rx, ry = find(x), find(y)
        if rx == ry: return false
        if rank[rx] < rank[ry]: rx, ry = ry, rx
        parent[ry] = rx
        if rank[rx] == rank[ry]: rank[rx]++
        return true`,
    pythonImplementation: `class DSU:
    def __init__(self, n):
        self.parent = list(range(n))
        self.rank = [1] * n
    def find(self, x):
        if self.parent[x] != x:
            self.parent[x] = self.find(self.parent[x])
        return self.parent[x]
    def union(self, x, y):
        rx, ry = self.find(x), self.find(y)
        if rx == ry: return False
        if self.rank[rx] < self.rank[ry]: rx, ry = ry, rx
        self.parent[ry] = rx
        if self.rank[rx] == self.rank[ry]: self.rank[rx] += 1
        return True`,
    javaImplementation: `public class DSU {
    int[] parent, rank;
    public DSU(int n) {
        parent = new int[n];
        rank = new int[n];
        for (int i = 0; i < n; i++) parent[i] = i;
    }
    public int find(int i) {
        if (parent[i] == i) return i;
        return parent[i] = find(parent[i]);
    }
    public boolean union(int i, int j) {
        int rootI = find(i), rootJ = find(j);
        if (rootI == rootJ) return false;
        if (rank[rootI] < rank[rootJ]) parent[rootI] = rootJ;
        else if (rank[rootI] > rank[rootJ]) parent[rootJ] = rootI;
        else { parent[rootJ] = rootI; rank[rootI]++; }
        return true;
    }
}`,
    interviewQuestions: [
      'How does Kruskals algorithm use Union-Find to find Minimum Spanning Tree in O(E log E)?',
      'What is the inverse Ackermann function and why is DSU complexity considered effectively O(1)?',
      'How do you find redundant connections in an undirected graph using DSU?',
    ],
  },
  {
    name: 'Dynamic Programming',
    slug: 'dynamic-programming',
    description: 'Breaking complex problems into overlapping subproblems with optimal substructure; memoization vs tabulation.',
    level: 4,
    levelName: 'Advanced Data Structures and Algorithms',
    order: 30,
    icon: 'Puzzle',
    conceptExplanation: `Dynamic Programming (DP) solves problems by caching solutions to overlapping subproblems.
Requirements:
1. **Optimal Substructure**: An optimal solution can be constructed from optimal solutions of subproblems.
2. **Overlapping Subproblems**: The same subproblems are solved repeatedly.
Approaches:
- **Top-Down (Memoization)**: Write natural recursion and cache results in an array or map.
- **Bottom-Up (Tabulation)**: Fill a table iteratively starting from base cases up to the target answer.`,
    whenToUse: `• Counting ways, maximum/minimum optimization under constraints, decision trees with overlapping states.`,
    howToIdentify: `• "Find minimum cost to...", "Count total distinct ways to...", "Can you reach target?".`,
    importantObservations: `• Formulate state definitions clearly first (e.g., \`dp[i] = min coins to make amount i\`).`,
    commonMistakes: `• Incorrect base cases or incorrect order of tabulation loops.`,
    timeComplexity: 'O(Number of States * Transitions per State)',
    spaceComplexity: 'O(Number of States), often reducible to O(1) or O(W)',
    pseudocode: `dp = array of size N
dp[0] = base_case
for i from 1 to N:
    dp[i] = compute_from(dp[i-1], dp[i-2], ...)
return dp[N]`,
    pythonImplementation: `def climb_stairs(n):
    if n <= 2: return n
    prev, curr = 1, 2
    for _ in range(3, n + 1):
        prev, curr = curr, prev + curr
    return curr`,
    javaImplementation: `public class DPFundamentals {
    public static int coinChange(int[] coins, int amount) {
        int[] dp = new int[amount + 1];
        java.util.Arrays.fill(dp, amount + 1);
        dp[0] = 0;
        for (int i = 1; i <= amount; i++) {
            for (int coin : coins) {
                if (coin <= i) dp[i] = Math.min(dp[i], dp[i - coin] + 1);
            }
        }
        return dp[amount] > amount ? -1 : dp[amount];
    }
}`,
    interviewQuestions: [
      'Compare Top-Down memoization vs Bottom-Up tabulation: trade-offs in memory and call stack overhead.',
      'How do you reduce DP space from O(N) to O(1) in Fibonacci-like recurrences?',
      'Explain how Coin Change differs when counting minimum coins vs counting total combinations.',
    ],
  },
  {
    name: '1D Dynamic Programming',
    slug: '1d-dp',
    description: 'Linear state transitions: Climbing Stairs, House Robber, Coin Change, Longest Increasing Subsequence.',
    level: 4,
    levelName: 'Advanced Data Structures and Algorithms',
    order: 31,
    icon: 'MoveRight',
    conceptExplanation: `In 1D Dynamic Programming, the state depends on a single parameter \`i\`.
Transitions:
- House Robber: \`dp[i] = max(dp[i-1], dp[i-2] + nums[i])\`.
- Coin Change: \`dp[amount] = min(dp[amount - coin] + 1) for coin in coins\`.
- Longest Increasing Subsequence: \`dp[i] = 1 + max(dp[j] for j < i where nums[j] < nums[i])\` (or O(N log N) with binary search patient sorting).`,
    whenToUse: `• When the state at step \`i\` depends only on a fixed number of preceding steps or amounts.`,
    howToIdentify: `• Problems dealing with sequential arrays or target numeric values.`,
    importantObservations: `• When \`dp[i]\` only depends on \`dp[i-1]\` and \`dp[i-2]\`, you only need two scalar variables instead of an entire array, achieving O(1) space!`,
    commonMistakes: `• Initializing DP arrays with 0 when finding minimum values (must initialize with infinity).`,
    timeComplexity: 'O(N) to O(N^2)',
    spaceComplexity: 'O(N) or O(1) optimized',
    pseudocode: `for i from 1 to N:
    dp[i] = transition(dp[i-1], dp[i-2])`,
    pythonImplementation: `def rob(nums):
    rob1, rob2 = 0, 0
    for n in nums:
        temp = max(n + rob1, rob2)
        rob1 = rob2
        rob2 = temp
    return rob2`,
    javaImplementation: `public class OneDimDP {
    public static int lengthOfLIS(int[] nums) {
        int[] dp = new int[nums.length];
        java.util.Arrays.fill(dp, 1);
        int max = 1;
        for (int i = 1; i < nums.length; i++) {
            for (int j = 0; j < i; j++) {
                if (nums[j] < nums[i]) dp[i] = Math.max(dp[i], dp[j] + 1);
            }
            max = Math.max(max, dp[i]);
        }
        return max;
    }
}`,
    interviewQuestions: [
      'How does Longest Increasing Subsequence achieve O(N log N) time using binary search (Patience Sorting)?',
      'Explain how House Robber II handles circular neighborhoods.',
      'How do you solve Word Break using 1D DP?',
    ],
  },
  {
    name: '2D Dynamic Programming',
    slug: '2d-dp',
    description: 'Grid paths, string editing distances, longest common subsequence, and knapsack problem variations.',
    level: 4,
    levelName: 'Advanced Data Structures and Algorithms',
    order: 32,
    icon: 'Grid3x3',
    conceptExplanation: `In 2D Dynamic Programming, the state requires two parameters \`dp[i][j]\`.
Common scenarios:
1. **Grid Paths**: \`dp[r][c] = dp[r-1][c] + dp[r][c-1]\` (Unique Paths).
2. **Two Strings**: \`dp[i][j]\` compares prefixes \`s1[0..i]\` and \`s2[0..j]\` (LCS, Edit Distance).
3. **0/1 Knapsack**: \`dp[i][w]\` denotes max value using first \`i\` items with weight limit \`w\`.`,
    whenToUse: `• Matrix traversal, comparing two strings, subset sum / knapsack problems.`,
    howToIdentify: `• Inputs consist of two strings or a 2D matrix or capacity weights.`,
    importantObservations: `• In two-string DP, if \`s1[i-1] == s2[j-1]\`, the characters match without penalty: \`dp[i][j] = dp[i-1][j-1]\`.`,
    commonMistakes: `• Off-by-one errors when initializing row 0 and column 0 for empty string prefixes.`,
    timeComplexity: 'O(M * N)',
    spaceComplexity: 'O(M * N), reducible to O(N) by rolling rows',
    pseudocode: `for i from 1 to M:
    for j from 1 to N:
        if s1[i-1] == s2[j-1]: dp[i][j] = 1 + dp[i-1][j-1]
        else: dp[i][j] = max(dp[i-1][j], dp[i][j-1])`,
    pythonImplementation: `def longest_common_subsequence(text1, text2):
    m, n = len(text1), len(text2)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if text1[i - 1] == text2[j - 1]:
                dp[i][j] = 1 + dp[i - 1][j - 1]
            else:
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])
    return dp[m][n]`,
    javaImplementation: `public class TwoDimDP {
    public static int minDistance(String word1, String word2) {
        int m = word1.length(), n = word2.length();
        int[][] dp = new int[m + 1][n + 1];
        for (int i = 0; i <= m; i++) dp[i][0] = i;
        for (int j = 0; j <= n; j++) dp[0][j] = j;
        for (int i = 1; i <= m; i++) {
            for (int j = 1; j <= n; j++) {
                if (word1.charAt(i - 1) == word2.charAt(j - 1)) {
                    dp[i][j] = dp[i - 1][j - 1];
                } else {
                    dp[i][j] = 1 + Math.min(dp[i - 1][j - 1], Math.min(dp[i - 1][j], dp[i][j - 1]));
                }
            }
        }
        return dp[m][n];
    }
}`,
    interviewQuestions: [
      'How do you reduce the space complexity of Edit Distance from O(M * N) to O(N)?',
      'Explain the recurrence relation for the 0/1 Knapsack problem.',
      'How does Partition Equal Subset Sum map directly to 0/1 Knapsack?',
    ],
  },
  {
    name: 'Trie',
    slug: 'trie',
    description: 'Prefix tree for fast string retrieval, autocomplete systems, dictionary lookups, and XOR maximization.',
    level: 4,
    levelName: 'Advanced Data Structures and Algorithms',
    order: 33,
    icon: 'Network',
    conceptExplanation: `A Trie (Prefix Tree) is a tree where each node represents a character. All descendants of a node share a common string prefix.
Operations:
- \`insert(word)\`: O(L) where L is word length.
- \`search(word)\`: O(L) verification of complete word.
- \`startsWith(prefix)\`: O(L) instant check if any word starts with prefix.
Binary Tries can also maximize bitwise XOR of numbers in O(32) = O(1) time.`,
    whenToUse: `• Autocomplete, spell checking, IP routing (longest prefix match), finding words in a Boggle board.`,
    howToIdentify: `• Prefix searches, dictionary validations, word grids.`,
    importantObservations: `• Independent of the total number of words N in the dictionary; searches depend ONLY on word length L!`,
    commonMistakes: `• Forgetting the \`isEndOfWord\` boolean flag, causing prefix matches to falsely count as complete words.`,
    timeComplexity: 'O(L) per operation where L is string length',
    spaceComplexity: 'O(Total characters * Alphabet size)',
    pseudocode: `class TrieNode:
    children = [null] * 26
    is_end = false`,
    pythonImplementation: `class Trie:
    def __init__(self):
        self.children = {}
        self.is_end = False
    def insert(self, word: str) -> None:
        curr = self
        for c in word:
            if c not in curr.children:
                curr.children[c] = Trie()
            curr = curr.children[c]
        curr.is_end = True
    def search(self, word: str) -> bool:
        curr = self
        for c in word:
            if c not in curr.children: return False
            curr = curr.children[c]
        return curr.is_end
    def starts_with(self, prefix: str) -> bool:
        curr = self
        for c in prefix:
            if c not in curr.children: return False
            curr = curr.children[c]
        return True`,
    javaImplementation: `public class Trie {
    private Trie[] children = new Trie[26];
    private boolean isEnd = false;
    public void insert(String word) {
        Trie curr = this;
        for (char c : word.toCharArray()) {
            if (curr.children[c - 'a'] == null) curr.children[c - 'a'] = new Trie();
            curr = curr.children[c - 'a'];
        }
        curr.isEnd = true;
    }
    public boolean search(String word) {
        Trie node = find(word);
        return node != null && node.isEnd;
    }
    public boolean startsWith(String prefix) {
        return find(prefix) != null;
    }
    private Trie find(String s) {
        Trie curr = this;
        for (char c : s.toCharArray()) {
            if (curr.children[c - 'a'] == null) return null;
            curr = curr.children[c - 'a'];
        }
        return curr;
    }
}`,
    interviewQuestions: [
      'How does a Trie solve Word Search II (Boggle grid) in optimal time?',
      'How does a Binary Trie find Maximum XOR of Two Numbers in an array in O(32 * N) = O(N)?',
    ],
  },
  {
    name: 'Segment Trees',
    slug: 'segment-trees',
    description: 'Tree data structure allowing range queries (sum, min, max) and point/range updates in O(log N) time.',
    level: 4,
    levelName: 'Advanced Data Structures and Algorithms',
    order: 34,
    icon: 'Columns',
    conceptExplanation: `A Segment Tree is a binary tree used for storing intervals or segments. It allows querying which of the stored segments contain a given point in O(log N) time.
Operations:
- Point update: Update value at index i in O(log N).
- Range query: Query sum/min/max in range \`[L, R]\` in O(log N).
- Lazy propagation: Update entire ranges \`[L, R]\` in O(log N).
Can be stored compactly in an array of size \`4 * N\`.`,
    whenToUse: `• Arrays with frequent updates and range queries simultaneously (where prefix sums fail due to O(N) update cost).`,
    howToIdentify: `• "Range sum query with mutable elements", "Count of smaller numbers after self".`,
    importantObservations: `• While Prefix Sum provides O(1) query, updates are O(N). Segment Trees balance both to O(log N).`,
    commonMistakes: `• Array sizing: Segment tree array must be sized \`4 * N\` to avoid index out of bounds.`,
    timeComplexity: 'Build: O(N), Query: O(log N), Update: O(log N)',
    spaceComplexity: 'O(N) memory',
    pseudocode: `build(node, l, r)
query(node, l, r, ql, qr)
update(node, l, r, idx, val)`,
    pythonImplementation: `class SegmentTree:
    def __init__(self, nums):
        self.n = len(nums)
        self.tree = [0] * (4 * self.n)
        if self.n > 0: self._build(nums, 1, 0, self.n - 1)
    def _build(self, nums, node, l, r):
        if l == r:
            self.tree[node] = nums[l]
            return
        mid = (l + r) // 2
        self._build(nums, 2 * node, l, mid)
        self._build(nums, 2 * node + 1, mid + 1, r)
        self.tree[node] = self.tree[2 * node] + self.tree[2 * node + 1]
    def query(self, node, l, r, ql, qr):
        if ql <= l and r <= qr: return self.tree[node]
        if r < ql or l > qr: return 0
        mid = (l + r) // 2
        return self.query(2 * node, l, mid, ql, qr) + self.query(2 * node + 1, mid + 1, r, ql, qr)`,
    javaImplementation: `public class NumArray {
    int[] tree, nums; int n;
    public NumArray(int[] nums) {
        this.nums = nums; n = nums.length;
        tree = new int[4 * n];
        if (n > 0) build(1, 0, n - 1);
    }
    private void build(int node, int l, int r) {
        if (l == r) { tree[node] = nums[l]; return; }
        int mid = (l + r) / 2;
        build(2 * node, l, mid);
        build(2 * node + 1, mid + 1, r);
        tree[node] = tree[2 * node] + tree[2 * node + 1];
    }
    public int sumRange(int left, int right) {
        return query(1, 0, n - 1, left, right);
    }
    private int query(int node, int l, int r, int ql, int qr) {
        if (ql <= l && r <= qr) return tree[node];
        if (r < ql || l > qr) return 0;
        int mid = (l + r) / 2;
        return query(2 * node, l, mid, ql, qr) + query(2 * node + 1, mid + 1, r, ql, qr);
    }
}`,
    interviewQuestions: [
      'Compare Segment Tree vs Fenwick Tree (Binary Indexed Tree) in implementation simplicity and capabilities.',
      'Explain how Lazy Propagation optimizes range updates to O(log N).',
    ],
  },
  {
    name: 'Advanced Graph Algorithms',
    slug: 'advanced-graphs',
    description: 'Dijkstras shortest path, Bellman-Ford, Floyd-Warshall, and Prim / Kruskal Minimum Spanning Trees.',
    level: 4,
    levelName: 'Advanced Data Structures and Algorithms',
    order: 35,
    icon: 'Workflow',
    conceptExplanation: `Advanced Graph Algorithms handle weighted edges, negative cycles, and global distance matrices:
1. **Dijkstras Algorithm**: Shortest path in non-negative weighted graphs using Min-Heap: \`O((V + E) log V)\`.
2. **Bellman-Ford**: Shortest path with negative weights; detects negative weight cycles in \`O(V * E)\`.
3. **Floyd-Warshall**: All-pairs shortest path in \`O(V^3)\` using dynamic programming.
4. **Kruskal / Prim**: Finding Minimum Spanning Tree (MST) connecting all vertices with minimum total weight.`,
    whenToUse: `• Network routing, GPS navigation, flight cost optimization, minimum network cabling.`,
    howToIdentify: `• Weighted graph shortest path, cheapest flight with K stops, minimum wiring cost.`,
    importantObservations: `• Dijkstra fails with negative weights because it greedily locks in finalized distances. Use Bellman-Ford instead.`,
    commonMistakes: `• Forgetting that priority queues in Dijkstra might contain outdated distances; check \`if d > dist[u]: continue\`.`,
    timeComplexity: 'Dijkstra: O((V + E) log V), Floyd-Warshall: O(V^3)',
    spaceComplexity: 'O(V + E) storage',
    pseudocode: `pq = [(0, start)]
dist = {start: 0}
while pq:
    d, u = pq.pop()
    if d > dist[u]: continue
    for v, w in adj[u]:
        if dist[u] + w < dist[v]:
            dist[v] = dist[u] + w
            pq.push((dist[v], v))`,
    pythonImplementation: `import heapq
def network_delay_time(times, n, k):
    adj = {i: [] for i in range(1, n + 1)}
    for u, v, w in times:
        adj[u].append((v, w))
    pq = [(0, k)]
    dist = {}
    while pq:
        d, u = heapq.heappop(pq)
        if u in dist: continue
        dist[u] = d
        for v, w in adj[u]:
            if v not in dist:
                heapq.heappush(pq, (d + w, v))
    return max(dist.values()) if len(dist) == n else -1`,
    javaImplementation: `import java.util.*;
public class DijkstraDemo {
    public static int networkDelayTime(int[][] times, int n, int k) {
        Map<Integer, List<int[]>> graph = new HashMap<>();
        for (int i = 1; i <= n; i++) graph.put(i, new ArrayList<>());
        for (int[] t : times) graph.get(t[0]).add(new int[]{t[1], t[2]});
        PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> a[1] - b[1]);
        pq.offer(new int[]{k, 0});
        Map<Integer, Integer> dist = new HashMap<>();
        while (!pq.isEmpty()) {
            int[] curr = pq.poll();
            int u = curr[0], d = curr[1];
            if (dist.containsKey(u)) continue;
            dist.put(u, d);
            for (int[] next : graph.get(u)) {
                if (!dist.containsKey(next[0])) pq.offer(new int[]{next[0], d + next[1]});
            }
        }
        if (dist.size() != n) return -1;
        int max = 0;
        for (int val : dist.values()) max = Math.max(max, val);
        return max;
    }
}`,
    interviewQuestions: [
      'Why does Dijkstra fail with negative edge weights and how does Bellman-Ford fix it?',
      'How does Floyd-Warshalls DP equation compute all-pairs shortest paths?',
      'Compare Prims vs Kruskals algorithm for Minimum Spanning Trees.',
    ],
  },
];
