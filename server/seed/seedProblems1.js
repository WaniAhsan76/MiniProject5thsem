export const problemsPart1 = [
  // 1-8: Arrays
  {
    problemNumber: 1,
    title: 'Two Sum',
    slug: 'two-sum',
    description: `Given an array of integers \`nums\` and an integer \`target\`, return *indices of the two numbers such that they add up to \`target\`*.

You may assume that each input would have ***exactly one solution***, and you may not use the *same* element twice.

You can return the answer in any order.`,
    difficulty: 'Easy',
    pattern: 'arrays',
    topicTags: ['Array', 'Hash Table'],
    companyTags: ['Google', 'Amazon', 'Microsoft', 'Apple', 'Meta', 'Adobe', 'TCS', 'Infosys', 'Wipro', 'Accenture', 'Zoho'],
    inputFormat: 'nums = [2,7,11,15], target = 9',
    outputFormat: '[0,1]',
    constraints: `• 2 <= nums.length <= 10^4
• -10^9 <= nums[i] <= 10^9
• -10^9 <= target <= 10^9
• Only one valid answer exists.`,
    examples: [
      {
        input: 'nums = [2,7,11,15], target = 9',
        output: '[0,1]',
        explanation: 'Because nums[0] + nums[1] == 9, we return [0, 1].',
      },
      {
        input: 'nums = [3,2,4], target = 6',
        output: '[1,2]',
        explanation: 'nums[1] + nums[2] == 2 + 4 == 6, so return [1, 2].',
      },
    ],
    testCases: [
      { input: '[2,7,11,15]\n9', expectedOutput: '[0,1]', isHidden: false },
      { input: '[3,2,4]\n6', expectedOutput: '[1,2]', isHidden: false },
      { input: '[3,3]\n6', expectedOutput: '[0,1]', isHidden: true },
      { input: '[1,5,8,3]\n11', expectedOutput: '[2,3]', isHidden: true },
    ],
    starterCode: {
      python: `class Solution:
    def twoSum(self, nums: list[int], target: int) -> list[int]:
        # Write your code here
        pass`,
      javascript: `/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
function twoSum(nums, target) {
    // Write your code here
}`,
      java: `class Solution {
    public int[] twoSum(int[] nums, int target) {
        // Write your code here
        return new int[]{};
    }
}`,
      cpp: `class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        // Write your code here
        return {};
    }
};`,
    },
    solutionCode: {
      python: `class Solution:
    def twoSum(self, nums: list[int], target: int) -> list[int]:
        seen = {}
        for i, num in enumerate(nums):
            diff = target - num
            if diff in seen:
                return [seen[diff], i]
            seen[num] = i
        return []`,
      javascript: `function twoSum(nums, target) {
    const map = new Map();
    for (let i = 0; i < nums.length; i++) {
        const diff = target - nums[i];
        if (map.has(diff)) return [map.get(diff), i];
        map.set(nums[i], i);
    }
    return [];
}`,
      java: `import java.util.HashMap;
class Solution {
    public int[] twoSum(int[] nums, int target) {
        HashMap<Integer, Integer> map = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            int complement = target - nums[i];
            if (map.containsKey(complement)) {
                return new int[]{map.get(complement), i};
            }
            map.put(nums[i], i);
        }
        return new int[]{};
    }
}`,
      cpp: `#include <vector>
#include <unordered_map>
using namespace std;
class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        unordered_map<int, int> seen;
        for (int i = 0; i < nums.size(); i++) {
            int comp = target - nums[i];
            if (seen.count(comp)) return {seen[comp], i};
            seen[nums[i]] = i;
        }
        return {};
    }
};`,
    },
    hints: [
      'Can you think of a data structure that lets you look up whether a number was seen previously in O(1) time?',
      'As you iterate through the array at index `i`, check if `target - nums[i]` exists in your hash map.',
      'Maintain a map of `value -> index`. If `target - num` exists in map, return `[map.get(target - num), i]`. Otherwise, insert `num -> i`.',
    ],
    editorial: `### Optimal Approach: One-Pass Hash Table
A brute force approach compares every pair using nested loops in O(N^2) time.
By utilizing a Hash Table, we can store elements we have encountered so far. For each element \`nums[i]\`, the required value to reach \`target\` is \`complement = target - nums[i]\`.
Checking if the complement is present in a hash map takes O(1) average time, reducing the overall time complexity to O(N) with O(N) auxiliary space.`,
    expectedTimeComplexity: 'O(N)',
    expectedSpaceComplexity: 'O(N)',
  },
  {
    problemNumber: 2,
    title: 'Best Time to Buy and Sell Stock',
    slug: 'best-time-to-buy-and-sell-stock',
    description: `You are given an array \`prices\` where \`prices[i]\` is the price of a given stock on the \`i\`-th day.

You want to maximize your profit by choosing a **single day** to buy one stock and choosing a **different day in the future** to sell that stock.

Return *the maximum profit you can achieve from this transaction*. If you cannot achieve any profit, return \`0\`.`,
    difficulty: 'Easy',
    pattern: 'arrays',
    topicTags: ['Array', 'Dynamic Programming'],
    companyTags: ['Amazon', 'Microsoft', 'Google', 'Apple', 'Uber', 'Flipkart', 'TCS', 'Wipro', 'Accenture'],
    inputFormat: 'prices = [7,1,5,3,6,4]',
    outputFormat: '5',
    constraints: `• 1 <= prices.length <= 10^5
• 0 <= prices[i] <= 10^4`,
    examples: [
      {
        input: 'prices = [7,1,5,3,6,4]',
        output: '5',
        explanation: 'Buy on day 2 (price = 1) and sell on day 5 (price = 6), profit = 6 - 1 = 5.',
      },
      {
        input: 'prices = [7,6,4,3,1]',
        output: '0',
        explanation: 'In this case, no transactions are done and the max profit = 0.',
      },
    ],
    testCases: [
      { input: '[7,1,5,3,6,4]', expectedOutput: '5', isHidden: false },
      { input: '[7,6,4,3,1]', expectedOutput: '0', isHidden: false },
      { input: '[1,2]', expectedOutput: '1', isHidden: true },
      { input: '[2,4,1]', expectedOutput: '2', isHidden: true },
    ],
    starterCode: {
      python: `class Solution:
    def maxProfit(self, prices: list[int]) -> int:
        pass`,
      javascript: `function maxProfit(prices) {
    // Write your code here
}`,
      java: `class Solution {
    public int maxProfit(int[] prices) {
        return 0;
    }
}`,
      cpp: `class Solution {
public:
    int maxProfit(vector<int>& prices) {
        return 0;
    }
};`,
    },
    solutionCode: {
      python: `class Solution:
    def maxProfit(self, prices: list[int]) -> int:
        min_price = float('inf')
        max_profit = 0
        for price in prices:
            if price < min_price:
                min_price = price
            elif price - min_price > max_profit:
                max_profit = price - min_price
        return max_profit`,
      javascript: `function maxProfit(prices) {
    let minPrice = Infinity;
    let maxProfit = 0;
    for (const price of prices) {
        if (price < minPrice) minPrice = price;
        else if (price - minPrice > maxProfit) maxProfit = price - minPrice;
    }
    return maxProfit;
}`,
      java: `class Solution {
    public int maxProfit(int[] prices) {
        int minPrice = Integer.MAX_VALUE;
        int maxProfit = 0;
        for (int price : prices) {
            if (price < minPrice) minPrice = price;
            else if (price - minPrice > maxProfit) maxProfit = price - minPrice;
        }
        return maxProfit;
    }
}`,
      cpp: `class Solution {
public:
    int maxProfit(vector<int>& prices) {
        int minPrice = INT_MAX, maxProfit = 0;
        for (int p : prices) {
            if (p < minPrice) minPrice = p;
            else maxProfit = max(maxProfit, p - minPrice);
        }
        return maxProfit;
    }
};`,
    },
    hints: [
      'To sell on day i, what was the optimal day to buy in the past?',
      'Track the minimum price seen so far as you iterate through the array.',
      'At each day, the potential profit is `prices[i] - minPrice`. Update `maxProfit` accordingly.',
    ],
    editorial: `### Optimal One-Pass Solution
Track the minimum price observed up to the current day. If the current price is lower than the minimum price seen so far, update the minimum. Otherwise, calculate the profit obtained by selling today (\`price - minPrice\`) and maximize the recorded profit.
This runs in a single pass O(N) time with O(1) space.`,
    expectedTimeComplexity: 'O(N)',
    expectedSpaceComplexity: 'O(1)',
  },
  {
    problemNumber: 3,
    title: 'Contains Duplicate',
    slug: 'contains-duplicate',
    description: `Given an integer array \`nums\`, return \`true\` if any value appears **at least twice** in the array, and return \`false\` if every element is distinct.`,
    difficulty: 'Easy',
    pattern: 'arrays',
    topicTags: ['Array', 'Hash Table', 'Sorting'],
    companyTags: ['Amazon', 'Apple', 'Google', 'TCS', 'Infosys', 'Wipro'],
    inputFormat: 'nums = [1,2,3,1]',
    outputFormat: 'true',
    constraints: `• 1 <= nums.length <= 10^5
• -10^9 <= nums[i] <= 10^9`,
    examples: [
      { input: 'nums = [1,2,3,1]', output: 'true', explanation: '1 appears twice.' },
      { input: 'nums = [1,2,3,4]', output: 'false', explanation: 'All elements are distinct.' },
    ],
    testCases: [
      { input: '[1,2,3,1]', expectedOutput: 'true', isHidden: false },
      { input: '[1,2,3,4]', expectedOutput: 'false', isHidden: false },
      { input: '[1,1,1,3,3,4,3,2,4,2]', expectedOutput: 'true', isHidden: true },
    ],
    starterCode: {
      python: `class Solution:
    def containsDuplicate(self, nums: list[int]) -> bool:
        pass`,
      javascript: `function containsDuplicate(nums) {
    // Write code here
}`,
      java: `class Solution {
    public boolean containsDuplicate(int[] nums) {
        return false;
    }
}`,
      cpp: `class Solution {
public:
    bool containsDuplicate(vector<int>& nums) {
        return false;
    }
};`,
    },
    solutionCode: {
      python: `class Solution:
    def containsDuplicate(self, nums: list[int]) -> bool:
        return len(nums) != len(set(nums))`,
      javascript: `function containsDuplicate(nums) {
    return new Set(nums).size !== nums.length;
}`,
      java: `import java.util.HashSet;
class Solution {
    public boolean containsDuplicate(int[] nums) {
        HashSet<Integer> set = new HashSet<>();
        for (int n : nums) {
            if (!set.add(n)) return true;
        }
        return false;
    }
}`,
      cpp: `class Solution {
public:
    bool containsDuplicate(vector<int>& nums) {
        unordered_set<int> seen;
        for (int x : nums) {
            if (seen.count(x)) return true;
            seen.insert(x);
        }
        return false;
    }
};`,
    },
    hints: [
      'A HashSet allows checking if an item has been previously inserted in O(1) time.',
      'Alternatively, sorting the array takes O(N log N) time and brings identical elements adjacent to each other.',
    ],
    editorial: `Use a Hash Set to track seen elements. If an element already exists in the set, return true immediately. Time: O(N), Space: O(N).`,
    expectedTimeComplexity: 'O(N)',
    expectedSpaceComplexity: 'O(N)',
  },
  {
    problemNumber: 4,
    title: 'Maximum Subarray',
    slug: 'maximum-subarray',
    description: `Given an integer array \`nums\`, find the subarray with the largest sum, and return *its sum*.

A **subarray** is a contiguous non-empty sequence of elements within an array.`,
    difficulty: 'Medium',
    pattern: 'kadanes-algorithm',
    topicTags: ['Array', 'Divide and Conquer', 'Dynamic Programming'],
    companyTags: ['Amazon', 'Microsoft', 'Google', 'LinkedIn', 'Meta', 'Adobe', 'Flipkart', 'Infosys', 'Accenture'],
    inputFormat: 'nums = [-2,1,-3,4,-1,2,1,-5,4]',
    outputFormat: '6',
    constraints: `• 1 <= nums.length <= 10^5
• -10^4 <= nums[i] <= 10^4`,
    examples: [
      {
        input: 'nums = [-2,1,-3,4,-1,2,1,-5,4]',
        output: '6',
        explanation: 'The subarray [4,-1,2,1] has the largest sum 6.',
      },
      { input: 'nums = [1]', output: '1', explanation: 'The subarray [1] has the largest sum 1.' },
    ],
    testCases: [
      { input: '[-2,1,-3,4,-1,2,1,-5,4]', expectedOutput: '6', isHidden: false },
      { input: '[1]', expectedOutput: '1', isHidden: false },
      { input: '[5,4,-1,7,8]', expectedOutput: '23', isHidden: true },
      { input: '[-1]', expectedOutput: '-1', isHidden: true },
    ],
    starterCode: {
      python: `class Solution:
    def maxSubArray(self, nums: list[int]) -> int:
        pass`,
      javascript: `function maxSubArray(nums) {
    // Write code here
}`,
      java: `class Solution {
    public int maxSubArray(int[] nums) {
        return 0;
    }
}`,
      cpp: `class Solution {
public:
    int maxSubArray(vector<int>& nums) {
        return 0;
    }
};`,
    },
    solutionCode: {
      python: `class Solution:
    def maxSubArray(self, nums: list[int]) -> int:
        max_so_far = cur_max = nums[0]
        for x in nums[1:]:
            cur_max = max(x, cur_max + x)
            max_so_far = max(max_so_far, cur_max)
        return max_so_far`,
      javascript: `function maxSubArray(nums) {
    let maxSoFar = nums[0];
    let curMax = nums[0];
    for (let i = 1; i < nums.length; i++) {
        curMax = Math.max(nums[i], curMax + nums[i]);
        maxSoFar = Math.max(maxSoFar, curMax);
    }
    return maxSoFar;
}`,
      java: `class Solution {
    public int maxSubArray(int[] nums) {
        int maxSoFar = nums[0], curMax = nums[0];
        for (int i = 1; i < nums.length; i++) {
            curMax = Math.max(nums[i], curMax + nums[i]);
            maxSoFar = Math.max(maxSoFar, curMax);
        }
        return maxSoFar;
    }
}`,
      cpp: `class Solution {
public:
    int maxSubArray(vector<int>& nums) {
        int maxSoFar = nums[0], curMax = nums[0];
        for (int i = 1; i < nums.size(); i++) {
            curMax = max(nums[i], curMax + nums[i]);
            maxSoFar = max(maxSoFar, curMax);
        }
        return maxSoFar;
    }
};`,
    },
    hints: [
      'If the cumulative sum of the subarray before index i becomes negative, does it ever help to extend it?',
      'Apply Kadanes algorithm: `curMax = max(nums[i], curMax + nums[i])`.',
    ],
    editorial: `Kadanes Algorithm maintains a running maximum contiguous sum. If extending the previous subarray yields less than starting a new subarray at \`nums[i]\`, we reset \`curMax = nums[i]\`. Runs in O(N) time and O(1) space.`,
    expectedTimeComplexity: 'O(N)',
    expectedSpaceComplexity: 'O(1)',
  },
  {
    problemNumber: 5,
    title: 'Product of Array Except Self',
    slug: 'product-of-array-except-self',
    description: `Given an integer array \`nums\`, return *an array* \`answer\` *such that* \`answer[i]\` *is equal to the product of all the elements of* \`nums\` *except* \`nums[i]\`.

The product of any prefix or suffix of \`nums\` is **guaranteed** to fit in a **32-bit** integer.

You must write an algorithm that runs in \`O(N)\` time and without using the division operation.`,
    difficulty: 'Medium',
    pattern: 'prefix-sum',
    topicTags: ['Array', 'Prefix Sum'],
    companyTags: ['Amazon', 'Meta', 'Apple', 'Microsoft', 'Adobe'],
    inputFormat: 'nums = [1,2,3,4]',
    outputFormat: '[24,12,8,6]',
    constraints: `• 2 <= nums.length <= 10^5
• -30 <= nums[i] <= 30`,
    examples: [
      { input: 'nums = [1,2,3,4]', output: '[24,12,8,6]', explanation: '2*3*4=24, 1*3*4=12, 1*2*4=8, 1*2*3=6' },
      { input: 'nums = [-1,1,0,-3,3]', output: '[0,0,9,0,0]', explanation: 'Only index 2 is non-zero product.' },
    ],
    testCases: [
      { input: '[1,2,3,4]', expectedOutput: '[24,12,8,6]', isHidden: false },
      { input: '[-1,1,0,-3,3]', expectedOutput: '[0,0,9,0,0]', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def productExceptSelf(self, nums: list[int]) -> list[int]:
        pass`,
      javascript: `function productExceptSelf(nums) {
    // Write code here
}`,
      java: `class Solution {
    public int[] productExceptSelf(int[] nums) {
        return new int[]{};
    }
}`,
      cpp: `class Solution {
public:
    vector<int> productExceptSelf(vector<int>& nums) {
        return {};
    }
};`,
    },
    solutionCode: {
      python: `class Solution:
    def productExceptSelf(self, nums: list[int]) -> list[int]:
        n = len(nums)
        ans = [1] * n
        prefix = 1
        for i in range(n):
            ans[i] = prefix
            prefix *= nums[i]
        suffix = 1
        for i in range(n - 1, -1, -1):
            ans[i] *= suffix
            suffix *= nums[i]
        return ans`,
      javascript: `function productExceptSelf(nums) {
    const n = nums.length;
    const ans = new Array(n).fill(1);
    let prefix = 1;
    for (let i = 0; i < n; i++) {
        ans[i] = prefix;
        prefix *= nums[i];
    }
    let suffix = 1;
    for (let i = n - 1; i >= 0; i--) {
        ans[i] *= suffix;
        suffix *= nums[i];
    }
    return ans;
}`,
      java: `class Solution {
    public int[] productExceptSelf(int[] nums) {
        int n = nums.length;
        int[] ans = new int[n];
        ans[0] = 1;
        for (int i = 1; i < n; i++) ans[i] = ans[i - 1] * nums[i - 1];
        int suffix = 1;
        for (int i = n - 1; i >= 0; i--) {
            ans[i] *= suffix;
            suffix *= nums[i];
        }
        return ans;
    }
}`,
      cpp: `class Solution {
public:
    vector<int> productExceptSelf(vector<int>& nums) {
        int n = nums.size();
        vector<int> ans(n, 1);
        for (int i = 1; i < n; i++) ans[i] = ans[i - 1] * nums[i - 1];
        int suffix = 1;
        for (int i = n - 1; i >= 0; i--) {
            ans[i] *= suffix;
            suffix *= nums[i];
        }
        return ans;
    }
};`,
    },
    hints: [
      'Can you compute the product of all elements to the left of index i?',
      'Then compute the product of all elements to the right of index i and multiply them together.',
    ],
    editorial: `By calculating prefix products on a forward pass and suffix products on a backward pass, we compute all products in O(N) time with O(1) auxiliary space (excluding the output array).`,
    expectedTimeComplexity: 'O(N)',
    expectedSpaceComplexity: 'O(1)',
  },
  {
    problemNumber: 6,
    title: 'Move Zeroes',
    slug: 'move-zeroes',
    description: `Given an integer array \`nums\`, move all \`0\`'s to the end of it while maintaining the relative order of the non-zero elements.

**Note** that you must do this in-place without making a copy of the array.`,
    difficulty: 'Easy',
    pattern: 'two-pointers',
    topicTags: ['Array', 'Two Pointers'],
    companyTags: ['Meta', 'Amazon', 'Bloomberg', 'Google', 'TCS', 'Infosys', 'Accenture'],
    inputFormat: 'nums = [0,1,0,3,12]',
    outputFormat: '[1,3,12,0,0]',
    constraints: `• 1 <= nums.length <= 10^4
• -2^31 <= nums[i] <= 2^31 - 1`,
    examples: [
      { input: 'nums = [0,1,0,3,12]', output: '[1,3,12,0,0]', explanation: 'Non-zeroes preserve order.' },
      { input: 'nums = [0]', output: '[0]', explanation: 'Single zero remains 0.' },
    ],
    testCases: [
      { input: '[0,1,0,3,12]', expectedOutput: '[1,3,12,0,0]', isHidden: false },
      { input: '[0]', expectedOutput: '[0]', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def moveZeroes(self, nums: list[int]) -> None:
        pass`,
      javascript: `function moveZeroes(nums) {
    // Modify nums in-place
}`,
      java: `class Solution {
    public void moveZeroes(int[] nums) {
    }
}`,
      cpp: `class Solution {
public:
    void moveZeroes(vector<int>& nums) {
    }
};`,
    },
    solutionCode: {
      python: `class Solution:
    def moveZeroes(self, nums: list[int]) -> None:
        insert_pos = 0
        for num in nums:
            if num != 0:
                nums[insert_pos] = num
                insert_pos += 1
        while insert_pos < len(nums):
            nums[insert_pos] = 0
            insert_pos += 1`,
      javascript: `function moveZeroes(nums) {
    let insertPos = 0;
    for (let i = 0; i < nums.length; i++) {
        if (nums[i] !== 0) {
            nums[insertPos++] = nums[i];
        }
    }
    while (insertPos < nums.length) {
        nums[insertPos++] = 0;
    }
}`,
      java: `class Solution {
    public void moveZeroes(int[] nums) {
        int insertPos = 0;
        for (int num : nums) {
            if (num != 0) nums[insertPos++] = num;
        }
        while (insertPos < nums.length) nums[insertPos++] = 0;
    }
}`,
      cpp: `class Solution {
public:
    void moveZeroes(vector<int>& nums) {
        int insertPos = 0;
        for (int num : nums) {
            if (num != 0) nums[insertPos++] = num;
        }
        while (insertPos < nums.size()) nums[insertPos++] = 0;
    }
};`,
    },
    hints: ['Use two pointers: one pointer for the current position and another for the insertion position of non-zeroes.'],
    editorial: `Maintain an insertion index. Whenever a non-zero element is seen, place it at the insertion index and increment it. Fill remaining positions with zeroes.`,
    expectedTimeComplexity: 'O(N)',
    expectedSpaceComplexity: 'O(1)',
  },
  {
    problemNumber: 7,
    title: 'Rotate Array',
    slug: 'rotate-array',
    description: `Given an integer array \`nums\`, rotate the array to the right by \`k\` steps, where \`k\` is non-negative.`,
    difficulty: 'Medium',
    pattern: 'arrays',
    topicTags: ['Array', 'Math', 'Two Pointers'],
    companyTags: ['Amazon', 'Microsoft', 'Google', 'Adobe', 'TCS', 'Zoho'],
    inputFormat: 'nums = [1,2,3,4,5,6,7], k = 3',
    outputFormat: '[5,6,7,1,2,3,4]',
    constraints: `• 1 <= nums.length <= 10^5
• -2^31 <= nums[i] <= 2^31 - 1
• 0 <= k <= 10^5`,
    examples: [
      { input: 'nums = [1,2,3,4,5,6,7], k = 3', output: '[5,6,7,1,2,3,4]', explanation: 'Rotated 3 times right.' },
    ],
    testCases: [
      { input: '[1,2,3,4,5,6,7]\n3', expectedOutput: '[5,6,7,1,2,3,4]', isHidden: false },
      { input: '[-1,-100,3,99]\n2', expectedOutput: '[3,99,-1,-100]', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def rotate(self, nums: list[int], k: int) -> None:
        pass`,
      javascript: `function rotate(nums, k) {
    // Modify nums in-place
}`,
      java: `class Solution {
    public void rotate(int[] nums, int k) {
    }
}`,
      cpp: `class Solution {
public:
    void rotate(vector<int>& nums, int k) {
    }
};`,
    },
    solutionCode: {
      python: `class Solution:
    def rotate(self, nums: list[int], k: int) -> None:
        n = len(nums)
        k %= n
        nums.reverse()
        nums[:k] = reversed(nums[:k])
        nums[k:] = reversed(nums[k:])`,
      javascript: `function rotate(nums, k) {
    k %= nums.length;
    function reverse(start, end) {
        while (start < end) {
            [nums[start], nums[end]] = [nums[end], nums[start]];
            start++; end--;
        }
    }
    reverse(0, nums.length - 1);
    reverse(0, k - 1);
    reverse(k, nums.length - 1);
}`,
      java: `class Solution {
    public void rotate(int[] nums, int k) {
        k %= nums.length;
        reverse(nums, 0, nums.length - 1);
        reverse(nums, 0, k - 1);
        reverse(nums, k, nums.length - 1);
    }
    private void reverse(int[] nums, int s, int e) {
        while (s < e) {
            int t = nums[s]; nums[s++] = nums[e]; nums[e--] = t;
        }
    }
}`,
      cpp: `class Solution {
public:
    void rotate(vector<int>& nums, int k) {
        k %= nums.size();
        reverse(nums.begin(), nums.end());
        reverse(nums.begin(), nums.begin() + k);
        reverse(nums.begin() + k, nums.end());
    }
};`,
    },
    hints: ['Reversing the entire array, then reversing the first k elements, and finally reversing the remaining elements achieves right rotation in-place!'],
    editorial: `The 3-reverse method rotates an array in O(N) time with O(1) extra space.`,
    expectedTimeComplexity: 'O(N)',
    expectedSpaceComplexity: 'O(1)',
  },
  {
    problemNumber: 8,
    title: 'Merge Sorted Array',
    slug: 'merge-sorted-array',
    description: `You are given two integer arrays \`nums1\` and \`nums2\`, sorted in **non-decreasing order**, and two integers \`m\` and \`n\`, representing the number of elements in \`nums1\` and \`nums2\` respectively.

**Merge** \`nums1\` and \`nums2\` into a single array sorted in **non-decreasing order**.

The final sorted array should not be returned by the function, but instead be *stored inside the array* \`nums1\`. To accommodate this, \`nums1\` has a length of \`m + n\`.`,
    difficulty: 'Easy',
    pattern: 'arrays',
    topicTags: ['Array', 'Two Pointers', 'Sorting'],
    companyTags: ['Meta', 'Microsoft', 'Google', 'Amazon', 'TCS', 'Wipro'],
    inputFormat: 'nums1 = [1,2,3,0,0,0], m = 3, nums2 = [2,5,6], n = 3',
    outputFormat: '[1,2,2,3,5,6]',
    constraints: `• nums1.length == m + n
• 0 <= m, n <= 200`,
    examples: [
      { input: 'nums1 = [1,2,3,0,0,0], m = 3, nums2 = [2,5,6], n = 3', output: '[1,2,2,3,5,6]', explanation: 'Merged array in nums1.' },
    ],
    testCases: [
      { input: '[1,2,3,0,0,0]\n3\n[2,5,6]\n3', expectedOutput: '[1,2,2,3,5,6]', isHidden: false },
      { input: '[1]\n1\n[]\n0', expectedOutput: '[1]', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def merge(self, nums1: list[int], m: int, nums2: list[int], n: int) -> None:
        pass`,
      javascript: `function merge(nums1, m, nums2, n) {
    // Modify nums1 in-place
}`,
      java: `class Solution {
    public void merge(int[] nums1, int m, int[] nums2, int n) {
    }
}`,
      cpp: `class Solution {
public:
    void merge(vector<int>& nums1, int m, vector<int>& nums2, int n) {
    }
};`,
    },
    solutionCode: {
      python: `class Solution:
    def merge(self, nums1: list[int], m: int, nums2: list[int], n: int) -> None:
        p1, p2, p = m - 1, n - 1, m + n - 1
        while p1 >= 0 and p2 >= 0:
            if nums1[p1] > nums2[p2]:
                nums1[p] = nums1[p1]
                p1 -= 1
            else:
                nums1[p] = nums2[p2]
                p2 -= 1
            p -= 1
        while p2 >= 0:
            nums1[p] = nums2[p2]
            p2 -= 1
            p -= 1`,
      javascript: `function merge(nums1, m, nums2, n) {
    let p1 = m - 1, p2 = n - 1, p = m + n - 1;
    while (p1 >= 0 && p2 >= 0) {
        if (nums1[p1] > nums2[p2]) nums1[p--] = nums1[p1--];
        else nums1[p--] = nums2[p2--];
    }
    while (p2 >= 0) nums1[p--] = nums2[p2--];
}`,
      java: `class Solution {
    public void merge(int[] nums1, int m, int[] nums2, int n) {
        int p1 = m - 1, p2 = n - 1, p = m + n - 1;
        while (p1 >= 0 && p2 >= 0) {
            if (nums1[p1] > nums2[p2]) nums1[p--] = nums1[p1--];
            else nums1[p--] = nums2[p2--];
        }
        while (p2 >= 0) nums1[p--] = nums2[p2--];
    }
}`,
      cpp: `class Solution {
public:
    void merge(vector<int>& nums1, int m, vector<int>& nums2, int n) {
        int p1 = m - 1, p2 = n - 1, p = m + n - 1;
        while (p1 >= 0 && p2 >= 0) {
            if (nums1[p1] > nums2[p2]) nums1[p--] = nums1[p1--];
            else nums1[p--] = nums2[p2--];
        }
        while (p2 >= 0) nums1[p--] = nums2[p2--];
    }
};`,
    },
    hints: ['Fill from the back! Since the end of nums1 has empty buffer space, place the largest items from the end towards the front.'],
    editorial: `Merging backwards prevents overwriting elements in nums1 without needing extra memory.`,
    expectedTimeComplexity: 'O(M + N)',
    expectedSpaceComplexity: 'O(1)',
  },

  // 9-14: Strings
  {
    problemNumber: 9,
    title: 'Valid Palindrome',
    slug: 'valid-palindrome',
    description: `A phrase is a **palindrome** if, after converting all uppercase letters into lowercase letters and removing all non-alphanumeric characters, it reads the same forward and backward. Alphanumeric characters include letters and numbers.

Given a string \`s\`, return \`true\` *if it is a palindrome, or* \`false\` *otherwise*.`,
    difficulty: 'Easy',
    pattern: 'strings',
    topicTags: ['Two Pointers', 'String'],
    companyTags: ['Meta', 'Amazon', 'Microsoft', 'TCS', 'Infosys', 'Wipro', 'Accenture', 'Zoho'],
    inputFormat: 's = "A man, a plan, a canal: Panama"',
    outputFormat: 'true',
    constraints: `• 1 <= s.length <= 2 * 10^5
• s consists only of printable ASCII characters.`,
    examples: [
      { input: 's = "A man, a plan, a canal: Panama"', output: 'true', explanation: '"amanaplanacanalpanama" is a palindrome.' },
      { input: 's = "race a car"', output: 'false', explanation: '"raceacar" is not a palindrome.' },
    ],
    testCases: [
      { input: '"A man, a plan, a canal: Panama"', expectedOutput: 'true', isHidden: false },
      { input: '"race a car"', expectedOutput: 'false', isHidden: false },
      { input: '" "', expectedOutput: 'true', isHidden: true },
    ],
    starterCode: {
      python: `class Solution:
    def isPalindrome(self, s: str) -> bool:
        pass`,
      javascript: `function isPalindrome(s) {
    // Write code here
}`,
      java: `class Solution {
    public boolean isPalindrome(String s) {
        return false;
    }
}`,
      cpp: `class Solution {
public:
    bool isPalindrome(string s) {
        return false;
    }
};`,
    },
    solutionCode: {
      python: `class Solution:
    def isPalindrome(self, s: str) -> bool:
        l, r = 0, len(s) - 1
        while l < r:
            while l < r and not s[l].isalnum(): l += 1
            while l < r and not s[r].isalnum(): r -= 1
            if s[l].lower() != s[r].lower(): return False
            l += 1; r -= 1
        return True`,
      javascript: `function isPalindrome(s) {
    let l = 0, r = s.length - 1;
    while (l < r) {
        while (l < r && !/[a-zA-Z0-9]/.test(s[l])) l++;
        while (l < r && !/[a-zA-Z0-9]/.test(s[r])) r--;
        if (s[l].toLowerCase() !== s[r].toLowerCase()) return false;
        l++; r--;
    }
    return true;
}`,
      java: `class Solution {
    public boolean isPalindrome(String s) {
        int l = 0, r = s.length() - 1;
        while (l < r) {
            while (l < r && !Character.isLetterOrDigit(s.charAt(l))) l++;
            while (l < r && !Character.isLetterOrDigit(s.charAt(r))) r--;
            if (Character.toLowerCase(s.charAt(l)) != Character.toLowerCase(s.charAt(r))) return false;
            l++; r--;
        }
        return true;
    }
}`,
      cpp: `class Solution {
public:
    bool isPalindrome(string s) {
        int l = 0, r = s.size() - 1;
        while (l < r) {
            while (l < r && !isalnum(s[l])) l++;
            while (l < r && !isalnum(s[r])) r--;
            if (tolower(s[l]) != tolower(s[r])) return false;
            l++; r--;
        }
        return true;
    }
};`,
    },
    hints: ['Two pointers from the left and right ends. Skip non-alphanumeric characters.'],
    editorial: `Use converging two pointers. Skip non-alphanumeric characters, compare lowercase characters, and advance towards the center.`,
    expectedTimeComplexity: 'O(N)',
    expectedSpaceComplexity: 'O(1)',
  },
  {
    problemNumber: 10,
    title: 'Valid Anagram',
    slug: 'valid-anagram',
    description: `Given two strings \`s\` and \`t\`, return \`true\` *if* \`t\` *is an anagram of* \`s\`, *and* \`false\` *otherwise*.

An **Anagram** is a word or phrase formed by rearranging the letters of a different word or phrase, typically using all the original letters exactly once.`,
    difficulty: 'Easy',
    pattern: 'strings',
    topicTags: ['Hash Table', 'String', 'Sorting'],
    companyTags: ['Amazon', 'Bloomberg', 'Uber', 'TCS', 'Infosys', 'Wipro', 'Accenture', 'Zoho'],
    inputFormat: 's = "anagram", t = "nagaram"',
    outputFormat: 'true',
    constraints: `• 1 <= s.length, t.length <= 5 * 10^4
• s and t consist of lowercase English letters.`,
    examples: [
      { input: 's = "anagram", t = "nagaram"', output: 'true', explanation: 'Both contain same letters.' },
      { input: 's = "rat", t = "car"', output: 'false', explanation: 'Characters differ.' },
    ],
    testCases: [
      { input: '"anagram"\n"nagaram"', expectedOutput: 'true', isHidden: false },
      { input: '"rat"\n"car"', expectedOutput: 'false', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def isAnagram(self, s: str, t: str) -> bool:
        pass`,
      javascript: `function isAnagram(s, t) {
    // Write code here
}`,
      java: `class Solution {
    public boolean isAnagram(String s, String t) {
        return false;
    }
}`,
      cpp: `class Solution {
public:
    bool isAnagram(string s, string t) {
        return false;
    }
};`,
    },
    solutionCode: {
      python: `class Solution:
    def isAnagram(self, s: str, t: str) -> bool:
        if len(s) != len(t): return False
        counts = {}
        for c in s: counts[c] = counts.get(c, 0) + 1
        for c in t:
            if c not in counts or counts[c] == 0: return False
            counts[c] -= 1
        return True`,
      javascript: `function isAnagram(s, t) {
    if (s.length !== t.length) return false;
    const counts = new Array(26).fill(0);
    for (let i = 0; i < s.length; i++) {
        counts[s.charCodeAt(i) - 97]++;
        counts[t.charCodeAt(i) - 97]--;
    }
    return counts.every(c => c === 0);
}`,
      java: `class Solution {
    public boolean isAnagram(String s, String t) {
        if (s.length() != t.length()) return false;
        int[] counts = new int[26];
        for (char c : s.toCharArray()) counts[c - 'a']++;
        for (char c : t.toCharArray()) {
            if (--counts[c - 'a'] < 0) return false;
        }
        return true;
    }
}`,
      cpp: `class Solution {
public:
    bool isAnagram(string s, string t) {
        if (s.size() != t.size()) return false;
        vector<int> counts(26, 0);
        for (char c : s) counts[c - 'a']++;
        for (char c : t) {
            if (--counts[c - 'a'] < 0) return false;
        }
        return true;
    }
};`,
    },
    hints: ['Count frequency of each character using a fixed-size array of 26 integers.'],
    editorial: `Use a frequency array of size 26. Increment for characters in s, decrement for t. If all counts are zero, they are anagrams. Time: O(N), Space: O(1).`,
    expectedTimeComplexity: 'O(N)',
    expectedSpaceComplexity: 'O(1)',
  },
  {
    problemNumber: 11,
    title: 'Longest Common Prefix',
    slug: 'longest-common-prefix',
    description: `Write a function to find the longest common prefix string amongst an array of strings.

If there is no common prefix, return an empty string \`""\`.`,
    difficulty: 'Easy',
    pattern: 'strings',
    topicTags: ['String', 'Trie'],
    companyTags: ['Amazon', 'Google', 'Apple', 'TCS', 'Wipro', 'Zoho'],
    inputFormat: 'strs = ["flower","flow","flight"]',
    outputFormat: '"fl"',
    constraints: `• 1 <= strs.length <= 200
• 0 <= strs[i].length <= 200`,
    examples: [
      { input: 'strs = ["flower","flow","flight"]', output: '"fl"', explanation: 'Common prefix is "fl".' },
      { input: 'strs = ["dog","racecar","car"]', output: '""', explanation: 'No common prefix.' },
    ],
    testCases: [
      { input: '["flower","flow","flight"]', expectedOutput: '"fl"', isHidden: false },
      { input: '["dog","racecar","car"]', expectedOutput: '""', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def longestCommonPrefix(self, strs: list[str]) -> str:
        pass`,
      javascript: `function longestCommonPrefix(strs) {
    // Write code here
}`,
      java: `class Solution {
    public String longestCommonPrefix(String[] strs) {
        return "";
    }
}`,
      cpp: `class Solution {
public:
    string longestCommonPrefix(vector<string>& strs) {
        return "";
    }
};`,
    },
    solutionCode: {
      python: `class Solution:
    def longestCommonPrefix(self, strs: list[str]) -> str:
        if not strs: return ""
        prefix = strs[0]
        for s in strs[1:]:
            while not s.startswith(prefix):
                prefix = prefix[:-1]
                if not prefix: return ""
        return prefix`,
      javascript: `function longestCommonPrefix(strs) {
    if (!strs.length) return "";
    let prefix = strs[0];
    for (let i = 1; i < strs.length; i++) {
        while (strs[i].indexOf(prefix) !== 0) {
            prefix = prefix.substring(0, prefix.length - 1);
            if (!prefix) return "";
        }
    }
    return prefix;
}`,
      java: `class Solution {
    public String longestCommonPrefix(String[] strs) {
        if (strs == null || strs.length == 0) return "";
        String prefix = strs[0];
        for (int i = 1; i < strs.length; i++) {
            while (strs[i].indexOf(prefix) != 0) {
                prefix = prefix.substring(0, prefix.length - 1);
                if (prefix.isEmpty()) return "";
            }
        }
        return prefix;
    }
}`,
      cpp: `class Solution {
public:
    string longestCommonPrefix(vector<string>& strs) {
        if (strs.empty()) return "";
        string prefix = strs[0];
        for (int i = 1; i < strs.size(); i++) {
            while (strs[i].find(prefix) != 0) {
                prefix = prefix.substr(0, prefix.size() - 1);
                if (prefix.empty()) return "";
            }
        }
        return prefix;
    }
};`,
    },
    hints: ['Horizontal scanning: start with the first word as prefix and shrink it until it matches each subsequent word.'],
    editorial: `Start with the first word as the candidate prefix. Shrink character by character while checking if each string starts with it. Time: O(S) where S is the sum of characters.`,
    expectedTimeComplexity: 'O(S)',
    expectedSpaceComplexity: 'O(1)',
  },
  {
    problemNumber: 12,
    title: 'Reverse String',
    slug: 'reverse-string',
    description: `Write a function that reverses a string. The input string is given as an array of characters \`s\`.

You must do this by modifying the input array in-place with \`O(1)\` extra memory.`,
    difficulty: 'Easy',
    pattern: 'two-pointers',
    topicTags: ['Two Pointers', 'String'],
    companyTags: ['Amazon', 'Google', 'TCS', 'Infosys', 'Wipro'],
    inputFormat: 's = ["h","e","l","l","o"]',
    outputFormat: '["o","l","l","e","h"]',
    constraints: `• 1 <= s.length <= 10^5
• s[i] is a printable ascii character.`,
    examples: [
      { input: 's = ["h","e","l","l","o"]', output: '["o","l","l","e","h"]', explanation: 'Reversed in-place.' },
    ],
    testCases: [
      { input: '["h","e","l","l","o"]', expectedOutput: '["o","l","l","e","h"]', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def reverseString(self, s: list[str]) -> None:
        pass`,
      javascript: `function reverseString(s) {
    // Modify s in-place
}`,
      java: `class Solution {
    public void reverseString(char[] s) {
    }
}`,
      cpp: `class Solution {
public:
    void reverseString(vector<char>& s) {
    }
};`,
    },
    solutionCode: {
      python: `class Solution:
    def reverseString(self, s: list[str]) -> None:
        l, r = 0, len(s) - 1
        while l < r:
            s[l], s[r] = s[r], s[l]
            l += 1; r -= 1`,
      javascript: `function reverseString(s) {
    let l = 0, r = s.length - 1;
    while (l < r) {
        [s[l], s[r]] = [s[r], s[l]];
        l++; r--;
    }
}`,
      java: `class Solution {
    public void reverseString(char[] s) {
        int l = 0, r = s.length - 1;
        while (l < r) {
            char t = s[l]; s[l++] = s[r]; s[r--] = t;
        }
    }
}`,
      cpp: `class Solution {
public:
    void reverseString(vector<char>& s) {
        int l = 0, r = s.size() - 1;
        while (l < r) swap(s[l++], s[r--]);
    }
};`,
    },
    hints: ['Two pointers from endpoints, swap and advance towards center.'],
    editorial: `Classic two pointers converging in O(N) time and O(1) space.`,
    expectedTimeComplexity: 'O(N)',
    expectedSpaceComplexity: 'O(1)',
  },
  {
    problemNumber: 13,
    title: 'First Unique Character in a String',
    slug: 'first-unique-character-in-a-string',
    description: `Given a string \`s\`, find the first non-repeating character in it and return its index. If it does not exist, return \`-1\`.`,
    difficulty: 'Easy',
    pattern: 'strings',
    topicTags: ['Hash Table', 'String', 'Queue', 'Counting'],
    companyTags: ['Amazon', 'Bloomberg', 'Microsoft', 'TCS', 'Wipro', 'Accenture'],
    inputFormat: 's = "leetcode"',
    outputFormat: '0',
    constraints: `• 1 <= s.length <= 10^5
• s consists of only lowercase English letters.`,
    examples: [
      { input: 's = "leetcode"', output: '0', explanation: 'l is the first unique character.' },
      { input: 's = "loveleetcode"', output: '2', explanation: 'v is the first unique character.' },
    ],
    testCases: [
      { input: '"leetcode"', expectedOutput: '0', isHidden: false },
      { input: '"loveleetcode"', expectedOutput: '2', isHidden: false },
      { input: '"aabb"', expectedOutput: '-1', isHidden: true },
    ],
    starterCode: {
      python: `class Solution:
    def firstUniqChar(self, s: str) -> int:
        pass`,
      javascript: `function firstUniqChar(s) {
    // Write code here
}`,
      java: `class Solution {
    public int firstUniqChar(String s) {
        return -1;
    }
}`,
      cpp: `class Solution {
public:
    int firstUniqChar(string s) {
        return -1;
    }
};`,
    },
    solutionCode: {
      python: `class Solution:
    def firstUniqChar(self, s: str) -> int:
        from collections import Counter
        counts = Counter(s)
        for i, c in enumerate(s):
            if counts[c] == 1: return i
        return -1`,
      javascript: `function firstUniqChar(s) {
    const counts = new Array(26).fill(0);
    for (let i = 0; i < s.length; i++) counts[s.charCodeAt(i) - 97]++;
    for (let i = 0; i < s.length; i++) {
        if (counts[s.charCodeAt(i) - 97] === 1) return i;
    }
    return -1;
}`,
      java: `class Solution {
    public int firstUniqChar(String s) {
        int[] counts = new int[26];
        for (char c : s.toCharArray()) counts[c - 'a']++;
        for (int i = 0; i < s.length(); i++) {
            if (counts[s.charAt(i) - 'a'] == 1) return i;
        }
        return -1;
    }
}`,
      cpp: `class Solution {
public:
    int firstUniqChar(string s) {
        vector<int> counts(26, 0);
        for (char c : s) counts[c - 'a']++;
        for (int i = 0; i < s.size(); i++) {
            if (counts[s[i] - 'a'] == 1) return i;
        }
        return -1;
    }
};`,
    },
    hints: ['Count the frequency of all characters in the first pass, then return the first index with frequency 1 in the second pass.'],
    editorial: `Two-pass algorithm with frequency map: Pass 1 counts occurrences. Pass 2 finds the first character with count 1. Time: O(N), Space: O(1) since English alphabet size is 26.`,
    expectedTimeComplexity: 'O(N)',
    expectedSpaceComplexity: 'O(1)',
  },
  {
    problemNumber: 14,
    title: 'String to Integer (atoi)',
    slug: 'string-to-integer-atoi',
    description: `Implement the \`myAtoi(string s)\` function, which converts a string to a 32-bit signed integer.

Algorithm:
1. Ignore leading whitespace.
2. Check if the next character is \`'-'\` or \`'+'\`.
3. Read in next digits until next non-digit character or end of string.
4. Clamp the integer to \`[-2^31, 2^31 - 1]\`.`,
    difficulty: 'Medium',
    pattern: 'strings',
    topicTags: ['String'],
    companyTags: ['Microsoft', 'Amazon', 'Facebook', 'Zoho'],
    inputFormat: 's = "   -42"',
    outputFormat: '-42',
    constraints: `• 0 <= s.length <= 200
• s consists of letters, digits, spaces, and signs.`,
    examples: [
      { input: 's = "42"', output: '42', explanation: 'Parsed 42.' },
      { input: 's = "   -42"', output: '-42', explanation: 'Skipped whitespace, sign -.' },
      { input: 's = "4193 with words"', output: '4193', explanation: 'Stopped at non-digit.' },
    ],
    testCases: [
      { input: '"42"', expectedOutput: '42', isHidden: false },
      { input: '"   -42"', expectedOutput: '-42', isHidden: false },
      { input: '"4193 with words"', expectedOutput: '4193', isHidden: true },
    ],
    starterCode: {
      python: `class Solution:
    def myAtoi(self, s: str) -> int:
        pass`,
      javascript: `function myAtoi(s) {
    // Write code here
}`,
      java: `class Solution {
    public int myAtoi(String s) {
        return 0;
    }
}`,
      cpp: `class Solution {
public:
    int myAtoi(string s) {
        return 0;
    }
};`,
    },
    solutionCode: {
      python: `class Solution:
    def myAtoi(self, s: str) -> int:
        s = s.strip()
        if not s: return 0
        sign = 1
        i = 0
        if s[0] == '+': i += 1
        elif s[0] == '-': sign = -1; i += 1
        res = 0
        INT_MAX = 2**31 - 1
        INT_MIN = -2**31
        while i < len(s) and s[i].isdigit():
            res = res * 10 + int(s[i])
            i += 1
        res *= sign
        if res > INT_MAX: return INT_MAX
        if res < INT_MIN: return INT_MIN
        return res`,
      javascript: `function myAtoi(s) {
    let i = 0, sign = 1, res = 0;
    const INT_MAX = 2147483647, INT_MIN = -2147483648;
    while (i < s.length && s[i] === ' ') i++;
    if (i < s.length && (s[i] === '+' || s[i] === '-')) {
        sign = s[i] === '-' ? -1 : 1;
        i++;
    }
    while (i < s.length && s[i] >= '0' && s[i] <= '9') {
        res = res * 10 + (s.charCodeAt(i) - 48);
        if (sign * res > INT_MAX) return INT_MAX;
        if (sign * res < INT_MIN) return INT_MIN;
        i++;
    }
    return sign * res;
}`,
      java: `class Solution {
    public int myAtoi(String s) {
        if (s == null) return 0;
        int i = 0, n = s.length(), sign = 1;
        long res = 0;
        while (i < n && s.charAt(i) == ' ') i++;
        if (i < n && (s.charAt(i) == '+' || s.charAt(i) == '-')) {
            sign = s.charAt(i) == '-' ? -1 : 1;
            i++;
        }
        while (i < n && Character.isDigit(s.charAt(i))) {
            res = res * 10 + (s.charAt(i) - '0');
            if (sign * res > Integer.MAX_VALUE) return Integer.MAX_VALUE;
            if (sign * res < Integer.MIN_VALUE) return Integer.MIN_VALUE;
            i++;
        }
        return (int)(sign * res);
    }
}`,
      cpp: `class Solution {
public:
    int myAtoi(string s) {
        int i = 0, n = s.size(), sign = 1;
        long res = 0;
        while (i < n && s[i] == ' ') i++;
        if (i < n && (s[i] == '+' || s[i] == '-')) {
            sign = s[i] == '-' ? -1 : 1;
            i++;
        }
        while (i < n && isdigit(s[i])) {
            res = res * 10 + (s[i] - '0');
            if (sign * res > INT_MAX) return INT_MAX;
            if (sign * res < INT_MIN) return INT_MIN;
            i++;
        }
        return sign * res;
    }
};`,
    },
    hints: ['Handle whitespace, sign, consecutive digits, and clamp to 32-bit bounds.'],
    editorial: `Step-by-step state machine checking for whitespace, sign, digits, and clamping within 32-bit limits.`,
    expectedTimeComplexity: 'O(N)',
    expectedSpaceComplexity: 'O(1)',
  },

  // 15-20: Two Pointers
  {
    problemNumber: 15,
    title: 'Two Sum II - Input Array Is Sorted',
    slug: 'two-sum-ii-input-array-is-sorted',
    description: `Given a **1-indexed** array of integers \`numbers\` that is already ***sorted in non-decreasing order***, find two numbers such that they add up to a specific \`target\` number.

Return the indices of the two numbers, \`index1\` and \`index2\`, added by one as an integer array \`[index1, index2]\` of length 2.

Your solution must use only constant \`O(1)\` extra space.`,
    difficulty: 'Medium',
    pattern: 'two-pointers',
    topicTags: ['Array', 'Two Pointers', 'Binary Search'],
    companyTags: ['Amazon', 'Google', 'Apple', 'Infosys'],
    inputFormat: 'numbers = [2,7,11,15], target = 9',
    outputFormat: '[1,2]',
    constraints: `• 2 <= numbers.length <= 3 * 10^4
• -1000 <= numbers[i] <= 1000
• numbers is sorted in non-decreasing order.
• Exactly one solution exists.`,
    examples: [
      { input: 'numbers = [2,7,11,15], target = 9', output: '[1,2]', explanation: '2 + 7 = 9. 1-indexed indices: [1, 2].' },
      { input: 'numbers = [2,3,4], target = 6', output: '[1,3]', explanation: '2 + 4 = 6. Indices [1, 3].' },
    ],
    testCases: [
      { input: '[2,7,11,15]\n9', expectedOutput: '[1,2]', isHidden: false },
      { input: '[2,3,4]\n6', expectedOutput: '[1,3]', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def twoSum(self, numbers: list[int], target: int) -> list[int]:
        pass`,
      javascript: `function twoSum(numbers, target) {
    // Write code here
}`,
      java: `class Solution {
    public int[] twoSum(int[] numbers, int target) {
        return new int[]{};
    }
}`,
      cpp: `class Solution {
public:
    vector<int> twoSum(vector<int>& numbers, int target) {
        return {};
    }
};`,
    },
    solutionCode: {
      python: `class Solution:
    def twoSum(self, numbers: list[int], target: int) -> list[int]:
        l, r = 0, len(numbers) - 1
        while l < r:
            s = numbers[l] + numbers[r]
            if s == target: return [l + 1, r + 1]
            elif s < target: l += 1
            else: r -= 1
        return []`,
      javascript: `function twoSum(numbers, target) {
    let l = 0, r = numbers.length - 1;
    while (l < r) {
        const sum = numbers[l] + numbers[r];
        if (sum === target) return [l + 1, r + 1];
        else if (sum < target) l++;
        else r--;
    }
    return [];
}`,
      java: `class Solution {
    public int[] twoSum(int[] numbers, int target) {
        int l = 0, r = numbers.length - 1;
        while (l < r) {
            int sum = numbers[l] + numbers[r];
            if (sum == target) return new int[]{l + 1, r + 1};
            else if (sum < target) l++;
            else r--;
        }
        return new int[]{};
    }
}`,
      cpp: `class Solution {
public:
    vector<int> twoSum(vector<int>& numbers, int target) {
        int l = 0, r = numbers.size() - 1;
        while (l < r) {
            int s = numbers[l] + numbers[r];
            if (s == target) return {l + 1, r + 1};
            else if (s < target) l++;
            else r--;
        }
        return {};
    }
};`,
    },
    hints: ['Because the array is sorted, if `numbers[l] + numbers[r] < target`, we must increment `l`. If it is greater, decrement `r`.'],
    editorial: `Two pointer converging scan. Because of sorting, moving pointers monotonically moves the sum closer to target in O(N) time with O(1) space.`,
    expectedTimeComplexity: 'O(N)',
    expectedSpaceComplexity: 'O(1)',
  },
  {
    problemNumber: 16,
    title: '3Sum',
    slug: '3sum',
    description: `Given an integer array nums, return all the triplets \`[nums[i], nums[j], nums[k]]\` such that \`i != j\`, \`i != k\`, and \`j != k\`, and \`nums[i] + nums[j] + nums[k] == 0\`.

Notice that the solution set must not contain duplicate triplets.`,
    difficulty: 'Medium',
    pattern: 'two-pointers',
    topicTags: ['Array', 'Two Pointers', 'Sorting'],
    companyTags: ['Meta', 'Amazon', 'Microsoft', 'Apple', 'Google', 'Flipkart', 'Zoho'],
    inputFormat: 'nums = [-1,0,1,2,-1,-4]',
    outputFormat: '[[-1,-1,2],[-1,0,1]]',
    constraints: `• 3 <= nums.length <= 3000
• -10^5 <= nums[i] <= 10^5`,
    examples: [
      { input: 'nums = [-1,0,1,2,-1,-4]', output: '[[-1,-1,2],[-1,0,1]]', explanation: 'Triplets that sum to 0.' },
    ],
    testCases: [
      { input: '[-1,0,1,2,-1,-4]', expectedOutput: '[[-1,-1,2],[-1,0,1]]', isHidden: false },
      { input: '[0,1,1]', expectedOutput: '[]', isHidden: false },
      { input: '[0,0,0]', expectedOutput: '[[0,0,0]]', isHidden: true },
    ],
    starterCode: {
      python: `class Solution:
    def threeSum(self, nums: list[int]) -> list[list[int]]:
        pass`,
      javascript: `function threeSum(nums) {
    // Write code here
}`,
      java: `class Solution {
    public List<List<Integer>> threeSum(int[] nums) {
        return new ArrayList<>();
    }
}`,
      cpp: `class Solution {
public:
    vector<vector<int>> threeSum(vector<int>& nums) {
        return {};
    }
};`,
    },
    solutionCode: {
      python: `class Solution:
    def threeSum(self, nums: list[int]) -> list[list[int]]:
        nums.sort()
        res = []
        n = len(nums)
        for i in range(n - 2):
            if i > 0 and nums[i] == nums[i - 1]: continue
            l, r = i + 1, n - 1
            while l < r:
                s = nums[i] + nums[l] + nums[r]
                if s == 0:
                    res.append([nums[i], nums[l], nums[r]])
                    while l < r and nums[l] == nums[l + 1]: l += 1
                    while l < r and nums[r] == nums[r - 1]: r -= 1
                    l += 1; r -= 1
                elif s < 0: l += 1
                else: r -= 1
        return res`,
      javascript: `function threeSum(nums) {
    nums.sort((a, b) => a - b);
    const res = [];
    for (let i = 0; i < nums.length - 2; i++) {
        if (i > 0 && nums[i] === nums[i - 1]) continue;
        let l = i + 1, r = nums.length - 1;
        while (l < r) {
            const sum = nums[i] + nums[l] + nums[r];
            if (sum === 0) {
                res.push([nums[i], nums[l], nums[r]]);
                while (l < r && nums[l] === nums[l + 1]) l++;
                while (l < r && nums[r] === nums[r - 1]) r--;
                l++; r--;
            } else if (sum < 0) l++;
            else r--;
        }
    }
    return res;
}`,
      java: `import java.util.*;
class Solution {
    public List<List<Integer>> threeSum(int[] nums) {
        Arrays.sort(nums);
        List<List<Integer>> res = new ArrayList<>();
        for (int i = 0; i < nums.length - 2; i++) {
            if (i > 0 && nums[i] == nums[i - 1]) continue;
            int l = i + 1, r = nums.length - 1;
            while (l < r) {
                int sum = nums[i] + nums[l] + nums[r];
                if (sum == 0) {
                    res.add(Arrays.asList(nums[i], nums[l], nums[r]));
                    while (l < r && nums[l] == nums[l + 1]) l++;
                    while (l < r && nums[r] == nums[r - 1]) r--;
                    l++; r--;
                } else if (sum < 0) l++;
                else r--;
            }
        }
        return res;
    }
}`,
      cpp: `class Solution {
public:
    vector<vector<int>> threeSum(vector<int>& nums) {
        sort(nums.begin(), nums.end());
        vector<vector<int>> res;
        for (int i = 0; i < (int)nums.size() - 2; i++) {
            if (i > 0 && nums[i] == nums[i - 1]) continue;
            int l = i + 1, r = nums.size() - 1;
            while (l < r) {
                int sum = nums[i] + nums[l] + nums[r];
                if (sum == 0) {
                    res.push_back({nums[i], nums[l], nums[r]});
                    while (l < r && nums[l] == nums[l + 1]) l++;
                    while (l < r && nums[r] == nums[r - 1]) r--;
                    l++; r--;
                } else if (sum < 0) l++;
                else r--;
            }
        }
        return res;
    }
};`,
    },
    hints: ['Sort the array first. Fix one element `nums[i]`, and use Two Pointers to find two other elements summing to `-nums[i]`.'],
    editorial: `Sorting enables skipping duplicates cleanly and applying two-pointer search for each element in O(N^2) total time.`,
    expectedTimeComplexity: 'O(N^2)',
    expectedSpaceComplexity: 'O(1)',
  },
  {
    problemNumber: 17,
    title: 'Container With Most Water',
    slug: 'container-with-most-water',
    description: `You are given an integer array \`height\` of length \`n\`. There are \`n\` vertical lines drawn such that the two endpoints of the \`i\`-th line are \`(i, 0)\` and \`(i, height[i])\`.

Find two lines that together with the x-axis form a container, such that the container contains the most water.

Return *the maximum amount of water a container can store*.`,
    difficulty: 'Medium',
    pattern: 'two-pointers',
    topicTags: ['Array', 'Two Pointers', 'Greedy'],
    companyTags: ['Amazon', 'Google', 'Meta', 'Adobe', 'Flipkart'],
    inputFormat: 'height = [1,8,6,2,5,4,8,3,7]',
    outputFormat: '49',
    constraints: `• n == height.length
• 2 <= n <= 10^5
• 0 <= height[i] <= 10^4`,
    examples: [
      { input: 'height = [1,8,6,2,5,4,8,3,7]', output: '49', explanation: 'Max water between indices 1 and 8: min(8, 7) * 7 = 49.' },
    ],
    testCases: [
      { input: '[1,8,6,2,5,4,8,3,7]', expectedOutput: '49', isHidden: false },
      { input: '[1,1]', expectedOutput: '1', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def maxArea(self, height: list[int]) -> int:
        pass`,
      javascript: `function maxArea(height) {
    // Write code here
}`,
      java: `class Solution {
    public int maxArea(int[] height) {
        return 0;
    }
}`,
      cpp: `class Solution {
public:
    int maxArea(vector<int>& height) {
        return 0;
    }
};`,
    },
    solutionCode: {
      python: `class Solution:
    def maxArea(self, height: list[int]) -> int:
        l, r = 0, len(height) - 1
        max_water = 0
        while l < r:
            h = min(height[l], height[r])
            max_water = max(max_water, h * (r - l))
            if height[l] < height[r]: l += 1
            else: r -= 1
        return max_water`,
      javascript: `function maxArea(height) {
    let l = 0, r = height.length - 1, maxWater = 0;
    while (l < r) {
        const h = Math.min(height[l], height[r]);
        maxWater = Math.max(maxWater, h * (r - l));
        if (height[l] < height[r]) l++;
        else r--;
    }
    return maxWater;
}`,
      java: `class Solution {
    public int maxArea(int[] height) {
        int l = 0, r = height.length - 1, maxWater = 0;
        while (l < r) {
            int h = Math.min(height[l], height[r]);
            maxWater = Math.max(maxWater, h * (r - l));
            if (height[l] < height[r]) l++;
            else r--;
        }
        return maxWater;
    }
}`,
      cpp: `class Solution {
public:
    int maxArea(vector<int>& height) {
        int l = 0, r = height.size() - 1, maxWater = 0;
        while (l < r) {
            int h = min(height[l], height[r]);
            maxWater = max(maxWater, h * (r - l));
            if (height[l] < height[r]) l++;
            else r--;
        }
        return maxWater;
    }
};`,
    },
    hints: ['Start with the widest container (l = 0, r = n - 1). Always move the pointer pointing to the shorter vertical line inward.'],
    editorial: `Water area is bounded by the shorter line. Moving the taller line can only decrease width without increasing height. Therefore, greedily move the shorter line in O(N) time with O(1) space.`,
    expectedTimeComplexity: 'O(N)',
    expectedSpaceComplexity: 'O(1)',
  },
  {
    problemNumber: 18,
    title: 'Remove Duplicates from Sorted Array',
    slug: 'remove-duplicates-from-sorted-array',
    description: `Given an integer array \`nums\` sorted in **non-decreasing order**, remove the duplicates **in-place** such that each unique element appears only **once**. The **relative order** of the elements should be kept the same.

Return *the number of unique elements* \`k\` *such that the first* \`k\` *elements of* \`nums\` *contain the unique elements*.`,
    difficulty: 'Easy',
    pattern: 'two-pointers',
    topicTags: ['Array', 'Two Pointers'],
    companyTags: ['Meta', 'Microsoft', 'Google', 'TCS', 'Infosys', 'Wipro'],
    inputFormat: 'nums = [1,1,2]',
    outputFormat: '2, nums = [1,2,_]',
    constraints: `• 1 <= nums.length <= 3 * 10^4
• -100 <= nums[i] <= 100`,
    examples: [
      { input: 'nums = [1,1,2]', output: '2', explanation: 'First 2 elements are [1, 2].' },
      { input: 'nums = [0,0,1,1,1,2,2,3,3,4]', output: '5', explanation: 'First 5 elements are [0, 1, 2, 3, 4].' },
    ],
    testCases: [
      { input: '[1,1,2]', expectedOutput: '2', isHidden: false },
      { input: '[0,0,1,1,1,2,2,3,3,4]', expectedOutput: '5', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def removeDuplicates(self, nums: list[int]) -> int:
        pass`,
      javascript: `function removeDuplicates(nums) {
    // Write code here
}`,
      java: `class Solution {
    public int removeDuplicates(int[] nums) {
        return 0;
    }
}`,
      cpp: `class Solution {
public:
    int removeDuplicates(vector<int>& nums) {
        return 0;
    }
};`,
    },
    solutionCode: {
      python: `class Solution:
    def removeDuplicates(self, nums: list[int]) -> int:
        if not nums: return 0
        insert_idx = 1
        for i in range(1, len(nums)):
            if nums[i] != nums[i - 1]:
                nums[insert_idx] = nums[i]
                insert_idx += 1
        return insert_idx`,
      javascript: `function removeDuplicates(nums) {
    if (nums.length === 0) return 0;
    let insertIdx = 1;
    for (let i = 1; i < nums.length; i++) {
        if (nums[i] !== nums[i - 1]) nums[insertIdx++] = nums[i];
    }
    return insertIdx;
}`,
      java: `class Solution {
    public int removeDuplicates(int[] nums) {
        if (nums.length == 0) return 0;
        int insertIdx = 1;
        for (int i = 1; i < nums.length; i++) {
            if (nums[i] != nums[i - 1]) nums[insertIdx++] = nums[i];
        }
        return insertIdx;
    }
}`,
      cpp: `class Solution {
public:
    int removeDuplicates(vector<int>& nums) {
        if (nums.empty()) return 0;
        int insertIdx = 1;
        for (int i = 1; i < nums.size(); i++) {
            if (nums[i] != nums[i - 1]) nums[insertIdx++] = nums[i];
        }
        return insertIdx;
    }
};`,
    },
    hints: ['Slow pointer tracks the write location for unique elements. Fast pointer scans for new values.'],
    editorial: `Use fast and slow pointers. Whenever \`nums[fast] != nums[fast - 1]\`, copy to \`nums[slow++]\`. Time: O(N), Space: O(1).`,
    expectedTimeComplexity: 'O(N)',
    expectedSpaceComplexity: 'O(1)',
  },
  {
    problemNumber: 19,
    title: 'Trapping Rain Water',
    slug: 'trapping-rain-water',
    description: `Given \`n\` non-negative integers representing an elevation map where the width of each bar is \`1\`, compute how much water it can trap after raining.`,
    difficulty: 'Hard',
    pattern: 'two-pointers',
    topicTags: ['Array', 'Two Pointers', 'Dynamic Programming', 'Stack'],
    companyTags: ['Amazon', 'Google', 'Meta', 'Goldman Sachs', 'Apple', 'Flipkart'],
    inputFormat: 'height = [0,1,0,2,1,0,1,3,2,1,2,1]',
    outputFormat: '6',
    constraints: `• n == height.length
• 1 <= n <= 2 * 10^4
• 0 <= height[i] <= 10^5`,
    examples: [
      { input: 'height = [0,1,0,2,1,0,1,3,2,1,2,1]', output: '6', explanation: 'Total 6 units of rain water are trapped.' },
      { input: 'height = [4,2,0,3,2,5]', output: '9', explanation: '9 units trapped.' },
    ],
    testCases: [
      { input: '[0,1,0,2,1,0,1,3,2,1,2,1]', expectedOutput: '6', isHidden: false },
      { input: '[4,2,0,3,2,5]', expectedOutput: '9', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def trap(self, height: list[int]) -> int:
        pass`,
      javascript: `function trap(height) {
    // Write code here
}`,
      java: `class Solution {
    public int trap(int[] height) {
        return 0;
    }
}`,
      cpp: `class Solution {
public:
    int trap(vector<int>& height) {
        return 0;
    }
};`,
    },
    solutionCode: {
      python: `class Solution:
    def trap(self, height: list[int]) -> int:
        if not height: return 0
        l, r = 0, len(height) - 1
        left_max, right_max = height[l], height[r]
        water = 0
        while l < r:
            if left_max < right_max:
                l += 1
                left_max = max(left_max, height[l])
                water += left_max - height[l]
            else:
                r -= 1
                right_max = max(right_max, height[r])
                water += right_max - height[r]
        return water`,
      javascript: `function trap(height) {
    let l = 0, r = height.length - 1;
    let leftMax = height[l], rightMax = height[r], water = 0;
    while (l < r) {
        if (leftMax < rightMax) {
            l++;
            leftMax = Math.max(leftMax, height[l]);
            water += leftMax - height[l];
        } else {
            r--;
            rightMax = Math.max(rightMax, height[r]);
            water += rightMax - height[r];
        }
    }
    return water;
}`,
      java: `class Solution {
    public int trap(int[] height) {
        if (height == null || height.length == 0) return 0;
        int l = 0, r = height.length - 1;
        int leftMax = height[l], rightMax = height[r], water = 0;
        while (l < r) {
            if (leftMax < rightMax) {
                l++;
                leftMax = Math.max(leftMax, height[l]);
                water += leftMax - height[l];
            } else {
                r--;
                rightMax = Math.max(rightMax, height[r]);
                water += rightMax - height[r];
            }
        }
        return water;
    }
}`,
      cpp: `class Solution {
public:
    int trap(vector<int>& height) {
        int l = 0, r = height.size() - 1;
        int leftMax = height[l], rightMax = height[r], water = 0;
        while (l < r) {
            if (leftMax < rightMax) {
                l++;
                leftMax = max(leftMax, height[l]);
                water += leftMax - height[l];
            } else {
                r--;
                rightMax = max(rightMax, height[r]);
                water += rightMax - height[r];
            }
        }
        return water;
    }
};`,
    },
    hints: ['Water trapped at index i is determined by `min(maxLeft, maxRight) - height[i]`. Use two pointers from edges.'],
    editorial: `Using two pointers from both ends tracking \`leftMax\` and \`rightMax\`, we can calculate water trapped in a single pass without extra arrays in O(N) time and O(1) space.`,
    expectedTimeComplexity: 'O(N)',
    expectedSpaceComplexity: 'O(1)',
  },
  {
    problemNumber: 20,
    title: 'Sort Colors',
    slug: 'sort-colors',
    description: `Given an array \`nums\` with \`n\` objects colored red, white, or blue, sort them **in-place** so that objects of the same color are adjacent, with the colors in the order red, white, and blue.

We will use the integers \`0\`, \`1\`, and \`2\` to represent the color red, white, and blue, respectively.

You must solve this problem without using the library's sort function.`,
    difficulty: 'Medium',
    pattern: 'two-pointers',
    topicTags: ['Array', 'Two Pointers', 'Sorting'],
    companyTags: ['Microsoft', 'Amazon', 'Meta', 'Infosys', 'Accenture'],
    inputFormat: 'nums = [2,0,2,1,1,0]',
    outputFormat: '[0,0,1,1,2,2]',
    constraints: `• n == nums.length
• 1 <= n <= 300
• nums[i] is either 0, 1, or 2.`,
    examples: [
      { input: 'nums = [2,0,2,1,1,0]', output: '[0,0,1,1,2,2]', explanation: 'Sorted in-place.' },
    ],
    testCases: [
      { input: '[2,0,2,1,1,0]', expectedOutput: '[0,0,1,1,2,2]', isHidden: false },
      { input: '[2,0,1]', expectedOutput: '[0,1,2]', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def sortColors(self, nums: list[int]) -> None:
        pass`,
      javascript: `function sortColors(nums) {
    // Modify nums in-place
}`,
      java: `class Solution {
    public void sortColors(int[] nums) {
    }
}`,
      cpp: `class Solution {
public:
    void sortColors(vector<int>& nums) {
    }
};`,
    },
    solutionCode: {
      python: `class Solution:
    def sortColors(self, nums: list[int]) -> None:
        low, mid, high = 0, 0, len(nums) - 1
        while mid <= high:
            if nums[mid] == 0:
                nums[low], nums[mid] = nums[mid], nums[low]
                low += 1; mid += 1
            elif nums[mid] == 1:
                mid += 1
            else:
                nums[mid], nums[high] = nums[high], nums[mid]
                high -= 1`,
      javascript: `function sortColors(nums) {
    let low = 0, mid = 0, high = nums.length - 1;
    while (mid <= high) {
        if (nums[mid] === 0) {
            [nums[low], nums[mid]] = [nums[mid], nums[low]];
            low++; mid++;
        } else if (nums[mid] === 1) {
            mid++;
        } else {
            [nums[mid], nums[high]] = [nums[high], nums[mid]];
            high--;
        }
    }
}`,
      java: `class Solution {
    public void sortColors(int[] nums) {
        int low = 0, mid = 0, high = nums.length - 1;
        while (mid <= high) {
            if (nums[mid] == 0) {
                int t = nums[low]; nums[low] = nums[mid]; nums[mid] = t;
                low++; mid++;
            } else if (nums[mid] == 1) {
                mid++;
            } else {
                int t = nums[mid]; nums[mid] = nums[high]; nums[high] = t;
                high--;
            }
        }
    }
}`,
      cpp: `class Solution {
public:
    void sortColors(vector<int>& nums) {
        int low = 0, mid = 0, high = nums.size() - 1;
        while (mid <= high) {
            if (nums[mid] == 0) swap(nums[low++], nums[mid++]);
            else if (nums[mid] == 1) mid++;
            else swap(nums[mid], nums[high--]);
        }
    }
};`,
    },
    hints: ['Dutch National Flag algorithm using 3 pointers: `low`, `mid`, `high`.'],
    editorial: `The Dutch National Flag partitioning algorithm groups 0s at the left, 1s in the middle, and 2s at the right in a single pass O(N) time with O(1) space.`,
    expectedTimeComplexity: 'O(N)',
    expectedSpaceComplexity: 'O(1)',
  },

  // 21-26: Sliding Window
  {
    problemNumber: 21,
    title: 'Maximum Sum Subarray of Size K',
    slug: 'maximum-sum-subarray-of-size-k',
    description: `Given an array of positive numbers and a positive number \`k\`, find the **maximum sum of any contiguous subarray of size k**.`,
    difficulty: 'Easy',
    pattern: 'sliding-window',
    topicTags: ['Array', 'Sliding Window'],
    companyTags: ['Amazon', 'Google', 'Infosys', 'Wipro'],
    inputFormat: 'nums = [2, 1, 5, 1, 3, 2], k = 3',
    outputFormat: '9',
    constraints: `• 1 <= nums.length <= 10^5
• 1 <= k <= nums.length`,
    examples: [
      { input: 'nums = [2, 1, 5, 1, 3, 2], k = 3', output: '9', explanation: 'Subarray [5, 1, 3] gives maximum sum 9.' },
    ],
    testCases: [
      { input: '[2,1,5,1,3,2]\n3', expectedOutput: '9', isHidden: false },
      { input: '[2,3,4,1,5]\n2', expectedOutput: '7', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def maxSubArrayLenK(self, nums: list[int], k: int) -> int:
        pass`,
      javascript: `function maxSubArrayLenK(nums, k) {
    // Write code here
}`,
      java: `class Solution {
    public int maxSubArrayLenK(int[] nums, int k) {
        return 0;
    }
}`,
      cpp: `class Solution {
public:
    int maxSubArrayLenK(vector<int>& nums, int k) {
        return 0;
    }
};`,
    },
    solutionCode: {
      python: `class Solution:
    def maxSubArrayLenK(self, nums: list[int], k: int) -> int:
        window_sum = sum(nums[:k])
        max_sum = window_sum
        for i in range(k, len(nums)):
            window_sum += nums[i] - nums[i - k]
            max_sum = max(max_sum, window_sum)
        return max_sum`,
      javascript: `function maxSubArrayLenK(nums, k) {
    let windowSum = 0;
    for (let i = 0; i < k; i++) windowSum += nums[i];
    let maxSum = windowSum;
    for (let i = k; i < nums.length; i++) {
        windowSum += nums[i] - nums[i - k];
        maxSum = Math.max(maxSum, windowSum);
    }
    return maxSum;
}`,
      java: `class Solution {
    public int maxSubArrayLenK(int[] nums, int k) {
        int windowSum = 0;
        for (int i = 0; i < k; i++) windowSum += nums[i];
        int maxSum = windowSum;
        for (int i = k; i < nums.length; i++) {
            windowSum += nums[i] - nums[i - k];
            maxSum = Math.max(maxSum, windowSum);
        }
        return maxSum;
    }
}`,
      cpp: `class Solution {
public:
    int maxSubArrayLenK(vector<int>& nums, int k) {
        int windowSum = 0;
        for (int i = 0; i < k; i++) windowSum += nums[i];
        int maxSum = windowSum;
        for (int i = k; i < nums.size(); i++) {
            windowSum += nums[i] - nums[i - k];
            maxSum = max(maxSum, windowSum);
        }
        return maxSum;
    }
};`,
    },
    hints: ['Compute initial window of size k. Then slide by adding nums[i] and subtracting nums[i - k].'],
    editorial: `Fixed-size sliding window in O(N) time and O(1) space.`,
    expectedTimeComplexity: 'O(N)',
    expectedSpaceComplexity: 'O(1)',
  },
  {
    problemNumber: 22,
    title: 'Longest Substring Without Repeating Characters',
    slug: 'longest-substring-without-repeating-characters',
    description: `Given a string \`s\`, find the length of the **longest substring** without repeating characters.`,
    difficulty: 'Medium',
    pattern: 'sliding-window',
    topicTags: ['Hash Table', 'String', 'Sliding Window'],
    companyTags: ['Amazon', 'Google', 'Meta', 'Microsoft', 'Bloomberg', 'Adobe', 'Flipkart', 'Zoho'],
    inputFormat: 's = "abcabcbb"',
    outputFormat: '3',
    constraints: `• 0 <= s.length <= 5 * 10^4
• s consists of English letters, digits, symbols and spaces.`,
    examples: [
      { input: 's = "abcabcbb"', output: '3', explanation: 'The answer is "abc", with length of 3.' },
      { input: 's = "bbbbb"', output: '1', explanation: 'The answer is "b", with length of 1.' },
    ],
    testCases: [
      { input: '"abcabcbb"', expectedOutput: '3', isHidden: false },
      { input: '"bbbbb"', expectedOutput: '1', isHidden: false },
      { input: '"pwwkew"', expectedOutput: '3', isHidden: true },
    ],
    starterCode: {
      python: `class Solution:
    def lengthOfLongestSubstring(self, s: str) -> int:
        pass`,
      javascript: `function lengthOfLongestSubstring(s) {
    // Write code here
}`,
      java: `class Solution {
    public int lengthOfLongestSubstring(String s) {
        return 0;
    }
}`,
      cpp: `class Solution {
public:
    int lengthOfLongestSubstring(string s) {
        return 0;
    }
};`,
    },
    solutionCode: {
      python: `class Solution:
    def lengthOfLongestSubstring(self, s: str) -> int:
        char_map = {}
        left = 0
        max_len = 0
        for right, char in enumerate(s):
            if char in char_map and char_map[char] >= left:
                left = char_map[char] + 1
            char_map[char] = right
            max_len = max(max_len, right - left + 1)
        return max_len`,
      javascript: `function lengthOfLongestSubstring(s) {
    const map = new Map();
    let left = 0, maxLen = 0;
    for (let right = 0; right < s.length; right++) {
        if (map.has(s[right]) && map.get(s[right]) >= left) {
            left = map.get(s[right]) + 1;
        }
        map.set(s[right], right);
        maxLen = Math.max(maxLen, right - left + 1);
    }
    return maxLen;
}`,
      java: `import java.util.HashMap;
class Solution {
    public int lengthOfLongestSubstring(String s) {
        HashMap<Character, Integer> map = new HashMap<>();
        int left = 0, maxLen = 0;
        for (int right = 0; right < s.length(); right++) {
            char c = s.charAt(right);
            if (map.containsKey(c) && map.get(c) >= left) {
                left = map.get(c) + 1;
            }
            map.put(c, right);
            maxLen = Math.max(maxLen, right - left + 1);
        }
        return maxLen;
    }
}`,
      cpp: `class Solution {
public:
    int lengthOfLongestSubstring(string s) {
        vector<int> lastIndex(128, -1);
        int left = 0, maxLen = 0;
        for (int right = 0; right < s.size(); right++) {
            if (lastIndex[s[right]] >= left) {
                left = lastIndex[s[right]] + 1;
            }
            lastIndex[s[right]] = right;
            maxLen = max(maxLen, right - left + 1);
        }
        return maxLen;
    }
};`,
    },
    hints: ['Store the last index where each character appeared. Whenever a duplicate is seen in current window, advance left pointer.'],
    editorial: `Dynamic sliding window. Map characters to their latest index. When duplicate appears within window, jump left pointer to \`lastIndex + 1\`. Time: O(N), Space: O(min(M, N)).`,
    expectedTimeComplexity: 'O(N)',
    expectedSpaceComplexity: 'O(K)',
  },
  {
    problemNumber: 23,
    title: 'Minimum Window Substring',
    slug: 'minimum-window-substring',
    description: `Given two strings \`s\` and \`t\` of lengths \`m\` and \`n\` respectively, return the **minimum window substring** of \`s\` such that every character in \`t\` (**including duplicates**) is included in the window. If there is no such substring, return the empty string \`""\`.`,
    difficulty: 'Hard',
    pattern: 'sliding-window',
    topicTags: ['Hash Table', 'String', 'Sliding Window'],
    companyTags: ['Meta', 'Amazon', 'Google', 'LinkedIn'],
    inputFormat: 's = "ADOBECODEBANC", t = "ABC"',
    outputFormat: '"BANC"',
    constraints: `• m == s.length, n == t.length
• 1 <= m, n <= 10^5`,
    examples: [
      { input: 's = "ADOBECODEBANC", t = "ABC"', output: '"BANC"', explanation: '"BANC" contains A, B, and C.' },
    ],
    testCases: [
      { input: '"ADOBECODEBANC"\n"ABC"', expectedOutput: '"BANC"', isHidden: false },
      { input: '"a"\n"a"', expectedOutput: '"a"', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def minWindow(self, s: str, t: str) -> str:
        pass`,
      javascript: `function minWindow(s, t) {
    // Write code here
}`,
      java: `class Solution {
    public String minWindow(String s, String t) {
        return "";
    }
}`,
      cpp: `class Solution {
public:
    string minWindow(string s, string t) {
        return "";
    }
};`,
    },
    solutionCode: {
      python: `class Solution:
    def minWindow(self, s: str, t: str) -> str:
        if not t or not s: return ""
        from collections import Counter
        t_counts = Counter(t)
        window = {}
        have, need = 0, len(t_counts)
        res, res_len = [-1, -1], float('inf')
        l = 0
        for r, c in enumerate(s):
            window[c] = window.get(c, 0) + 1
            if c in t_counts and window[c] == t_counts[c]:
                have += 1
            while have == need:
                if (r - l + 1) < res_len:
                    res = [l, r]
                    res_len = r - l + 1
                window[s[l]] -= 1
                if s[l] in t_counts and window[s[l]] < t_counts[s[l]]:
                    have -= 1
                l += 1
        return "" if res_len == float('inf') else s[res[0]:res[1] + 1]`,
      javascript: `function minWindow(s, t) {
    if (!s || !t) return "";
    const tCount = {}, window = {};
    for (const c of t) tCount[c] = (tCount[c] || 0) + 1;
    let have = 0, need = Object.keys(tCount).length;
    let res = [-1, -1], resLen = Infinity, l = 0;
    for (let r = 0; r < s.length; r++) {
        const c = s[r];
        window[c] = (window[c] || 0) + 1;
        if (tCount[c] && window[c] === tCount[c]) have++;
        while (have === need) {
            if (r - l + 1 < resLen) {
                resLen = r - l + 1;
                res = [l, r];
            }
            window[s[l]]--;
            if (tCount[s[l]] && window[s[l]] < tCount[s[l]]) have--;
            l++;
        }
    }
    return resLen === Infinity ? "" : s.substring(res[0], res[1] + 1);
}`,
      java: `import java.util.*;
class Solution {
    public String minWindow(String s, String t) {
        if (s.length() == 0 || t.length() == 0) return "";
        Map<Character, Integer> tMap = new HashMap<>();
        for (char c : t.toCharArray()) tMap.put(c, tMap.getOrDefault(c, 0) + 1);
        Map<Character, Integer> window = new HashMap<>();
        int have = 0, need = tMap.size();
        int[] res = {-1, -1};
        int resLen = Integer.MAX_VALUE;
        int l = 0;
        for (int r = 0; r < s.length(); r++) {
            char c = s.charAt(r);
            window.put(c, window.getOrDefault(c, 0) + 1);
            if (tMap.containsKey(c) && window.get(c).intValue() == tMap.get(c).intValue()) have++;
            while (have == need) {
                if (r - l + 1 < resLen) {
                    resLen = r - l + 1;
                    res[0] = l; res[1] = r;
                }
                char leftChar = s.charAt(l);
                window.put(leftChar, window.get(leftChar) - 1);
                if (tMap.containsKey(leftChar) && window.get(leftChar) < tMap.get(leftChar)) have--;
                l++;
            }
        }
        return resLen == Integer.MAX_VALUE ? "" : s.substring(res[0], res[1] + 1);
    }
}`,
      cpp: `class Solution {
public:
    string minWindow(string s, string t) {
        unordered_map<char, int> tMap, window;
        for (char c : t) tMap[c]++;
        int have = 0, need = tMap.size();
        int l = 0, resLen = INT_MAX, start = 0;
        for (int r = 0; r < s.size(); r++) {
            char c = s[r];
            window[c]++;
            if (tMap.count(c) && window[c] == tMap[c]) have++;
            while (have == need) {
                if (r - l + 1 < resLen) {
                    resLen = r - l + 1;
                    start = l;
                }
                window[s[l]]--;
                if (tMap.count(s[l]) && window[s[l]] < tMap[s[l]]) have--;
                l++;
            }
        }
        return resLen == INT_MAX ? "" : s.substr(start, resLen);
    }
};`,
    },
    hints: ['Track match conditions using `have` and `need` counts. Expand with right, contract with left once all characters match.'],
    editorial: `Sliding window with frequency counters. Expand right until window contains all required characters, then contract left to minimize length. Time: O(M + N), Space: O(K).`,
    expectedTimeComplexity: 'O(M + N)',
    expectedSpaceComplexity: 'O(K)',
  },
  {
    problemNumber: 24,
    title: 'Permutation in String',
    slug: 'permutation-in-string',
    description: `Given two strings \`s1\` and \`s2\`, return \`true\` if \`s2\` contains a permutation of \`s1\`, or \`false\` otherwise.

In other words, return \`true\` if one of \`s1\`'s permutations is the **substring** of \`s2\`.`,
    difficulty: 'Medium',
    pattern: 'sliding-window',
    topicTags: ['Hash Table', 'Two Pointers', 'String', 'Sliding Window'],
    companyTags: ['Microsoft', 'Amazon', 'Meta'],
    inputFormat: 's1 = "ab", s2 = "eidbaooo"',
    outputFormat: 'true',
    constraints: `• 1 <= s1.length, s2.length <= 10^4
• s1 and s2 consist of lowercase English letters.`,
    examples: [
      { input: 's1 = "ab", s2 = "eidbaooo"', output: 'true', explanation: 's2 contains "ba" which is a permutation of s1.' },
    ],
    testCases: [
      { input: '"ab"\n"eidbaooo"', expectedOutput: 'true', isHidden: false },
      { input: '"ab"\n"eidboaoo"', expectedOutput: 'false', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def checkInclusion(self, s1: str, s2: str) -> bool:
        pass`,
      javascript: `function checkInclusion(s1, s2) {
    // Write code here
}`,
      java: `class Solution {
    public boolean checkInclusion(String s1, String s2) {
        return false;
    }
}`,
      cpp: `class Solution {
public:
    bool checkInclusion(string s1, string s2) {
        return false;
    }
};`,
    },
    solutionCode: {
      python: `class Solution:
    def checkInclusion(self, s1: str, s2: str) -> bool:
        if len(s1) > len(s2): return False
        c1, c2 = [0] * 26, [0] * 26
        for i in range(len(s1)):
            c1[ord(s1[i]) - 97] += 1
            c2[ord(s2[i]) - 97] += 1
        if c1 == c2: return True
        for i in range(len(s1), len(s2)):
            c2[ord(s2[i]) - 97] += 1
            c2[ord(s2[i - len(s1)]) - 97] -= 1
            if c1 == c2: return True
        return False`,
      javascript: `function checkInclusion(s1, s2) {
    if (s1.length > s2.length) return false;
    const c1 = new Array(26).fill(0), c2 = new Array(26).fill(0);
    for (let i = 0; i < s1.length; i++) {
        c1[s1.charCodeAt(i) - 97]++;
        c2[s2.charCodeAt(i) - 97]++;
    }
    const match = () => c1.every((v, i) => v === c2[i]);
    if (match()) return true;
    for (let i = s1.length; i < s2.length; i++) {
        c2[s2.charCodeAt(i) - 97]++;
        c2[s2.charCodeAt(i - s1.length) - 97]--;
        if (match()) return true;
    }
    return false;
}`,
      java: `class Solution {
    public boolean checkInclusion(String s1, String s2) {
        if (s1.length() > s2.length()) return false;
        int[] c1 = new int[26], c2 = new int[26];
        for (int i = 0; i < s1.length(); i++) {
            c1[s1.charAt(i) - 'a']++;
            c2[s2.charAt(i) - 'a']++;
        }
        if (java.util.Arrays.equals(c1, c2)) return true;
        for (int i = s1.length(); i < s2.length(); i++) {
            c2[s2.charAt(i) - 'a']++;
            c2[s2.charAt(i - s1.length()) - 'a']--;
            if (java.util.Arrays.equals(c1, c2)) return true;
        }
        return false;
    }
}`,
      cpp: `class Solution {
public:
    bool checkInclusion(string s1, string s2) {
        if (s1.size() > s2.size()) return false;
        vector<int> c1(26, 0), c2(26, 0);
        for (int i = 0; i < s1.size(); i++) {
            c1[s1[i] - 'a']++;
            c2[s2[i] - 'a']++;
        }
        if (c1 == c2) return true;
        for (int i = s1.size(); i < s2.size(); i++) {
            c2[s2[i] - 'a']++;
            c2[s2[i - s1.size()] - 'a']--;
            if (c1 == c2) return true;
        }
        return false;
    }
};`,
    },
    hints: ['Fixed size sliding window of length len(s1). Check if frequency counts match.'],
    editorial: `Fixed sliding window of size s1.length comparing character counts in O(N) time with O(1) space.`,
    expectedTimeComplexity: 'O(N)',
    expectedSpaceComplexity: 'O(1)',
  },
  {
    problemNumber: 25,
    title: 'Fruit Into Baskets',
    slug: 'fruit-into-baskets',
    description: `You are visiting a farm that has a single row of fruit trees arranged from left to right. The trees are represented by an integer array \`fruits\` where \`fruits[i]\` is the **type** of fruit the \`i\`-th tree produces.

You have **two** baskets, and each basket can only hold a **single type** of fruit. There is no limit on the amount of fruit each basket can hold.

Starting from any tree, pick exactly one fruit from every tree while moving to the right until you reach a tree with fruit that cannot fit in your baskets.

Return *the maximum number of fruits you can pick*.`,
    difficulty: 'Medium',
    pattern: 'sliding-window',
    topicTags: ['Array', 'Hash Table', 'Sliding Window'],
    companyTags: ['Google', 'Amazon'],
    inputFormat: 'fruits = [1,2,1]',
    outputFormat: '3',
    constraints: `• 1 <= fruits.length <= 10^5
• 0 <= fruits[i] < fruits.length`,
    examples: [
      { input: 'fruits = [1,2,1]', output: '3', explanation: 'We can pick from all 3 trees.' },
      { input: 'fruits = [0,1,2,2]', output: '3', explanation: 'We can pick [1,2,2].' },
    ],
    testCases: [
      { input: '[1,2,1]', expectedOutput: '3', isHidden: false },
      { input: '[0,1,2,2]', expectedOutput: '3', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def totalFruit(self, fruits: list[int]) -> int:
        pass`,
      javascript: `function totalFruit(fruits) {
    // Write code here
}`,
      java: `class Solution {
    public int totalFruit(int[] fruits) {
        return 0;
    }
}`,
      cpp: `class Solution {
public:
    int totalFruit(vector<int>& fruits) {
        return 0;
    }
};`,
    },
    solutionCode: {
      python: `class Solution:
    def totalFruit(self, fruits: list[int]) -> int:
        count = {}
        l = 0
        max_picked = 0
        for r, f in enumerate(fruits):
            count[f] = count.get(f, 0) + 1
            while len(count) > 2:
                count[fruits[l]] -= 1
                if count[fruits[l]] == 0:
                    del count[fruits[l]]
                l += 1
            max_picked = max(max_picked, r - l + 1)
        return max_picked`,
      javascript: `function totalFruit(fruits) {
    const map = new Map();
    let l = 0, maxPicked = 0;
    for (let r = 0; r < fruits.length; r++) {
        map.set(fruits[r], (map.get(fruits[r]) || 0) + 1);
        while (map.size > 2) {
            map.set(fruits[l], map.get(fruits[l]) - 1);
            if (map.get(fruits[l]) === 0) map.delete(fruits[l]);
            l++;
        }
        maxPicked = Math.max(maxPicked, r - l + 1);
    }
    return maxPicked;
}`,
      java: `import java.util.HashMap;
class Solution {
    public int totalFruit(int[] fruits) {
        HashMap<Integer, Integer> map = new HashMap<>();
        int l = 0, maxPicked = 0;
        for (int r = 0; r < fruits.length; r++) {
            map.put(fruits[r], map.getOrDefault(fruits[r], 0) + 1);
            while (map.size() > 2) {
                map.put(fruits[l], map.get(fruits[l]) - 1);
                if (map.get(fruits[l]) == 0) map.remove(fruits[l]);
                l++;
            }
            maxPicked = Math.max(maxPicked, r - l + 1);
        }
        return maxPicked;
    }
}`,
      cpp: `class Solution {
public:
    int totalFruit(vector<int>& fruits) {
        unordered_map<int, int> count;
        int l = 0, maxPicked = 0;
        for (int r = 0; r < fruits.size(); r++) {
            count[fruits[r]]++;
            while (count.size() > 2) {
                if (--count[fruits[l]] == 0) count.erase(fruits[l]);
                l++;
            }
            maxPicked = max(maxPicked, r - l + 1);
        }
        return maxPicked;
    }
};`,
    },
    hints: ['Find the longest contiguous subarray with at most 2 distinct integers.'],
    editorial: `Sliding window with map tracking fruit types. Shrink window when distinct fruit count exceeds 2. Time: O(N), Space: O(1).`,
    expectedTimeComplexity: 'O(N)',
    expectedSpaceComplexity: 'O(1)',
  },
  {
    problemNumber: 26,
    title: 'Longest Repeating Character Replacement',
    slug: 'longest-repeating-character-replacement',
    description: `You are given a string \`s\` and an integer \`k\`. You can choose any character of the string and change it to any other uppercase English character. You can perform this operation at most \`k\` times.

Return *the length of the longest substring containing the same letter you can get after performing the above operations*.`,
    difficulty: 'Medium',
    pattern: 'sliding-window',
    topicTags: ['Hash Table', 'String', 'Sliding Window'],
    companyTags: ['Amazon', 'Google', 'Uber'],
    inputFormat: 's = "ABAB", k = 2',
    outputFormat: '4',
    constraints: `• 1 <= s.length <= 10^5
• 0 <= k <= s.length`,
    examples: [
      { input: 's = "ABAB", k = 2', output: '4', explanation: 'Replace two "A"s with two "B"s or vice versa.' },
    ],
    testCases: [
      { input: '"ABAB"\n2', expectedOutput: '4', isHidden: false },
      { input: '"AABABBA"\n1', expectedOutput: '4', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def characterReplacement(self, s: str, k: int) -> int:
        pass`,
      javascript: `function characterReplacement(s, k) {
    // Write code here
}`,
      java: `class Solution {
    public int characterReplacement(String s, int k) {
        return 0;
    }
}`,
      cpp: `class Solution {
public:
    int characterReplacement(string s, int k) {
        return 0;
    }
};`,
    },
    solutionCode: {
      python: `class Solution:
    def characterReplacement(self, s: str, k: int) -> int:
        counts = {}
        max_f = 0
        l = 0
        for r, c in enumerate(s):
            counts[c] = counts.get(c, 0) + 1
            max_f = max(max_f, counts[c])
            if (r - l + 1) - max_f > k:
                counts[s[l]] -= 1
                l += 1
        return len(s) - l`,
      javascript: `function characterReplacement(s, k) {
    const counts = new Array(26).fill(0);
    let maxF = 0, l = 0;
    for (let r = 0; r < s.length; r++) {
        counts[s.charCodeAt(r) - 65]++;
        maxF = Math.max(maxF, counts[s.charCodeAt(r) - 65]);
        if ((r - l + 1) - maxF > k) {
            counts[s.charCodeAt(l) - 65]--;
            l++;
        }
    }
    return s.length - l;
}`,
      java: `class Solution {
    public int characterReplacement(String s, int k) {
        int[] count = new int[26];
        int maxF = 0, l = 0;
        for (int r = 0; r < s.length(); r++) {
            maxF = Math.max(maxF, ++count[s.charAt(r) - 'A']);
            if ((r - l + 1) - maxF > k) {
                count[s.charAt(l) - 'A']--;
                l++;
            }
        }
        return s.length() - l;
    }
}`,
      cpp: `class Solution {
public:
    int characterReplacement(string s, int k) {
        vector<int> count(26, 0);
        int maxF = 0, l = 0;
        for (int r = 0; r < s.size(); r++) {
            maxF = max(maxF, ++count[s[r] - 'A']);
            if ((r - l + 1) - maxF > k) {
                count[s[l] - 'A']--;
                l++;
            }
        }
        return s.size() - l;
    }
};`,
    },
    hints: ['A window is valid if `window_length - max_frequency <= k`.'],
    editorial: `Sliding window condition: Number of characters to replace is \`window_length - max_frequency\`. If this exceeds \`k\`, slide the left pointer. Time: O(N), Space: O(1).`,
    expectedTimeComplexity: 'O(N)',
    expectedSpaceComplexity: 'O(1)',
  },

  // 27-32: Binary Search
  {
    problemNumber: 27,
    title: 'Binary Search',
    slug: 'binary-search',
    description: `Given an array of integers \`nums\` which is sorted in ascending order, and an integer \`target\`, write a function to search \`target\` in \`nums\`. If \`target\` exists, then return its index. Otherwise, return \`-1\`.

You must write an algorithm with \`O(log n)\` runtime complexity.`,
    difficulty: 'Easy',
    pattern: 'binary-search',
    topicTags: ['Array', 'Binary Search'],
    companyTags: ['Microsoft', 'Amazon', 'Google', 'Apple', 'TCS', 'Infosys', 'Wipro', 'Accenture'],
    inputFormat: 'nums = [-1,0,3,5,9,12], target = 9',
    outputFormat: '4',
    constraints: `• 1 <= nums.length <= 10^4
• -10^4 < nums[i], target < 10^4
• All the integers in nums are unique.
• nums is sorted in ascending order.`,
    examples: [
      { input: 'nums = [-1,0,3,5,9,12], target = 9', output: '4', explanation: '9 exists in nums and its index is 4.' },
    ],
    testCases: [
      { input: '[-1,0,3,5,9,12]\n9', expectedOutput: '4', isHidden: false },
      { input: '[-1,0,3,5,9,12]\n2', expectedOutput: '-1', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def search(self, nums: list[int], target: int) -> int:
        pass`,
      javascript: `function search(nums, target) {
    // Write code here
}`,
      java: `class Solution {
    public int search(int[] nums, int target) {
        return -1;
    }
}`,
      cpp: `class Solution {
public:
    int search(vector<int>& nums, int target) {
        return -1;
    }
};`,
    },
    solutionCode: {
      python: `class Solution:
    def search(self, nums: list[int], target: int) -> int:
        l, r = 0, len(nums) - 1
        while l <= r:
            mid = l + (r - l) // 2
            if nums[mid] == target: return mid
            elif nums[mid] < target: l = mid + 1
            else: r = mid - 1
        return -1`,
      javascript: `function search(nums, target) {
    let l = 0, r = nums.length - 1;
    while (l <= r) {
        const mid = Math.floor(l + (r - l) / 2);
        if (nums[mid] === target) return mid;
        else if (nums[mid] < target) l = mid + 1;
        else r = mid - 1;
    }
    return -1;
}`,
      java: `class Solution {
    public int search(int[] nums, int target) {
        int l = 0, r = nums.length - 1;
        while (l <= r) {
            int mid = l + (r - l) / 2;
            if (nums[mid] == target) return mid;
            else if (nums[mid] < target) l = mid + 1;
            else r = mid - 1;
        }
        return -1;
    }
}`,
      cpp: `class Solution {
public:
    int search(vector<int>& nums, int target) {
        int l = 0, r = nums.size() - 1;
        while (l <= r) {
            int mid = l + (r - l) / 2;
            if (nums[mid] == target) return mid;
            else if (nums[mid] < target) l = mid + 1;
            else r = mid - 1;
        }
        return -1;
    }
};`,
    },
    hints: ['Calculate mid point, compare with target, and cut search space in half.'],
    editorial: `Classic logarithmic binary search dividing the search space by 2 each step. Time: O(log N), Space: O(1).`,
    expectedTimeComplexity: 'O(log N)',
    expectedSpaceComplexity: 'O(1)',
  },
  {
    problemNumber: 28,
    title: 'Search Insert Position',
    slug: 'search-insert-position',
    description: `Given a sorted array of distinct integers and a target value, return the index if the target is found. If not, return the index where it would be if it were inserted in order.

You must write an algorithm with \`O(log n)\` runtime complexity.`,
    difficulty: 'Easy',
    pattern: 'binary-search',
    topicTags: ['Array', 'Binary Search'],
    companyTags: ['Google', 'Amazon', 'Apple', 'TCS', 'Infosys'],
    inputFormat: 'nums = [1,3,5,6], target = 5',
    outputFormat: '2',
    constraints: `• 1 <= nums.length <= 10^4
• -10^4 <= nums[i], target <= 10^4`,
    examples: [
      { input: 'nums = [1,3,5,6], target = 5', output: '2', explanation: 'Found at index 2.' },
      { input: 'nums = [1,3,5,6], target = 2', output: '1', explanation: '2 would be inserted at index 1.' },
    ],
    testCases: [
      { input: '[1,3,5,6]\n5', expectedOutput: '2', isHidden: false },
      { input: '[1,3,5,6]\n2', expectedOutput: '1', isHidden: false },
      { input: '[1,3,5,6]\n7', expectedOutput: '4', isHidden: true },
    ],
    starterCode: {
      python: `class Solution:
    def searchInsert(self, nums: list[int], target: int) -> int:
        pass`,
      javascript: `function searchInsert(nums, target) {
    // Write code here
}`,
      java: `class Solution {
    public int searchInsert(int[] nums, int target) {
        return 0;
    }
}`,
      cpp: `class Solution {
public:
    int searchInsert(vector<int>& nums, int target) {
        return 0;
    }
};`,
    },
    solutionCode: {
      python: `class Solution:
    def searchInsert(self, nums: list[int], target: int) -> int:
        l, r = 0, len(nums) - 1
        while l <= r:
            mid = l + (r - l) // 2
            if nums[mid] == target: return mid
            elif nums[mid] < target: l = mid + 1
            else: r = mid - 1
        return l`,
      javascript: `function searchInsert(nums, target) {
    let l = 0, r = nums.length - 1;
    while (l <= r) {
        const mid = Math.floor(l + (r - l) / 2);
        if (nums[mid] === target) return mid;
        else if (nums[mid] < target) l = mid + 1;
        else r = mid - 1;
    }
    return l;
}`,
      java: `class Solution {
    public int searchInsert(int[] nums, int target) {
        int l = 0, r = nums.length - 1;
        while (l <= r) {
            int mid = l + (r - l) / 2;
            if (nums[mid] == target) return mid;
            else if (nums[mid] < target) l = mid + 1;
            else r = mid - 1;
        }
        return l;
    }
}`,
      cpp: `class Solution {
public:
    int searchInsert(vector<int>& nums, int target) {
        int l = 0, r = nums.size() - 1;
        while (l <= r) {
            int mid = l + (r - l) / 2;
            if (nums[mid] == target) return mid;
            else if (nums[mid] < target) l = mid + 1;
            else r = mid - 1;
        }
        return l;
    }
};`,
    },
    hints: ['If target is not found when loop terminates, `l` points to the exact insertion index.'],
    editorial: `When binary search terminates without finding the exact value, \`left\` naturally points to the smallest index greater than target, which is the correct insertion index.`,
    expectedTimeComplexity: 'O(log N)',
    expectedSpaceComplexity: 'O(1)',
  },
  {
    problemNumber: 29,
    title: 'Find Minimum in Rotated Sorted Array',
    slug: 'find-minimum-in-rotated-sorted-array',
    description: `Suppose an array of length \`n\` sorted in ascending order is **rotated** between \`1\` and \`n\` times.

Given the sorted rotated array \`nums\` of **unique** elements, return *the minimum element of this array*.

You must write an algorithm that runs in \`O(log n)\` time.`,
    difficulty: 'Medium',
    pattern: 'binary-search',
    topicTags: ['Array', 'Binary Search'],
    companyTags: ['Microsoft', 'Amazon', 'Meta', 'Flipkart'],
    inputFormat: 'nums = [3,4,5,1,2]',
    outputFormat: '1',
    constraints: `• n == nums.length
• 1 <= n <= 5000
• All the integers of nums are unique.`,
    examples: [
      { input: 'nums = [3,4,5,1,2]', output: '1', explanation: 'Original was [1,2,3,4,5] rotated 3 times.' },
    ],
    testCases: [
      { input: '[3,4,5,1,2]', expectedOutput: '1', isHidden: false },
      { input: '[4,5,6,7,0,1,2]', expectedOutput: '0', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def findMin(self, nums: list[int]) -> int:
        pass`,
      javascript: `function findMin(nums) {
    // Write code here
}`,
      java: `class Solution {
    public int findMin(int[] nums) {
        return 0;
    }
}`,
      cpp: `class Solution {
public:
    int findMin(vector<int>& nums) {
        return 0;
    }
};`,
    },
    solutionCode: {
      python: `class Solution:
    def findMin(self, nums: list[int]) -> int:
        l, r = 0, len(nums) - 1
        while l < r:
            mid = l + (r - l) // 2
            if nums[mid] > nums[r]:
                l = mid + 1
            else:
                r = mid
        return nums[l]`,
      javascript: `function findMin(nums) {
    let l = 0, r = nums.length - 1;
    while (l < r) {
        const mid = Math.floor(l + (r - l) / 2);
        if (nums[mid] > nums[r]) l = mid + 1;
        else r = mid;
    }
    return nums[l];
}`,
      java: `class Solution {
    public int findMin(int[] nums) {
        int l = 0, r = nums.length - 1;
        while (l < r) {
            int mid = l + (r - l) / 2;
            if (nums[mid] > nums[r]) l = mid + 1;
            else r = mid;
        }
        return nums[l];
    }
}`,
      cpp: `class Solution {
public:
    int findMin(vector<int>& nums) {
        int l = 0, r = nums.size() - 1;
        while (l < r) {
            int mid = l + (r - l) / 2;
            if (nums[mid] > nums[r]) l = mid + 1;
            else r = mid;
        }
        return nums[l];
    }
};`,
    },
    hints: ['Compare `nums[mid]` with `nums[r]`. If `nums[mid] > nums[r]`, the inflection point is in the right half.'],
    editorial: `Binary search compares \`nums[mid]\` with \`nums[right]\`. If \`mid\` element is greater than \`right\`, the minimum must lie strictly to the right (\`left = mid + 1\`). Otherwise, it lies at or to the left of \`mid\` (\`right = mid\`). Time: O(log N).`,
    expectedTimeComplexity: 'O(log N)',
    expectedSpaceComplexity: 'O(1)',
  },
  {
    problemNumber: 30,
    title: 'Search in Rotated Sorted Array',
    slug: 'search-in-rotated-sorted-array',
    description: `There is an integer array \`nums\` sorted in ascending order (with **distinct** values).

Prior to being passed to your function, \`nums\` is **possibly rotated** at an unknown pivot index.

Given the array \`nums\` after the possible rotation and an integer \`target\`, return *the index of* \`target\` *if it is in* \`nums\`, *or* \`-1\` *if it is not in* \`nums\`.

You must write an algorithm with \`O(log n)\` runtime complexity.`,
    difficulty: 'Medium',
    pattern: 'binary-search',
    topicTags: ['Array', 'Binary Search'],
    companyTags: ['Amazon', 'Google', 'Meta', 'Microsoft', 'Bloomberg', 'Flipkart'],
    inputFormat: 'nums = [4,5,6,7,0,1,2], target = 0',
    outputFormat: '4',
    constraints: `• 1 <= nums.length <= 5000
• All values of nums are unique.`,
    examples: [
      { input: 'nums = [4,5,6,7,0,1,2], target = 0', output: '4', explanation: '0 is at index 4.' },
      { input: 'nums = [4,5,6,7,0,1,2], target = 3', output: '-1', explanation: '3 is not in array.' },
    ],
    testCases: [
      { input: '[4,5,6,7,0,1,2]\n0', expectedOutput: '4', isHidden: false },
      { input: '[4,5,6,7,0,1,2]\n3', expectedOutput: '-1', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def search(self, nums: list[int], target: int) -> int:
        pass`,
      javascript: `function search(nums, target) {
    // Write code here
}`,
      java: `class Solution {
    public int search(int[] nums, int target) {
        return -1;
    }
}`,
      cpp: `class Solution {
public:
    int search(vector<int>& nums, int target) {
        return -1;
    }
};`,
    },
    solutionCode: {
      python: `class Solution:
    def search(self, nums: list[int], target: int) -> int:
        l, r = 0, len(nums) - 1
        while l <= r:
            mid = l + (r - l) // 2
            if nums[mid] == target: return mid
            # Left half is sorted
            if nums[l] <= nums[mid]:
                if nums[l] <= target < nums[mid]:
                    r = mid - 1
                else:
                    l = mid + 1
            else: # Right half is sorted
                if nums[mid] < target <= nums[r]:
                    l = mid + 1
                else:
                    r = mid - 1
        return -1`,
      javascript: `function search(nums, target) {
    let l = 0, r = nums.length - 1;
    while (l <= r) {
        const mid = Math.floor(l + (r - l) / 2);
        if (nums[mid] === target) return mid;
        if (nums[l] <= nums[mid]) {
            if (nums[l] <= target && target < nums[mid]) r = mid - 1;
            else l = mid + 1;
        } else {
            if (nums[mid] < target && target <= nums[r]) l = mid + 1;
            else r = mid - 1;
        }
    }
    return -1;
}`,
      java: `class Solution {
    public int search(int[] nums, int target) {
        int l = 0, r = nums.length - 1;
        while (l <= r) {
            int mid = l + (r - l) / 2;
            if (nums[mid] == target) return mid;
            if (nums[l] <= nums[mid]) {
                if (nums[l] <= target && target < nums[mid]) r = mid - 1;
                else l = mid + 1;
            } else {
                if (nums[mid] < target && target <= nums[r]) l = mid + 1;
                else r = mid - 1;
            }
        }
        return -1;
    }
}`,
      cpp: `class Solution {
public:
    int search(vector<int>& nums, int target) {
        int l = 0, r = nums.size() - 1;
        while (l <= r) {
            int mid = l + (r - l) / 2;
            if (nums[mid] == target) return mid;
            if (nums[l] <= nums[mid]) {
                if (nums[l] <= target && target < nums[mid]) r = mid - 1;
                else l = mid + 1;
            } else {
                if (nums[mid] < target && target <= nums[r]) l = mid + 1;
                else r = mid - 1;
            }
        }
        return -1;
    }
};`,
    },
    hints: ['One half of the rotated array is always strictly sorted. Identify which half is sorted to decide where to search.'],
    editorial: `At mid, at least one half of the array is sorted. If target falls within the sorted range, narrow the search to that half; otherwise search the other half. Time: O(log N).`,
    expectedTimeComplexity: 'O(log N)',
    expectedSpaceComplexity: 'O(1)',
  },
  {
    problemNumber: 31,
    title: 'Find Peak Element',
    slug: 'find-peak-element',
    description: `A peak element is an element that is strictly greater than its neighbors.

Given a **0-indexed** integer array \`nums\`, find a peak element, and return its index. If the array contains multiple peaks, return the index to **any of the peaks**.

You may imagine that \`nums[-1] = nums[n] = -inf\`.

You must write an algorithm that runs in \`O(log n)\` time.`,
    difficulty: 'Medium',
    pattern: 'binary-search',
    topicTags: ['Array', 'Binary Search'],
    companyTags: ['Meta', 'Amazon', 'Google'],
    inputFormat: 'nums = [1,2,3,1]',
    outputFormat: '2',
    constraints: `• 1 <= nums.length <= 1000
• -2^31 <= nums[i] <= 2^31 - 1
• nums[i] != nums[i + 1] for all valid i.`,
    examples: [
      { input: 'nums = [1,2,3,1]', output: '2', explanation: '3 is a peak element and its index is 2.' },
    ],
    testCases: [
      { input: '[1,2,3,1]', expectedOutput: '2', isHidden: false },
      { input: '[1,2,1,3,5,6,4]', expectedOutput: '5', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def findPeakElement(self, nums: list[int]) -> int:
        pass`,
      javascript: `function findPeakElement(nums) {
    // Write code here
}`,
      java: `class Solution {
    public int findPeakElement(int[] nums) {
        return 0;
    }
}`,
      cpp: `class Solution {
public:
    int findPeakElement(vector<int>& nums) {
        return 0;
    }
};`,
    },
    solutionCode: {
      python: `class Solution:
    def findPeakElement(self, nums: list[int]) -> int:
        l, r = 0, len(nums) - 1
        while l < r:
            mid = l + (r - l) // 2
            if nums[mid] < nums[mid + 1]:
                l = mid + 1
            else:
                r = mid
        return l`,
      javascript: `function findPeakElement(nums) {
    let l = 0, r = nums.length - 1;
    while (l < r) {
        const mid = Math.floor(l + (r - l) / 2);
        if (nums[mid] < nums[mid + 1]) l = mid + 1;
        else r = mid;
    }
    return l;
}`,
      java: `class Solution {
    public int findPeakElement(int[] nums) {
        int l = 0, r = nums.length - 1;
        while (l < r) {
            int mid = l + (r - l) / 2;
            if (nums[mid] < nums[mid + 1]) l = mid + 1;
            else r = mid;
        }
        return l;
    }
}`,
      cpp: `class Solution {
public:
    int findPeakElement(vector<int>& nums) {
        int l = 0, r = nums.size() - 1;
        while (l < r) {
            int mid = l + (r - l) / 2;
            if (nums[mid] < nums[mid + 1]) l = mid + 1;
            else r = mid;
        }
        return l;
    }
};`,
    },
    hints: ['If `nums[mid] < nums[mid + 1]`, a peak must exist on the upward slope to the right.'],
    editorial: `Follow the gradient uphill: If \`nums[mid] < nums[mid+1]\`, moving right guarantees finding a local peak because edges are \`-inf\`. Time: O(log N).`,
    expectedTimeComplexity: 'O(log N)',
    expectedSpaceComplexity: 'O(1)',
  },
  {
    problemNumber: 32,
    title: 'Koko Eating Bananas',
    slug: 'koko-eating-bananas',
    description: `Koko loves to eat bananas. There are \`n\` piles of bananas, the \`i\`-th pile has \`piles[i]\` bananas. The guards have gone and will come back in \`h\` hours.

Koko can decide her bananas-per-hour eating speed of \`k\`. Each hour, she chooses some pile of bananas and eats \`k\` bananas from that pile. If the pile has less than \`k\` bananas, she eats all of them instead and will not eat any more bananas during this hour.

Return *the minimum integer* \`k\` *such that she can eat all the bananas within* \`h\` *hours*.`,
    difficulty: 'Medium',
    pattern: 'binary-search',
    topicTags: ['Array', 'Binary Search'],
    companyTags: ['Google', 'Amazon', 'Meta'],
    inputFormat: 'piles = [3,6,7,11], h = 8',
    outputFormat: '4',
    constraints: `• 1 <= piles.length <= 10^4
• piles.length <= h <= 10^9
• 1 <= piles[i] <= 10^9`,
    examples: [
      { input: 'piles = [3,6,7,11], h = 8', output: '4', explanation: 'At speed 4, Koko finishes in 1+2+2+3 = 8 hours.' },
    ],
    testCases: [
      { input: '[3,6,7,11]\n8', expectedOutput: '4', isHidden: false },
      { input: '[30,11,23,4,20]\n5', expectedOutput: '30', isHidden: false },
      { input: '[30,11,23,4,20]\n6', expectedOutput: '23', isHidden: true },
    ],
    starterCode: {
      python: `class Solution:
    def minEatingSpeed(self, piles: list[int], h: int) -> int:
        pass`,
      javascript: `function minEatingSpeed(piles, h) {
    // Write code here
}`,
      java: `class Solution {
    public int minEatingSpeed(int[] piles, int h) {
        return 0;
    }
}`,
      cpp: `class Solution {
public:
    int minEatingSpeed(vector<int>& piles, int h) {
        return 0;
    }
};`,
    },
    solutionCode: {
      python: `import math
class Solution:
    def minEatingSpeed(self, piles: list[int], h: int) -> int:
        l, r = 1, max(piles)
        res = r
        while l <= r:
            k = l + (r - l) // 2
            total_hours = sum(math.ceil(p / k) for p in piles)
            if total_hours <= h:
                res = k
                r = k - 1
            else:
                l = k + 1
        return res`,
      javascript: `function minEatingSpeed(piles, h) {
    let l = 1, r = Math.max(...piles);
    let res = r;
    while (l <= r) {
        const k = Math.floor(l + (r - l) / 2);
        let hours = 0;
        for (const p of piles) hours += Math.ceil(p / k);
        if (hours <= h) {
            res = k;
            r = k - 1;
        } else {
            l = k + 1;
        }
    }
    return res;
}`,
      java: `class Solution {
    public int minEatingSpeed(int[] piles, int h) {
        int l = 1, r = 1000000000;
        for (int p : piles) r = Math.max(r, p);
        int res = r;
        while (l <= r) {
            int k = l + (r - l) / 2;
            long hours = 0;
            for (int p : piles) hours += (p + k - 1) / k;
            if (hours <= h) {
                res = k;
                r = k - 1;
            } else {
                l = k + 1;
            }
        }
        return res;
    }
}`,
      cpp: `class Solution {
public:
    int minEatingSpeed(vector<int>& piles, int h) {
        int l = 1, r = *max_element(piles.begin(), piles.end());
        int res = r;
        while (l <= r) {
            int k = l + (r - l) / 2;
            long long hours = 0;
            for (int p : piles) hours += (p + k - 1) / k;
            if (hours <= h) {
                res = k;
                r = k - 1;
            } else {
                l = k + 1;
            }
        }
        return res;
    }
};`,
    },
    hints: ['Binary search on the answer space `[1, max(piles)]`. Calculate total hours needed for speed `k`.'],
    editorial: `Binary Search on Answer. Since speed monotonicly decreases hours taken, test speeds between 1 and max(piles) in O(N log(max(P))) time.`,
    expectedTimeComplexity: 'O(N log(max(P)))',
    expectedSpaceComplexity: 'O(1)',
  },

  // 33-38: Hashing
  {
    problemNumber: 33,
    title: 'Group Anagrams',
    slug: 'group-anagrams',
    description: `Given an array of strings \`strs\`, group **the anagrams** together. You can return the answer in **any order**.`,
    difficulty: 'Medium',
    pattern: 'hashing',
    topicTags: ['Array', 'Hash Table', 'String', 'Sorting'],
    companyTags: ['Amazon', 'Microsoft', 'Google', 'Apple', 'Meta', 'Zoho'],
    inputFormat: 'strs = ["eat","tea","tan","ate","nat","bat"]',
    outputFormat: '[["bat"],["nat","tan"],["ate","eat","tea"]]',
    constraints: `• 1 <= strs.length <= 10^4
• 0 <= strs[i].length <= 100`,
    examples: [
      { input: 'strs = ["eat","tea","tan","ate","nat","bat"]', output: '[["bat"],["nat","tan"],["ate","eat","tea"]]', explanation: 'Grouped by matching anagram characters.' },
    ],
    testCases: [
      { input: '["eat","tea","tan","ate","nat","bat"]', expectedOutput: '[["eat","tea","ate"],["tan","nat"],["bat"]]', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def groupAnagrams(self, strs: list[str]) -> list[list[str]]:
        pass`,
      javascript: `function groupAnagrams(strs) {
    // Write code here
}`,
      java: `class Solution {
    public List<List<String>> groupAnagrams(String[] strs) {
        return new ArrayList<>();
    }
}`,
      cpp: `class Solution {
public:
    vector<vector<string>> groupAnagrams(vector<string>& strs) {
        return {};
    }
};`,
    },
    solutionCode: {
      python: `class Solution:
    def groupAnagrams(self, strs: list[str]) -> list[list[str]]:
        from collections import defaultdict
        groups = defaultdict(list)
        for s in strs:
            key = ''.join(sorted(s))
            groups[key].append(s)
        return list(groups.values())`,
      javascript: `function groupAnagrams(strs) {
    const map = new Map();
    for (const s of strs) {
        const key = s.split('').sort().join('');
        if (!map.has(key)) map.set(key, []);
        map.get(key).push(s);
    }
    return Array.from(map.values());
}`,
      java: `import java.util.*;
class Solution {
    public List<List<String>> groupAnagrams(String[] strs) {
        Map<String, List<String>> map = new HashMap<>();
        for (String s : strs) {
            char[] ca = s.toCharArray();
            Arrays.sort(ca);
            String key = String.valueOf(ca);
            map.putIfAbsent(key, new ArrayList<>());
            map.get(key).add(s);
        }
        return new ArrayList<>(map.values());
    }
}`,
      cpp: `class Solution {
public:
    vector<vector<string>> groupAnagrams(vector<string>& strs) {
        unordered_map<string, vector<string>> map;
        for (string s : strs) {
            string key = s;
            sort(key.begin(), key.end());
            map[key].push_back(s);
        }
        vector<vector<string>> res;
        for (auto& pair : map) res.push_back(pair.second);
        return res;
    }
};`,
    },
    hints: ['Sort each string or count 26 character frequencies to form a canonical hash map key.'],
    editorial: `Hash Table grouping where the canonical key is the sorted string representation. Time: O(N * K log K), Space: O(N * K).`,
    expectedTimeComplexity: 'O(N * K log K)',
    expectedSpaceComplexity: 'O(N * K)',
  },
  {
    problemNumber: 34,
    title: 'Top K Frequent Elements',
    slug: 'top-k-frequent-elements',
    description: `Given an integer array \`nums\` and an integer \`k\`, return *the* \`k\` *most frequent elements*. You may return the answer in **any order**.`,
    difficulty: 'Medium',
    pattern: 'hashing',
    topicTags: ['Array', 'Hash Table', 'Divide and Conquer', 'Sorting', 'Heap', 'Bucket Sort'],
    companyTags: ['Amazon', 'Meta', 'Google', 'Flipkart'],
    inputFormat: 'nums = [1,1,1,2,2,3], k = 2',
    outputFormat: '[1,2]',
    constraints: `• 1 <= nums.length <= 10^5
• k is in the range [1, the number of unique elements in the array].`,
    examples: [
      { input: 'nums = [1,1,1,2,2,3], k = 2', output: '[1,2]', explanation: '1 occurs 3 times, 2 occurs 2 times.' },
    ],
    testCases: [
      { input: '[1,1,1,2,2,3]\n2', expectedOutput: '[1,2]', isHidden: false },
      { input: '[1]\n1', expectedOutput: '[1]', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def topKFrequent(self, nums: list[int], k: int) -> list[int]:
        pass`,
      javascript: `function topKFrequent(nums, k) {
    // Write code here
}`,
      java: `class Solution {
    public int[] topKFrequent(int[] nums, int k) {
        return new int[]{};
    }
}`,
      cpp: `class Solution {
public:
    vector<int> topKFrequent(vector<int>& nums, int k) {
        return {};
    }
};`,
    },
    solutionCode: {
      python: `class Solution:
    def topKFrequent(self, nums: list[int], k: int) -> list[int]:
        from collections import Counter
        count = Counter(nums)
        buckets = [[] for _ in range(len(nums) + 1)]
        for n, c in count.items():
            buckets[c].append(n)
        res = []
        for i in range(len(buckets) - 1, 0, -1):
            for n in buckets[i]:
                res.append(n)
                if len(res) == k: return res
        return res`,
      javascript: `function topKFrequent(nums, k) {
    const map = new Map();
    for (const n of nums) map.set(n, (map.get(n) || 0) + 1);
    const buckets = Array.from({ length: nums.length + 1 }, () => []);
    for (const [num, count] of map.entries()) buckets[count].push(num);
    const res = [];
    for (let i = buckets.length - 1; i > 0 && res.length < k; i--) {
        for (const n of buckets[i]) {
            res.push(n);
            if (res.length === k) return res;
        }
    }
    return res;
}`,
      java: `import java.util.*;
class Solution {
    public int[] topKFrequent(int[] nums, int k) {
        Map<Integer, Integer> map = new HashMap<>();
        for (int n : nums) map.put(n, map.getOrDefault(n, 0) + 1);
        List<Integer>[] buckets = new List[nums.length + 1];
        for (int key : map.keySet()) {
            int freq = map.get(key);
            if (buckets[freq] == null) buckets[freq] = new ArrayList<>();
            buckets[freq].add(key);
        }
        int[] res = new int[k];
        int idx = 0;
        for (int i = buckets.length - 1; i >= 0 && idx < k; i--) {
            if (buckets[i] != null) {
                for (int num : buckets[i]) {
                    res[idx++] = num;
                    if (idx == k) return res;
                }
            }
        }
        return res;
    }
}`,
      cpp: `class Solution {
public:
    vector<int> topKFrequent(vector<int>& nums, int k) {
        unordered_map<int, int> count;
        for (int n : nums) count[n]++;
        vector<vector<int>> buckets(nums.size() + 1);
        for (auto& p : count) buckets[p.second].push_back(p.first);
        vector<int> res;
        for (int i = buckets.size() - 1; i > 0 && res.size() < k; i--) {
            for (int n : buckets[i]) {
                res.push_back(n);
                if (res.size() == k) return res;
            }
        }
        return res;
    }
};`,
    },
    hints: ['Bucket Sort: Index of bucket corresponds to frequency of elements.'],
    editorial: `Bucket sort achieves linear O(N) time by placing elements into buckets indexed by their frequencies.`,
    expectedTimeComplexity: 'O(N)',
    expectedSpaceComplexity: 'O(N)',
  },
  {
    problemNumber: 35,
    title: 'Valid Sudoku',
    slug: 'valid-sudoku',
    description: `Determine if a \`9 x 9\` Sudoku board is valid. Only the filled cells need to be validated according to the following rules:

1. Each row must contain the digits \`1-9\` without repetition.
2. Each column must contain the digits \`1-9\` without repetition.
3. Each of the nine \`3 x 3\` sub-boxes of the grid must contain the digits \`1-9\` without repetition.`,
    difficulty: 'Medium',
    pattern: 'hashing',
    topicTags: ['Array', 'Hash Table', 'Matrix'],
    companyTags: ['Amazon', 'Apple', 'Microsoft', 'Zoho'],
    inputFormat: 'board = [["5","3",".",".","7",".",".",".","."],...]',
    outputFormat: 'true',
    constraints: `• board.length == 9, board[i].length == 9`,
    examples: [
      { input: 'board = 9x9 valid board', output: 'true', explanation: 'No duplicate digits in any row, column, or 3x3 box.' },
    ],
    testCases: [
      { input: '[["5","3",".",".","7",".",".",".","."],["6",".",".","1","9","5",".",".","."],[".","9","8",".",".",".",".","6","."],["8",".",".",".","6",".",".",".","3"],["4",".",".","8",".","3",".",".","1"],["7",".",".",".","2",".",".",".","6"],[".","6",".",".",".",".","2","8","."],[".",".",".","4","1","9",".",".","5"],[".",".",".",".","8",".",".","7","9"]]', expectedOutput: 'true', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def isValidSudoku(self, board: list[list[str]]) -> bool:
        pass`,
      javascript: `function isValidSudoku(board) {
    // Write code here
}`,
      java: `class Solution {
    public boolean isValidSudoku(char[][] board) {
        return false;
    }
}`,
      cpp: `class Solution {
public:
    bool isValidSudoku(vector<vector<char>>& board) {
        return false;
    }
};`,
    },
    solutionCode: {
      python: `class Solution:
    def isValidSudoku(self, board: list[list[str]]) -> bool:
        seen = set()
        for r in range(9):
            for c in range(9):
                val = board[r][c]
                if val != '.':
                    row_key = f"{val} in row {r}"
                    col_key = f"{val} in col {c}"
                    box_key = f"{val} in box {r//3}-{c//3}"
                    if row_key in seen or col_key in seen or box_key in seen:
                        return False
                    seen.add(row_key); seen.add(col_key); seen.add(box_key)
        return True`,
      javascript: `function isValidSudoku(board) {
    const seen = new Set();
    for (let r = 0; r < 9; r++) {
        for (let c = 0; c < 9; c++) {
            const v = board[r][c];
            if (v !== '.') {
                const rowKey = \`\${v} in r \${r}\`;
                const colKey = \`\${v} in c \${c}\`;
                const boxKey = \`\${v} in b \${Math.floor(r/3)}-\${Math.floor(c/3)}\`;
                if (seen.has(rowKey) || seen.has(colKey) || seen.has(boxKey)) return false;
                seen.add(rowKey); seen.add(colKey); seen.add(boxKey);
            }
        }
    }
    return true;
}`,
      java: `import java.util.HashSet;
class Solution {
    public boolean isValidSudoku(char[][] board) {
        HashSet<String> seen = new HashSet<>();
        for (int r = 0; r < 9; r++) {
            for (int c = 0; c < 9; c++) {
                char v = board[r][c];
                if (v != '.') {
                    if (!seen.add(v + " in row " + r) ||
                        !seen.add(v + " in col " + c) ||
                        !seen.add(v + " in box " + (r/3) + "-" + (c/3))) {
                        return false;
                    }
                }
            }
        }
        return true;
    }
}`,
      cpp: `class Solution {
public:
    bool isValidSudoku(vector<vector<char>>& board) {
        unordered_set<string> seen;
        for (int r = 0; r < 9; r++) {
            for (int c = 0; c < 9; c++) {
                char v = board[r][c];
                if (v != '.') {
                    string row = string(1, v) + " in r " + to_string(r);
                    string col = string(1, v) + " in c " + to_string(c);
                    string box = string(1, v) + " in b " + to_string(r/3) + "-" + to_string(c/3);
                    if (seen.count(row) || seen.count(col) || seen.count(box)) return false;
                    seen.insert(row); seen.insert(col); seen.insert(box);
                }
            }
        }
        return true;
    }
};`,
    },
    hints: ['Represent entries as distinct hash strings: "val in row r", "val in col c", "val in box r/3-c/3".'],
    editorial: `Encode cell values with row, col, and box identifiers. Insert into a hash set in single pass O(1) time (constant 81 cells).`,
    expectedTimeComplexity: 'O(1)',
    expectedSpaceComplexity: 'O(1)',
  },
  {
    problemNumber: 36,
    title: 'Encode and Decode Strings',
    slug: 'encode-and-decode-strings',
    description: `Design an algorithm to encode a list of strings to a string. The encoded string is then sent over the network and is decoded back to the original list of strings.`,
    difficulty: 'Medium',
    pattern: 'hashing',
    topicTags: ['Array', 'String', 'Design'],
    companyTags: ['Google', 'Meta'],
    inputFormat: 'strs = ["lint","code","love","you"]',
    outputFormat: '["lint","code","love","you"]',
    constraints: `• 1 <= strs.length <= 200`,
    examples: [
      { input: 'strs = ["lint","code","love","you"]', output: '["lint","code","love","you"]', explanation: 'Encoded then decoded identically.' },
    ],
    testCases: [
      { input: '["lint","code","love","you"]', expectedOutput: '["lint","code","love","you"]', isHidden: false },
    ],
    starterCode: {
      python: `class Codec:
    def encode(self, strs: list[str]) -> str:
        pass
    def decode(self, s: str) -> list[str]:
        pass`,
      javascript: `class Codec {
    encode(strs) {}
    decode(s) {}
}`,
      java: `public class Codec {
    public String encode(List<String> strs) { return ""; }
    public List<String> decode(String s) { return new ArrayList<>(); }
}`,
      cpp: `class Codec {
public:
    string encode(vector<string>& strs) { return ""; }
    vector<string> decode(string s) { return {}; }
};`,
    },
    solutionCode: {
      python: `class Codec:
    def encode(self, strs: list[str]) -> str:
        return ''.join(f"{len(s)}#{s}" for s in strs)
    def decode(self, s: str) -> list[str]:
        res, i = [], 0
        while i < len(s):
            j = s.find('#', i)
            length = int(s[i:j])
            res.append(s[j + 1 : j + 1 + length])
            i = j + 1 + length
        return res`,
      javascript: `class Codec {
    encode(strs) {
        return strs.map(s => \`\${s.length}#\${s}\`).join('');
    }
    decode(s) {
        const res = [];
        let i = 0;
        while (i < s.length) {
            const j = s.indexOf('#', i);
            const len = parseInt(s.substring(i, j));
            res.push(s.substring(j + 1, j + 1 + len));
            i = j + 1 + len;
        }
        return res;
    }
}`,
      java: `import java.util.*;
public class Codec {
    public String encode(List<String> strs) {
        StringBuilder sb = new StringBuilder();
        for (String s : strs) sb.append(s.length()).append('#').append(s);
        return sb.toString();
    }
    public List<String> decode(String s) {
        List<String> res = new ArrayList<>();
        int i = 0;
        while (i < s.length()) {
            int j = s.indexOf('#', i);
            int len = Integer.parseInt(s.substring(i, j));
            res.add(s.substring(j + 1, j + 1 + len));
            i = j + 1 + len;
        }
        return res;
    }
}`,
      cpp: `class Codec {
public:
    string encode(vector<string>& strs) {
        string res = "";
        for (string& s : strs) res += to_string(s.size()) + "#" + s;
        return res;
    }
    vector<string> decode(string s) {
        vector<string> res;
        int i = 0;
        while (i < s.size()) {
            int j = s.find('#', i);
            int len = stoi(s.substr(i, j - i));
            res.push_back(s.substr(j + 1, len));
            i = j + 1 + len;
        }
        return res;
    }
};`,
    },
    hints: ['Prefix each word with its length and a delimiter (e.g. `4#lint4#code`).'],
    editorial: `Length-prefix framing (like HTTP Chunked Encoding) avoids delimiter collisions. Time: O(Total Chars).`,
    expectedTimeComplexity: 'O(N)',
    expectedSpaceComplexity: 'O(1)',
  },
  {
    problemNumber: 37,
    title: 'Longest Consecutive Sequence',
    slug: 'longest-consecutive-sequence',
    description: `Given an unsorted array of integers \`nums\`, return *the length of the longest consecutive elements sequence*.

You must write an algorithm that runs in \`O(n)\` time.`,
    difficulty: 'Medium',
    pattern: 'hashing',
    topicTags: ['Array', 'Hash Table', 'Union Find'],
    companyTags: ['Google', 'Amazon', 'Meta'],
    inputFormat: 'nums = [100,4,200,1,3,2]',
    outputFormat: '4',
    constraints: `• 0 <= nums.length <= 10^5
• -10^9 <= nums[i] <= 10^9`,
    examples: [
      { input: 'nums = [100,4,200,1,3,2]', output: '4', explanation: 'The longest sequence is [1, 2, 3, 4] with length 4.' },
    ],
    testCases: [
      { input: '[100,4,200,1,3,2]', expectedOutput: '4', isHidden: false },
      { input: '[0,3,7,2,5,8,4,6,0,1]', expectedOutput: '9', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def longestConsecutive(self, nums: list[int]) -> int:
        pass`,
      javascript: `function longestConsecutive(nums) {
    // Write code here
}`,
      java: `class Solution {
    public int longestConsecutive(int[] nums) {
        return 0;
    }
}`,
      cpp: `class Solution {
public:
    int longestConsecutive(vector<int>& nums) {
        return 0;
    }
};`,
    },
    solutionCode: {
      python: `class Solution:
    def longestConsecutive(self, nums: list[int]) -> int:
        num_set = set(nums)
        longest = 0
        for n in num_set:
            if (n - 1) not in num_set:
                length = 1
                while (n + length) in num_set:
                    length += 1
                longest = max(longest, length)
        return longest`,
      javascript: `function longestConsecutive(nums) {
    const set = new Set(nums);
    let longest = 0;
    for (const n of set) {
        if (!set.has(n - 1)) {
            let len = 1;
            while (set.has(n + len)) len++;
            longest = Math.max(longest, len);
        }
    }
    return longest;
}`,
      java: `import java.util.HashSet;
class Solution {
    public int longestConsecutive(int[] nums) {
        HashSet<Integer> set = new HashSet<>();
        for (int n : nums) set.add(n);
        int longest = 0;
        for (int n : set) {
            if (!set.contains(n - 1)) {
                int len = 1;
                while (set.contains(n + len)) len++;
                longest = Math.max(longest, len);
            }
        }
        return longest;
    }
}`,
      cpp: `class Solution {
public:
    int longestConsecutive(vector<int>& nums) {
        unordered_set<int> set(nums.begin(), nums.end());
        int longest = 0;
        for (int n : set) {
            if (!set.count(n - 1)) {
                int len = 1;
                while (set.count(n + len)) len++;
                longest = max(longest, len);
            }
        }
        return longest;
    }
};`,
    },
    hints: ['Only attempt to build a sequence if `num - 1` does not exist in the HashSet (i.e. `num` is sequence start).'],
    editorial: `Insert numbers into a HashSet. Only count sequence lengths starting from numbers that have no preceding element (\`n - 1\` not in set). Each element is visited at most twice. Time: O(N), Space: O(N).`,
    expectedTimeComplexity: 'O(N)',
    expectedSpaceComplexity: 'O(N)',
  },
  {
    problemNumber: 38,
    title: 'Subarray Sum Equals K',
    slug: 'subarray-sum-equals-k',
    description: `Given an array of integers \`nums\` and an integer \`k\`, return *the total number of subarrays whose sum equals to* \`k\`.

A subarray is a contiguous non-empty sequence of elements within an array.`,
    difficulty: 'Medium',
    pattern: 'prefix-sum',
    topicTags: ['Array', 'Hash Table', 'Prefix Sum'],
    companyTags: ['Meta', 'Amazon', 'Google', 'Adobe', 'Flipkart'],
    inputFormat: 'nums = [1,1,1], k = 2',
    outputFormat: '2',
    constraints: `• 1 <= nums.length <= 2 * 10^4
• -1000 <= nums[i] <= 1000`,
    examples: [
      { input: 'nums = [1,1,1], k = 2', output: '2', explanation: '[1,1] from indices 0..1 and 1..2.' },
    ],
    testCases: [
      { input: '[1,1,1]\n2', expectedOutput: '2', isHidden: false },
      { input: '[1,2,3]\n3', expectedOutput: '2', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def subarraySum(self, nums: list[int], k: int) -> int:
        pass`,
      javascript: `function subarraySum(nums, k) {
    // Write code here
}`,
      java: `class Solution {
    public int subarraySum(int[] nums, int k) {
        return 0;
    }
}`,
      cpp: `class Solution {
public:
    int subarraySum(vector<int>& nums, int k) {
        return 0;
    }
};`,
    },
    solutionCode: {
      python: `class Solution:
    def subarraySum(self, nums: list[int], k: int) -> int:
        count, cur = 0, 0
        freq = {0: 1}
        for n in nums:
            cur += n
            count += freq.get(cur - k, 0)
            freq[cur] = freq.get(cur, 0) + 1
        return count`,
      javascript: `function subarraySum(nums, k) {
    let count = 0, cur = 0;
    const map = new Map([[0, 1]]);
    for (const n of nums) {
        cur += n;
        count += (map.get(cur - k) || 0);
        map.set(cur, (map.get(cur) || 0) + 1);
    }
    return count;
}`,
      java: `import java.util.HashMap;
class Solution {
    public int subarraySum(int[] nums, int k) {
        int count = 0, cur = 0;
        HashMap<Integer, Integer> map = new HashMap<>();
        map.put(0, 1);
        for (int n : nums) {
            cur += n;
            count += map.getOrDefault(cur - k, 0);
            map.put(cur, map.getOrDefault(cur, 0) + 1);
        }
        return count;
    }
}`,
      cpp: `class Solution {
public:
    int subarraySum(vector<int>& nums, int k) {
        int count = 0, cur = 0;
        unordered_map<int, int> map;
        map[0] = 1;
        for (int n : nums) {
            cur += n;
            if (map.count(cur - k)) count += map[cur - k];
            map[cur]++;
        }
        return count;
    }
};`,
    },
    hints: ['Use cumulative prefix sum and store the count of previous prefix sums in a Hash Map.'],
    editorial: `If cumulative sum at j minus cumulative sum at i equals k, subarray i+1..j sums to k. Track prefix frequencies in O(N) time with O(N) space.`,
    expectedTimeComplexity: 'O(N)',
    expectedSpaceComplexity: 'O(N)',
  },

  // 39-42: Prefix Sum
  {
    problemNumber: 39,
    title: 'Range Sum Query - Immutable',
    slug: 'range-sum-query-immutable',
    description: `Given an integer array \`nums\`, handle multiple queries of the following type:
1. Calculate the **sum** of the elements of \`nums\` between indices \`left\` and \`right\` inclusive where \`left <= right\`.`,
    difficulty: 'Easy',
    pattern: 'prefix-sum',
    topicTags: ['Array', 'Design', 'Prefix Sum'],
    companyTags: ['Amazon', 'Facebook', 'TCS', 'Accenture'],
    inputFormat: '["NumArray", "sumRange"]\n[[[-2, 0, 3, -5, 2, -1]], [0, 2]]',
    outputFormat: '[null, 1]',
    constraints: `• 1 <= nums.length <= 10^4
• At most 10^4 calls will be made to sumRange.`,
    examples: [
      { input: 'nums = [-2, 0, 3, -5, 2, -1], sumRange(0, 2)', output: '1', explanation: '-2 + 0 + 3 = 1.' },
    ],
    testCases: [
      { input: '[-2,0,3,-5,2,-1]\n0\n2', expectedOutput: '1', isHidden: false },
    ],
    starterCode: {
      python: `class NumArray:
    def __init__(self, nums: list[int]): pass
    def sumRange(self, left: int, right: int) -> int: pass`,
      javascript: `class NumArray {
    constructor(nums) {}
    sumRange(left, right) {}
}`,
      java: `class NumArray {
    public NumArray(int[] nums) {}
    public int sumRange(int left, int right) { return 0; }
}`,
      cpp: `class NumArray {
public:
    NumArray(vector<int>& nums) {}
    int sumRange(int left, int right) { return 0; }
};`,
    },
    solutionCode: {
      python: `class NumArray:
    def __init__(self, nums: list[int]):
        self.pref = [0]
        for n in nums: self.pref.append(self.pref[-1] + n)
    def sumRange(self, left: int, right: int) -> int:
        return self.pref[right + 1] - self.pref[left]`,
      javascript: `class NumArray {
    constructor(nums) {
        this.pref = [0];
        for (const n of nums) this.pref.push(this.pref[this.pref.length - 1] + n);
    }
    sumRange(left, right) {
        return this.pref[right + 1] - this.pref[left];
    }
}`,
      java: `class NumArray {
    int[] pref;
    public NumArray(int[] nums) {
        pref = new int[nums.length + 1];
        for (int i = 0; i < nums.length; i++) pref[i + 1] = pref[i] + nums[i];
    }
    public int sumRange(int left, int right) {
        return pref[right + 1] - pref[left];
    }
}`,
      cpp: `class NumArray {
    vector<int> pref;
public:
    NumArray(vector<int>& nums) {
        pref.resize(nums.size() + 1, 0);
        for (int i = 0; i < nums.size(); i++) pref[i + 1] = pref[i] + nums[i];
    }
    int sumRange(int left, int right) {
        return pref[right + 1] - pref[left];
    }
};`,
    },
    hints: ['Precompute prefix sum array: `pref[i] = nums[0] + ... + nums[i-1]`.'],
    editorial: `Precompute prefix sums in O(N). Queries are answered in O(1) time via \`pref[right + 1] - pref[left]\`.`,
    expectedTimeComplexity: 'Query: O(1)',
    expectedSpaceComplexity: 'O(N)',
  },
  {
    problemNumber: 40,
    title: 'Subarray Sum Divisible by K',
    slug: 'subarray-sum-divisible-by-k',
    description: `Given an integer array \`nums\` and an integer \`k\`, return *the number of non-empty subarrays that have a sum divisible by* \`k\`.`,
    difficulty: 'Medium',
    pattern: 'prefix-sum',
    topicTags: ['Array', 'Hash Table', 'Prefix Sum'],
    companyTags: ['Amazon', 'Microsoft'],
    inputFormat: 'nums = [4,5,0,-2,-3,1], k = 5',
    outputFormat: '7',
    constraints: `• 1 <= nums.length <= 3 * 10^4
• 2 <= k <= 10^4`,
    examples: [
      { input: 'nums = [4,5,0,-2,-3,1], k = 5', output: '7', explanation: '7 subarrays sum to multiples of 5.' },
    ],
    testCases: [
      { input: '[4,5,0,-2,-3,1]\n5', expectedOutput: '7', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def subarraysDivByK(self, nums: list[int], k: int) -> int: pass`,
      javascript: `function subarraysDivByK(nums, k) {}`,
      java: `class Solution { public int subarraysDivByK(int[] nums, int k) { return 0; } }`,
      cpp: `class Solution { public: int subarraysDivByK(vector<int>& nums, int k) { return 0; } };`,
    },
    solutionCode: {
      python: `class Solution:
    def subarraysDivByK(self, nums: list[int], k: int) -> int:
        count, cur = 0, 0
        rem_count = {0: 1}
        for n in nums:
            cur += n
            rem = cur % k
            count += rem_count.get(rem, 0)
            rem_count[rem] = rem_count.get(rem, 0) + 1
        return count`,
      javascript: `function subarraysDivByK(nums, k) {
    let count = 0, cur = 0;
    const remCount = new Map([[0, 1]]);
    for (const n of nums) {
        cur += n;
        let rem = ((cur % k) + k) % k;
        count += (remCount.get(rem) || 0);
        remCount.set(rem, (remCount.get(rem) || 0) + 1);
    }
    return count;
}`,
      java: `import java.util.HashMap;
class Solution {
    public int subarraysDivByK(int[] nums, int k) {
        int count = 0, cur = 0;
        HashMap<Integer, Integer> map = new HashMap<>();
        map.put(0, 1);
        for (int n : nums) {
            cur += n;
            int rem = ((cur % k) + k) % k;
            count += map.getOrDefault(rem, 0);
            map.put(rem, map.getOrDefault(rem, 0) + 1);
        }
        return count;
    }
}`,
      cpp: `class Solution {
public:
    int subarraysDivByK(vector<int>& nums, int k) {
        int count = 0, cur = 0;
        unordered_map<int, int> map;
        map[0] = 1;
        for (int n : nums) {
            cur += n;
            int rem = ((cur % k) + k) % k;
            count += map[rem];
            map[rem]++;
        }
        return count;
    }
};`,
    },
    hints: ['If two prefix sums have the same remainder modulo k, the subarray between them is divisible by k.'],
    editorial: `Count modulo k remainders of prefix sums. Any pair with the same remainder forms a subarray divisible by k. Time: O(N), Space: O(K).`,
    expectedTimeComplexity: 'O(N)',
    expectedSpaceComplexity: 'O(K)',
  },
  {
    problemNumber: 41,
    title: 'Contiguous Array',
    slug: 'contiguous-array',
    description: `Given a binary array \`nums\`, return *the maximum length of a contiguous subarray with an equal number of* \`0\` *and* \`1\`.`,
    difficulty: 'Medium',
    pattern: 'prefix-sum',
    topicTags: ['Array', 'Hash Table', 'Prefix Sum'],
    companyTags: ['Meta', 'Amazon', 'Google'],
    inputFormat: 'nums = [0,1]',
    outputFormat: '2',
    constraints: `• 1 <= nums.length <= 10^5
• nums[i] is either 0 or 1.`,
    examples: [
      { input: 'nums = [0,1]', output: '2', explanation: '[0, 1] is the longest with equal 0 and 1.' },
    ],
    testCases: [
      { input: '[0,1]', expectedOutput: '2', isHidden: false },
      { input: '[0,1,0]', expectedOutput: '2', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def findMaxLength(self, nums: list[int]) -> int: pass`,
      javascript: `function findMaxLength(nums) {}`,
      java: `class Solution { public int findMaxLength(int[] nums) { return 0; } }`,
      cpp: `class Solution { public: int findMaxLength(vector<int>& nums) { return 0; } };`,
    },
    solutionCode: {
      python: `class Solution:
    def findMaxLength(self, nums: list[int]) -> int:
        first_seen = {0: -1}
        cur = 0
        max_len = 0
        for i, n in enumerate(nums):
            cur += 1 if n == 1 else -1
            if cur in first_seen:
                max_len = max(max_len, i - first_seen[cur])
            else:
                first_seen[cur] = i
        return max_len`,
      javascript: `function findMaxLength(nums) {
    const map = new Map([[0, -1]]);
    let cur = 0, maxLen = 0;
    for (let i = 0; i < nums.length; i++) {
        cur += nums[i] === 1 ? 1 : -1;
        if (map.has(cur)) maxLen = Math.max(maxLen, i - map.get(cur));
        else map.set(cur, i);
    }
    return maxLen;
}`,
      java: `import java.util.HashMap;
class Solution {
    public int findMaxLength(int[] nums) {
        HashMap<Integer, Integer> map = new HashMap<>();
        map.put(0, -1);
        int cur = 0, maxLen = 0;
        for (int i = 0; i < nums.length; i++) {
            cur += nums[i] == 1 ? 1 : -1;
            if (map.containsKey(cur)) maxLen = Math.max(maxLen, i - map.get(cur));
            else map.put(cur, i);
        }
        return maxLen;
    }
}`,
      cpp: `class Solution {
public:
    int findMaxLength(vector<int>& nums) {
        unordered_map<int, int> map;
        map[0] = -1;
        int cur = 0, maxLen = 0;
        for (int i = 0; i < nums.size(); i++) {
            cur += (nums[i] == 1 ? 1 : -1);
            if (map.count(cur)) maxLen = max(maxLen, i - map[cur]);
            else map[cur] = i;
        }
        return maxLen;
    }
};`,
    },
    hints: ['Treat 0s as -1 and 1s as +1. Then find the longest subarray with sum 0.'],
    editorial: `Transform 0 to -1. Finding equal 0s and 1s becomes finding the longest subarray summing to 0 using prefix sum hash table. Time: O(N), Space: O(N).`,
    expectedTimeComplexity: 'O(N)',
    expectedSpaceComplexity: 'O(N)',
  },
  {
    problemNumber: 42,
    title: 'Find Pivot Index',
    slug: 'find-pivot-index',
    description: `Given an array of integers \`nums\`, calculate the **pivot index** of this array.

The **pivot index** is the index where the sum of all the numbers **strictly to the left** of the index is equal to the sum of all the numbers **strictly to the index's right**.`,
    difficulty: 'Easy',
    pattern: 'prefix-sum',
    topicTags: ['Array', 'Prefix Sum'],
    companyTags: ['Amazon', 'Google', 'TCS', 'Wipro'],
    inputFormat: 'nums = [1,7,3,6,5,6]',
    outputFormat: '3',
    constraints: `• 1 <= nums.length <= 10^4`,
    examples: [
      { input: 'nums = [1,7,3,6,5,6]', output: '3', explanation: 'Left sum = 1+7+3 = 11. Right sum = 5+6 = 11.' },
    ],
    testCases: [
      { input: '[1,7,3,6,5,6]', expectedOutput: '3', isHidden: false },
      { input: '[1,2,3]', expectedOutput: '-1', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def pivotIndex(self, nums: list[int]) -> int: pass`,
      javascript: `function pivotIndex(nums) {}`,
      java: `class Solution { public int pivotIndex(int[] nums) { return -1; } }`,
      cpp: `class Solution { public: int pivotIndex(vector<int>& nums) { return -1; } };`,
    },
    solutionCode: {
      python: `class Solution:
    def pivotIndex(self, nums: list[int]) -> int:
        total = sum(nums)
        left_sum = 0
        for i, n in enumerate(nums):
            if left_sum == total - left_sum - n: return i
            left_sum += n
        return -1`,
      javascript: `function pivotIndex(nums) {
    const total = nums.reduce((a, b) => a + b, 0);
    let leftSum = 0;
    for (let i = 0; i < nums.length; i++) {
        if (leftSum === total - leftSum - nums[i]) return i;
        leftSum += nums[i];
    }
    return -1;
}`,
      java: `class Solution {
    public int pivotIndex(int[] nums) {
        int total = 0, leftSum = 0;
        for (int n : nums) total += n;
        for (int i = 0; i < nums.length; i++) {
            if (leftSum == total - leftSum - nums[i]) return i;
            leftSum += nums[i];
        }
        return -1;
    }
}`,
      cpp: `class Solution {
public:
    int pivotIndex(vector<int>& nums) {
        int total = 0, leftSum = 0;
        for (int n : nums) total += n;
        for (int i = 0; i < nums.size(); i++) {
            if (leftSum == total - leftSum - nums[i]) return i;
            leftSum += nums[i];
        }
        return -1;
    }
};`,
    },
    hints: ['`right_sum = total_sum - left_sum - nums[i]`.'],
    editorial: `Single pass checking if \`leftSum == total - leftSum - nums[i]\` in O(N) time and O(1) space.`,
    expectedTimeComplexity: 'O(N)',
    expectedSpaceComplexity: 'O(1)',
  },

  // 43-50: Linked Lists
  {
    problemNumber: 43,
    title: 'Reverse Linked List',
    slug: 'reverse-linked-list',
    description: `Given the \`head\` of a singly linked list, reverse the list, and return *the reversed list*.`,
    difficulty: 'Easy',
    pattern: 'linked-lists',
    topicTags: ['Linked List', 'Recursion'],
    companyTags: ['Amazon', 'Google', 'Meta', 'Microsoft', 'Apple', 'Adobe', 'Infosys', 'Accenture', 'Zoho'],
    inputFormat: 'head = [1,2,3,4,5]',
    outputFormat: '[5,4,3,2,1]',
    constraints: `• Number of nodes in the list is in the range [0, 5000].`,
    examples: [
      { input: 'head = [1,2,3,4,5]', output: '[5,4,3,2,1]', explanation: 'Reversed order.' },
    ],
    testCases: [
      { input: '[1,2,3,4,5]', expectedOutput: '[5,4,3,2,1]', isHidden: false },
      { input: '[]', expectedOutput: '[]', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def reverseList(self, head: Optional[ListNode]) -> Optional[ListNode]: pass`,
      javascript: `function reverseList(head) {}`,
      java: `class Solution { public ListNode reverseList(ListNode head) { return null; } }`,
      cpp: `class Solution { public: ListNode* reverseList(ListNode* head) { return nullptr; } };`,
    },
    solutionCode: {
      python: `class Solution:
    def reverseList(self, head: Optional[ListNode]) -> Optional[ListNode]:
        prev, curr = None, head
        while curr:
            nxt = curr.next
            curr.next = prev
            prev = curr
            curr = nxt
        return prev`,
      javascript: `function reverseList(head) {
    let prev = null, curr = head;
    while (curr) {
        const nxt = curr.next;
        curr.next = prev;
        prev = curr;
        curr = nxt;
    }
    return prev;
}`,
      java: `class Solution {
    public ListNode reverseList(ListNode head) {
        ListNode prev = null, curr = head;
        while (curr != null) {
            ListNode nxt = curr.next;
            curr.next = prev;
            prev = curr;
            curr = nxt;
        }
        return prev;
    }
}`,
      cpp: `class Solution {
public:
    ListNode* reverseList(ListNode* head) {
        ListNode *prev = nullptr, *curr = head;
        while (curr) {
            ListNode* nxt = curr->next;
            curr->next = prev;
            prev = curr;
            curr = nxt;
        }
        return prev;
    }
};`,
    },
    hints: ['Maintain `prev`, `curr`, and `nxt` pointers to reverse pointers in-place.'],
    editorial: `Iterative reversal in O(N) time and O(1) space.`,
    expectedTimeComplexity: 'O(N)',
    expectedSpaceComplexity: 'O(1)',
  },
  {
    problemNumber: 44,
    title: 'Merge Two Sorted Lists',
    slug: 'merge-two-sorted-lists',
    description: `You are given the heads of two sorted linked lists \`list1\` and \`list2\`.

Merge the two lists into one **sorted** list. The list should be made by splicing together the nodes of the first two lists.

Return *the head of the merged linked list*.`,
    difficulty: 'Easy',
    pattern: 'linked-lists',
    topicTags: ['Linked List', 'Recursion'],
    companyTags: ['Amazon', 'Microsoft', 'Google', 'Adobe'],
    inputFormat: 'list1 = [1,2,4], list2 = [1,3,4]',
    outputFormat: '[1,1,2,3,4,4]',
    constraints: `• Both list1 and list2 are sorted in non-decreasing order.`,
    examples: [
      { input: 'list1 = [1,2,4], list2 = [1,3,4]', output: '[1,1,2,3,4,4]', explanation: 'Merged sorted list.' },
    ],
    testCases: [
      { input: '[1,2,4]\n[1,3,4]', expectedOutput: '[1,1,2,3,4,4]', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def mergeTwoLists(self, list1: Optional[ListNode], list2: Optional[ListNode]) -> Optional[ListNode]: pass`,
      javascript: `function mergeTwoLists(list1, list2) {}`,
      java: `class Solution { public ListNode mergeTwoLists(ListNode list1, ListNode list2) { return null; } }`,
      cpp: `class Solution { public: ListNode* mergeTwoLists(ListNode* list1, ListNode* list2) { return nullptr; } };`,
    },
    solutionCode: {
      python: `class Solution:
    def mergeTwoLists(self, list1: Optional[ListNode], list2: Optional[ListNode]) -> Optional[ListNode]:
        dummy = ListNode(0)
        curr = dummy
        while list1 and list2:
            if list1.val <= list2.val:
                curr.next = list1
                list1 = list1.next
            else:
                curr.next = list2
                list2 = list2.next
            curr = curr.next
        curr.next = list1 or list2
        return dummy.next`,
      javascript: `function mergeTwoLists(list1, list2) {
    const dummy = new ListNode(0);
    let curr = dummy;
    while (list1 && list2) {
        if (list1.val <= list2.val) { curr.next = list1; list1 = list1.next; }
        else { curr.next = list2; list2 = list2.next; }
        curr = curr.next;
    }
    curr.next = list1 || list2;
    return dummy.next;
}`,
      java: `class Solution {
    public ListNode mergeTwoLists(ListNode list1, ListNode list2) {
        ListNode dummy = new ListNode(0);
        ListNode curr = dummy;
        while (list1 != null && list2 != null) {
            if (list1.val <= list2.val) { curr.next = list1; list1 = list1.next; }
            else { curr.next = list2; list2 = list2.next; }
            curr = curr.next;
        }
        curr.next = list1 != null ? list1 : list2;
        return dummy.next;
    }
}`,
      cpp: `class Solution {
public:
    ListNode* mergeTwoLists(ListNode* list1, ListNode* list2) {
        ListNode dummy(0);
        ListNode* curr = &dummy;
        while (list1 && list2) {
            if (list1->val <= list2->val) { curr->next = list1; list1 = list1->next; }
            else { curr->next = list2; list2 = list2->next; }
            curr = curr->next;
        }
        curr->next = list1 ? list1 : list2;
        return dummy.next;
    }
};`,
    },
    hints: ['Use a dummy head node to simplify attaching the smallest node at each step.'],
    editorial: `Dummy head node allows clean merging in O(N + M) time and O(1) space.`,
    expectedTimeComplexity: 'O(N + M)',
    expectedSpaceComplexity: 'O(1)',
  },
  {
    problemNumber: 45,
    title: 'Linked List Cycle',
    slug: 'linked-list-cycle',
    description: `Given \`head\`, the head of a linked list, determine if the linked list has a cycle in it.

Return \`true\` *if there is some cycle in the linked list*. Otherwise, return \`false\`.`,
    difficulty: 'Easy',
    pattern: 'fast-slow-pointers',
    topicTags: ['Hash Table', 'Linked List', 'Two Pointers'],
    companyTags: ['Amazon', 'Microsoft', 'Google', 'Meta'],
    inputFormat: 'head = [3,2,0,-4], pos = 1',
    outputFormat: 'true',
    constraints: `• The number of the nodes in the list is in the range [0, 10^4].`,
    examples: [
      { input: 'head = [3,2,0,-4], pos = 1', output: 'true', explanation: 'Cycle exists.' },
    ],
    testCases: [
      { input: '[3,2,0,-4]\n1', expectedOutput: 'true', isHidden: false },
      { input: '[1,2]\n0', expectedOutput: 'true', isHidden: false },
      { input: '[1]\n-1', expectedOutput: 'false', isHidden: true },
    ],
    starterCode: {
      python: `class Solution:
    def hasCycle(self, head: Optional[ListNode]) -> bool: pass`,
      javascript: `function hasCycle(head) {}`,
      java: `public class Solution { public boolean hasCycle(ListNode head) { return false; } }`,
      cpp: `class Solution { public: bool hasCycle(ListNode *head) { return false; } };`,
    },
    solutionCode: {
      python: `class Solution:
    def hasCycle(self, head: Optional[ListNode]) -> bool:
        slow = fast = head
        while fast and fast.next:
            slow = slow.next
            fast = fast.next.next
            if slow == fast: return True
        return False`,
      javascript: `function hasCycle(head) {
    let slow = head, fast = head;
    while (fast && fast.next) {
        slow = slow.next;
        fast = fast.next.next;
        if (slow === fast) return true;
    }
    return false;
}`,
      java: `public class Solution {
    public boolean hasCycle(ListNode head) {
        ListNode slow = head, fast = head;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
            if (slow == fast) return true;
        }
        return false;
    }
}`,
      cpp: `class Solution {
public:
    bool hasCycle(ListNode *head) {
        ListNode *slow = head, *fast = head;
        while (fast && fast->next) {
            slow = slow->next;
            fast = fast->next->next;
            if (slow == fast) return true;
        }
        return false;
    }
};`,
    },
    hints: ['Floyds Tortoise and Hare algorithm: move slow pointer 1 step, fast pointer 2 steps.'],
    editorial: `Floyds cycle detection achieves O(N) time and O(1) space.`,
    expectedTimeComplexity: 'O(N)',
    expectedSpaceComplexity: 'O(1)',
  },
  {
    problemNumber: 46,
    title: 'Remove Nth Node From End of List',
    slug: 'remove-nth-node-from-end-of-list',
    description: `Given the \`head\` of a linked list, remove the \`n\`-th node from the end of the list and return its head.`,
    difficulty: 'Medium',
    pattern: 'two-pointers',
    topicTags: ['Linked List', 'Two Pointers'],
    companyTags: ['Amazon', 'Google', 'Meta'],
    inputFormat: 'head = [1,2,3,4,5], n = 2',
    outputFormat: '[1,2,3,5]',
    constraints: `• 1 <= sz <= 30
• 1 <= n <= sz`,
    examples: [
      { input: 'head = [1,2,3,4,5], n = 2', output: '[1,2,3,5]', explanation: 'Removed 4.' },
    ],
    testCases: [
      { input: '[1,2,3,4,5]\n2', expectedOutput: '[1,2,3,5]', isHidden: false },
      { input: '[1]\n1', expectedOutput: '[]', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def removeNthFromEnd(self, head: Optional[ListNode], n: int) -> Optional[ListNode]: pass`,
      javascript: `function removeNthFromEnd(head, n) {}`,
      java: `class Solution { public ListNode removeNthFromEnd(ListNode head, int n) { return null; } }`,
      cpp: `class Solution { public: ListNode* removeNthFromEnd(ListNode* head, int n) { return nullptr; } };`,
    },
    solutionCode: {
      python: `class Solution:
    def removeNthFromEnd(self, head: Optional[ListNode], n: int) -> Optional[ListNode]:
        dummy = ListNode(0, head)
        fast = slow = dummy
        for _ in range(n + 1): fast = fast.next
        while fast:
            slow = slow.next
            fast = fast.next
        slow.next = slow.next.next
        return dummy.next`,
      javascript: `function removeNthFromEnd(head, n) {
    const dummy = new ListNode(0, head);
    let fast = dummy, slow = dummy;
    for (let i = 0; i <= n; i++) fast = fast.next;
    while (fast) {
        slow = slow.next;
        fast = fast.next;
    }
    slow.next = slow.next.next;
    return dummy.next;
}`,
      java: `class Solution {
    public ListNode removeNthFromEnd(ListNode head, int n) {
        ListNode dummy = new ListNode(0, head);
        ListNode fast = dummy, slow = dummy;
        for (int i = 0; i <= n; i++) fast = fast.next;
        while (fast != null) {
            slow = slow.next;
            fast = fast.next;
        }
        slow.next = slow.next.next;
        return dummy.next;
    }
}`,
      cpp: `class Solution {
public:
    ListNode* removeNthFromEnd(ListNode* head, int n) {
        ListNode dummy(0, head);
        ListNode *fast = &dummy, *slow = &dummy;
        for (int i = 0; i <= n; i++) fast = fast->next;
        while (fast) {
            slow = slow->next;
            fast = fast->next;
        }
        slow->next = slow->next->next;
        return dummy.next;
    }
};`,
    },
    hints: ['Advance fast pointer n+1 steps ahead of slow pointer.'],
    editorial: `Maintain gap of n nodes between fast and slow pointers. When fast reaches end, slow is just before node to delete. Time: O(N), Space: O(1).`,
    expectedTimeComplexity: 'O(N)',
    expectedSpaceComplexity: 'O(1)',
  },
  {
    problemNumber: 47,
    title: 'Palindrome Linked List',
    slug: 'palindrome-linked-list',
    description: `Given the \`head\` of a singly linked list, return \`true\` *if it is a palindrome or* \`false\` *otherwise*.`,
    difficulty: 'Easy',
    pattern: 'fast-slow-pointers',
    topicTags: ['Linked List', 'Two Pointers', 'Stack', 'Recursion'],
    companyTags: ['Amazon', 'Microsoft', 'Zoho'],
    inputFormat: 'head = [1,2,2,1]',
    outputFormat: 'true',
    constraints: `• The number of nodes in the list is in the range [1, 10^5].`,
    examples: [
      { input: 'head = [1,2,2,1]', output: 'true', explanation: 'Reads 1,2,2,1 both ways.' },
    ],
    testCases: [
      { input: '[1,2,2,1]', expectedOutput: 'true', isHidden: false },
      { input: '[1,2]', expectedOutput: 'false', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def isPalindrome(self, head: Optional[ListNode]) -> bool: pass`,
      javascript: `function isPalindrome(head) {}`,
      java: `class Solution { public boolean isPalindrome(ListNode head) { return false; } }`,
      cpp: `class Solution { public: bool isPalindrome(ListNode* head) { return false; } };`,
    },
    solutionCode: {
      python: `class Solution:
    def isPalindrome(self, head: Optional[ListNode]) -> bool:
        slow = fast = head
        while fast and fast.next:
            slow = slow.next
            fast = fast.next.next
        prev = None
        while slow:
            nxt = slow.next
            slow.next = prev
            prev = slow
            slow = nxt
        left, right = head, prev
        while right:
            if left.val != right.val: return False
            left = left.next
            right = right.next
        return True`,
      javascript: `function isPalindrome(head) {
    let slow = head, fast = head;
    while (fast && fast.next) {
        slow = slow.next;
        fast = fast.next.next;
    }
    let prev = null;
    while (slow) {
        const nxt = slow.next;
        slow.next = prev;
        prev = slow;
        slow = nxt;
    }
    let l = head, r = prev;
    while (r) {
        if (l.val !== r.val) return false;
        l = l.next; r = r.next;
    }
    return true;
}`,
      java: `class Solution {
    public boolean isPalindrome(ListNode head) {
        ListNode slow = head, fast = head;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
        }
        ListNode prev = null;
        while (slow != null) {
            ListNode nxt = slow.next;
            slow.next = prev;
            prev = slow;
            slow = nxt;
        }
        ListNode l = head, r = prev;
        while (r != null) {
            if (l.val != r.val) return false;
            l = l.next; r = r.next;
        }
        return true;
    }
}`,
      cpp: `class Solution {
public:
    bool isPalindrome(ListNode* head) {
        ListNode *slow = head, *fast = head;
        while (fast && fast->next) {
            slow = slow->next;
            fast = fast->next->next;
        }
        ListNode *prev = nullptr;
        while (slow) {
            ListNode* nxt = slow->next;
            slow->next = prev;
            prev = slow;
            slow = nxt;
        }
        ListNode *l = head, *r = prev;
        while (r) {
            if (l->val != r->val) return false;
            l = l->next; r = r->next;
        }
        return true;
    }
};`,
    },
    hints: ['Find middle with fast/slow pointers, reverse the second half, and compare.'],
    editorial: `Find midpoint in O(N), reverse second half in-place O(1) space, then compare halves. Time: O(N), Space: O(1).`,
    expectedTimeComplexity: 'O(N)',
    expectedSpaceComplexity: 'O(1)',
  },
  {
    problemNumber: 48,
    title: 'Intersection of Two Linked Lists',
    slug: 'intersection-of-two-linked-lists',
    description: `Given the heads of two singly linked-lists \`headA\` and \`headB\`, return *the node at which the two lists intersect*. If the two linked lists have no intersection at all, return \`null\`.`,
    difficulty: 'Easy',
    pattern: 'linked-lists',
    topicTags: ['Hash Table', 'Linked List', 'Two Pointers'],
    companyTags: ['Amazon', 'Microsoft', 'Bloomberg'],
    inputFormat: 'intersectVal = 8, listA = [4,1,8,4,5], listB = [5,6,1,8,4,5]',
    outputFormat: 'Reference of node with value 8',
    constraints: `• Number of nodes is in range [1, 3 * 10^4].`,
    examples: [
      { input: 'listA = [4,1,8,4,5], listB = [5,6,1,8,4,5]', output: '8', explanation: 'Intersect at 8.' },
    ],
    testCases: [
      { input: '[4,1,8,4,5]\n[5,6,1,8,4,5]', expectedOutput: '8', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def getIntersectionNode(self, headA: ListNode, headB: ListNode) -> Optional[ListNode]: pass`,
      javascript: `function getIntersectionNode(headA, headB) {}`,
      java: `public class Solution { public ListNode getIntersectionNode(ListNode headA, ListNode headB) { return null; } }`,
      cpp: `class Solution { public: ListNode *getIntersectionNode(ListNode *headA, ListNode *headB) { return nullptr; } };`,
    },
    solutionCode: {
      python: `class Solution:
    def getIntersectionNode(self, headA: ListNode, headB: ListNode) -> Optional[ListNode]:
        pA, pB = headA, headB
        while pA != pB:
            pA = pA.next if pA else headB
            pB = pB.next if pB else headA
        return pA`,
      javascript: `function getIntersectionNode(headA, headB) {
    let pA = headA, pB = headB;
    while (pA !== pB) {
        pA = pA ? pA.next : headB;
        pB = pB ? pB.next : headA;
    }
    return pA;
}`,
      java: `public class Solution {
    public ListNode getIntersectionNode(ListNode headA, ListNode headB) {
        ListNode pA = headA, pB = headB;
        while (pA != pB) {
            pA = (pA == null) ? headB : pA.next;
            pB = (pB == null) ? headA : pB.next;
        }
        return pA;
    }
}`,
      cpp: `class Solution {
public:
    ListNode *getIntersectionNode(ListNode *headA, ListNode *headB) {
        ListNode *pA = headA, *pB = headB;
        while (pA != pB) {
            pA = pA ? pA->next : headB;
            pB = pB ? pB->next : headA;
        }
        return pA;
    }
};`,
    },
    hints: ['Switch pointer to head of other list when reaching end. They will traverse equal total distances `a + b`.'],
    editorial: `Each pointer travels \`lengthA + lengthB\`. They meet at the intersection node or both hit null simultaneously. Time: O(N + M), Space: O(1).`,
    expectedTimeComplexity: 'O(N + M)',
    expectedSpaceComplexity: 'O(1)',
  },
  {
    problemNumber: 49,
    title: 'Add Two Numbers',
    slug: 'add-two-numbers',
    description: `You are given two **non-empty** linked lists representing two non-negative integers. The digits are stored in **reverse order**, and each of their nodes contains a single digit. Add the two numbers and return the sum as a linked list.`,
    difficulty: 'Medium',
    pattern: 'linked-lists',
    topicTags: ['Linked List', 'Math', 'Recursion'],
    companyTags: ['Amazon', 'Google', 'Meta', 'Microsoft', 'Adobe'],
    inputFormat: 'l1 = [2,4,3], l2 = [5,6,4]',
    outputFormat: '[7,0,8]',
    constraints: `• 342 + 465 = 807.`,
    examples: [
      { input: 'l1 = [2,4,3], l2 = [5,6,4]', output: '[7,0,8]', explanation: '342 + 465 = 807.' },
    ],
    testCases: [
      { input: '[2,4,3]\n[5,6,4]', expectedOutput: '[7,0,8]', isHidden: false },
      { input: '[0]\n[0]', expectedOutput: '[0]', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def addTwoNumbers(self, l1: Optional[ListNode], l2: Optional[ListNode]) -> Optional[ListNode]: pass`,
      javascript: `function addTwoNumbers(l1, l2) {}`,
      java: `class Solution { public ListNode addTwoNumbers(ListNode l1, ListNode l2) { return null; } }`,
      cpp: `class Solution { public: ListNode* addTwoNumbers(ListNode* l1, ListNode* l2) { return nullptr; } };`,
    },
    solutionCode: {
      python: `class Solution:
    def addTwoNumbers(self, l1: Optional[ListNode], l2: Optional[ListNode]) -> Optional[ListNode]:
        dummy = ListNode(0)
        curr = dummy
        carry = 0
        while l1 or l2 or carry:
            val1 = l1.val if l1 else 0
            val2 = l2.val if l2 else 0
            s = val1 + val2 + carry
            carry = s // 10
            curr.next = ListNode(s % 10)
            curr = curr.next
            if l1: l1 = l1.next
            if l2: l2 = l2.next
        return dummy.next`,
      javascript: `function addTwoNumbers(l1, l2) {
    const dummy = new ListNode(0);
    let curr = dummy, carry = 0;
    while (l1 || l2 || carry) {
        const v1 = l1 ? l1.val : 0;
        const v2 = l2 ? l2.val : 0;
        const sum = v1 + v2 + carry;
        carry = Math.floor(sum / 10);
        curr.next = new ListNode(sum % 10);
        curr = curr.next;
        if (l1) l1 = l1.next;
        if (l2) l2 = l2.next;
    }
    return dummy.next;
}`,
      java: `class Solution {
    public ListNode addTwoNumbers(ListNode l1, ListNode l2) {
        ListNode dummy = new ListNode(0);
        ListNode curr = dummy;
        int carry = 0;
        while (l1 != null || l2 != null || carry != 0) {
            int v1 = l1 != null ? l1.val : 0;
            int v2 = l2 != null ? l2.val : 0;
            int sum = v1 + v2 + carry;
            carry = sum / 10;
            curr.next = new ListNode(sum % 10);
            curr = curr.next;
            if (l1 != null) l1 = l1.next;
            if (l2 != null) l2 = l2.next;
        }
        return dummy.next;
    }
}`,
      cpp: `class Solution {
public:
    ListNode* addTwoNumbers(ListNode* l1, ListNode* l2) {
        ListNode dummy(0);
        ListNode* curr = &dummy;
        int carry = 0;
        while (l1 || l2 || carry) {
            int v1 = l1 ? l1->val : 0;
            int v2 = l2 ? l2->val : 0;
            int sum = v1 + v2 + carry;
            carry = sum / 10;
            curr->next = new ListNode(sum % 10);
            curr = curr->next;
            if (l1) l1 = l1->next;
            if (l2) l2 = l2->next;
        }
        return dummy.next;
    }
};`,
    },
    hints: ['Simulate column-by-column addition with carry.'],
    editorial: `Traverse lists in parallel tracking carry until both lists and carry are exhausted. Time: O(max(N, M)), Space: O(max(N, M)).`,
    expectedTimeComplexity: 'O(max(N, M))',
    expectedSpaceComplexity: 'O(max(N, M))',
  },
  {
    problemNumber: 50,
    title: 'Reorder List',
    slug: 'reorder-list',
    description: `You are given the head of a singly linked-list. The list can be represented as: \`L0 → L1 → … → Ln - 1 → Ln\`.
Reorder the list to be: \`L0 → Ln → L1 → Ln - 1 → L2 → Ln - 2 → …\`.

You may not modify the values in the list's nodes. Only nodes themselves may be changed.`,
    difficulty: 'Medium',
    pattern: 'linked-lists',
    topicTags: ['Linked List', 'Two Pointers', 'Stack', 'Recursion'],
    companyTags: ['Amazon', 'Meta'],
    inputFormat: 'head = [1,2,3,4]',
    outputFormat: '[1,4,2,3]',
    constraints: `• 1 <= sz <= 5 * 10^4`,
    examples: [
      { input: 'head = [1,2,3,4]', output: '[1,4,2,3]', explanation: 'Reordered.' },
      { input: 'head = [1,2,3,4,5]', output: '[1,5,2,4,3]', explanation: 'Reordered.' },
    ],
    testCases: [
      { input: '[1,2,3,4]', expectedOutput: '[1,4,2,3]', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def reorderList(self, head: Optional[ListNode]) -> None: pass`,
      javascript: `function reorderList(head) {}`,
      java: `class Solution { public void reorderList(ListNode head) {} }`,
      cpp: `class Solution { public: void reorderList(ListNode* head) {} };`,
    },
    solutionCode: {
      python: `class Solution:
    def reorderList(self, head: Optional[ListNode]) -> None:
        if not head or not head.next: return
        slow = fast = head
        while fast and fast.next:
            slow = slow.next
            fast = fast.next.next
        prev = None
        curr = slow.next
        slow.next = None
        while curr:
            nxt = curr.next
            curr.next = prev
            prev = curr
            curr = nxt
        first, second = head, prev
        while second:
            t1, t2 = first.next, second.next
            first.next = second
            second.next = t1
            first, second = t1, t2`,
      javascript: `function reorderList(head) {
    if (!head || !head.next) return;
    let slow = head, fast = head;
    while (fast && fast.next) {
        slow = slow.next;
        fast = fast.next.next;
    }
    let prev = null, curr = slow.next;
    slow.next = null;
    while (curr) {
        const nxt = curr.next;
        curr.next = prev;
        prev = curr;
        curr = nxt;
    }
    let first = head, second = prev;
    while (second) {
        const t1 = first.next, t2 = second.next;
        first.next = second;
        second.next = t1;
        first = t1; second = t2;
    }
}`,
      java: `class Solution {
    public void reorderList(ListNode head) {
        if (head == null || head.next == null) return;
        ListNode slow = head, fast = head;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
        }
        ListNode prev = null, curr = slow.next;
        slow.next = null;
        while (curr != null) {
            ListNode nxt = curr.next;
            curr.next = prev;
            prev = curr;
            curr = nxt;
        }
        ListNode first = head, second = prev;
        while (second != null) {
            ListNode t1 = first.next, t2 = second.next;
            first.next = second;
            second.next = t1;
            first = t1; second = t2;
        }
    }
}`,
      cpp: `class Solution {
public:
    void reorderList(ListNode* head) {
        if (!head || !head->next) return;
        ListNode *slow = head, *fast = head;
        while (fast && fast->next) {
            slow = slow->next;
            fast = fast->next->next;
        }
        ListNode *prev = nullptr, *curr = slow->next;
        slow->next = nullptr;
        while (curr) {
            ListNode* nxt = curr->next;
            curr->next = prev;
            prev = curr;
            curr = nxt;
        }
        ListNode *first = head, *second = prev;
        while (second) {
            ListNode *t1 = first->next, *t2 = second->next;
            first->next = second;
            second->next = t1;
            first = t1; second = t2;
        }
    }
};`,
    },
    hints: ['1. Find the middle of the list. 2. Reverse the second half. 3. Merge the two halves alternately.'],
    editorial: `Combines 3 patterns: fast/slow pointer middle finding, in-place list reversal, and interleaving two lists. Time: O(N), Space: O(1).`,
    expectedTimeComplexity: 'O(N)',
    expectedSpaceComplexity: 'O(1)',
  },
];
