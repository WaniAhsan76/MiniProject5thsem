export const problemsPart2 = [
  // 51-56: Stacks
  {
    problemNumber: 51,
    title: 'Valid Parentheses',
    slug: 'valid-parentheses',
    description: `Given a string \`s\` containing just the characters \`'('\`, \`')'\`, \`'{'\`, \`'}'\`, \`'['\` and \`']'\`, determine if the input string is valid.

An input string is valid if:
1. Open brackets must be closed by the same type of brackets.
2. Open brackets must be closed in the correct order.
3. Every close bracket has a corresponding open bracket of the same type.`,
    difficulty: 'Easy',
    pattern: 'stacks',
    topicTags: ['String', 'Stack'],
    companyTags: ['Amazon', 'Google', 'Meta', 'Microsoft', 'Apple', 'Adobe', 'TCS', 'Infosys', 'Wipro', 'Accenture', 'Zoho'],
    inputFormat: 's = "()[]{}"',
    outputFormat: 'true',
    constraints: `• 1 <= s.length <= 10^4
• s consists of parentheses only '()[]{}'.`,
    examples: [
      { input: 's = "()[]{}"', output: 'true', explanation: 'All brackets match in correct order.' },
      { input: 's = "(]"', output: 'false', explanation: 'Mismatched closing bracket.' },
    ],
    testCases: [
      { input: '"()[]{}"', expectedOutput: 'true', isHidden: false },
      { input: '"(]"', expectedOutput: 'false', isHidden: false },
      { input: '"([)]"', expectedOutput: 'false', isHidden: true },
      { input: '"{[]}"', expectedOutput: 'true', isHidden: true },
    ],
    starterCode: {
      python: `class Solution:
    def isValid(self, s: str) -> bool: pass`,
      javascript: `function isValid(s) {}`,
      java: `class Solution { public boolean isValid(String s) { return false; } }`,
      cpp: `class Solution { public: bool isValid(string s) { return false; } };`,
    },
    solutionCode: {
      python: `class Solution:
    def isValid(self, s: str) -> bool:
        stack = []
        mapping = {')': '(', '}': '{', ']': '['}
        for char in s:
            if char in mapping:
                top = stack.pop() if stack else '#'
                if mapping[char] != top: return False
            else:
                stack.append(char)
        return not stack`,
      javascript: `function isValid(s) {
    const stack = [], map = { ')': '(', '}': '{', ']': '[' };
    for (const c of s) {
        if (map[c]) {
            if (stack.pop() !== map[c]) return false;
        } else stack.push(c);
    }
    return stack.length === 0;
}`,
      java: `import java.util.Stack;
class Solution {
    public boolean isValid(String s) {
        Stack<Character> stack = new Stack<>();
        for (char c : s.toCharArray()) {
            if (c == '(') stack.push(')');
            else if (c == '{') stack.push('}');
            else if (c == '[') stack.push(']');
            else if (stack.isEmpty() || stack.pop() != c) return false;
        }
        return stack.isEmpty();
    }
}`,
      cpp: `class Solution {
public:
    bool isValid(string s) {
        stack<char> st;
        for (char c : s) {
            if (c == '(') st.push(')');
            else if (c == '{') st.push('}');
            else if (c == '[') st.push(']');
            else {
                if (st.empty() || st.top() != c) return false;
                st.pop();
            }
        }
        return st.empty();
    }
};`,
    },
    hints: ['Push expected closing brackets onto stack and verify matches when encountering closing characters.'],
    editorial: `Use a Stack to match matching closing parentheses in LIFO order. Time: O(N), Space: O(N).`,
    expectedTimeComplexity: 'O(N)',
    expectedSpaceComplexity: 'O(N)',
  },
  {
    problemNumber: 52,
    title: 'Min Stack',
    slug: 'min-stack',
    description: `Design a stack that supports push, pop, top, and retrieving the minimum element in constant time.

Implement the \`MinStack\` class:
- \`MinStack()\` initializes the stack object.
- \`void push(int val)\` pushes the element val onto the stack.
- \`void pop()\` removes the element on the top of the stack.
- \`int top()\` gets the top element of the stack.
- \`int getMin()\` retrieves the minimum element in the stack.

You must implement a solution with \`O(1)\` time complexity for each function.`,
    difficulty: 'Medium',
    pattern: 'stacks',
    topicTags: ['Stack', 'Design'],
    companyTags: ['Amazon', 'Bloomberg', 'Microsoft'],
    inputFormat: '["MinStack","push","push","push","getMin","pop","top","getMin"]\n[[],[-2],[0],[-3],[],[],[],[]]',
    outputFormat: '[null,null,null,null,-3,null,0,-2]',
    constraints: `• Methods pop, top and getMin operations will always be called on non-empty stacks.`,
    examples: [
      { input: 'push(-2), push(0), push(-3), getMin(), pop(), top(), getMin()', output: 'getMin() = -3, top() = 0, getMin() = -2', explanation: 'Constant time retrieval of min.' },
    ],
    testCases: [
      { input: '["MinStack","push","push","push","getMin","pop","top","getMin"]\n[[],[-2],[0],[-3],[],[],[],[]]', expectedOutput: '[null,null,null,null,-3,null,0,-2]', isHidden: false },
    ],
    starterCode: {
      python: `class MinStack:
    def __init__(self): pass
    def push(self, val: int) -> None: pass
    def pop(self) -> None: pass
    def top(self) -> int: pass
    def getMin(self) -> int: pass`,
      javascript: `class MinStack {
    constructor() {}
    push(val) {}
    pop() {}
    top() {}
    getMin() {}
}`,
      java: `class MinStack {
    public MinStack() {}
    public void push(int val) {}
    public void pop() {}
    public int top() { return 0; }
    public int getMin() { return 0; }
}`,
      cpp: `class MinStack {
public:
    MinStack() {}
    void push(int val) {}
    void pop() {}
    int top() { return 0; }
    int getMin() { return 0; }
};`,
    },
    solutionCode: {
      python: `class MinStack:
    def __init__(self):
        self.stack = []
        self.min_stack = []
    def push(self, val: int) -> None:
        self.stack.append(val)
        val = min(val, self.min_stack[-1] if self.min_stack else val)
        self.min_stack.append(val)
    def pop(self) -> None:
        self.stack.pop()
        self.min_stack.pop()
    def top(self) -> int:
        return self.stack[-1]
    def getMin(self) -> int:
        return self.min_stack[-1]`,
      javascript: `class MinStack {
    constructor() {
        this.stack = [];
        this.minStack = [];
    }
    push(val) {
        this.stack.push(val);
        const minVal = this.minStack.length === 0 ? val : Math.min(val, this.minStack[this.minStack.length - 1]);
        this.minStack.push(minVal);
    }
    pop() {
        this.stack.pop();
        this.minStack.pop();
    }
    top() { return this.stack[this.stack.length - 1]; }
    getMin() { return this.minStack[this.minStack.length - 1]; }
}`,
      java: `import java.util.Stack;
class MinStack {
    private Stack<Integer> stack = new Stack<>();
    private Stack<Integer> minStack = new Stack<>();
    public void push(int val) {
        stack.push(val);
        if (minStack.isEmpty() || val <= minStack.peek()) minStack.push(val);
        else minStack.push(minStack.peek());
    }
    public void pop() {
        stack.pop();
        minStack.pop();
    }
    public int top() { return stack.peek(); }
    public int getMin() { return minStack.peek(); }
}`,
      cpp: `class MinStack {
    stack<int> st, minSt;
public:
    void push(int val) {
        st.push(val);
        if (minSt.empty() || val <= minSt.top()) minSt.push(val);
        else minSt.push(minSt.top());
    }
    void pop() {
        st.pop();
        minSt.pop();
    }
    int top() { return st.top(); }
    int getMin() { return minSt.top(); }
};`,
    },
    hints: ['Pair each element with the minimum value observed up to that element using an auxiliary minStack.'],
    editorial: `Using a parallel min-stack maintains the running minimum at every stack depth in O(1) time for all operations.`,
    expectedTimeComplexity: 'O(1) for all ops',
    expectedSpaceComplexity: 'O(N)',
  },
  {
    problemNumber: 53,
    title: 'Evaluate Reverse Polish Notation',
    slug: 'evaluate-reverse-polish-notation',
    description: `You are given an array of strings \`tokens\` that represents an arithmetic expression in a Reverse Polish Notation.

Evaluate the expression. Return *an integer that represents the value of the expression*.`,
    difficulty: 'Medium',
    pattern: 'stacks',
    topicTags: ['Array', 'Math', 'Stack'],
    companyTags: ['Amazon', 'Google', 'LinkedIn', 'Zoho'],
    inputFormat: 'tokens = ["2","1","+","3","*"]',
    outputFormat: '9',
    constraints: `• ((2 + 1) * 3) = 9.`,
    examples: [
      { input: 'tokens = ["2","1","+","3","*"]', output: '9', explanation: '((2 + 1) * 3) = 9.' },
      { input: 'tokens = ["4","13","5","/","+"]', output: '6', explanation: '(4 + (13 / 5)) = 6.' },
    ],
    testCases: [
      { input: '["2","1","+","3","*"]', expectedOutput: '9', isHidden: false },
      { input: '["4","13","5","/","+"]', expectedOutput: '6', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def evalRPN(self, tokens: list[str]) -> int: pass`,
      javascript: `function evalRPN(tokens) {}`,
      java: `class Solution { public int evalRPN(String[] tokens) { return 0; } }`,
      cpp: `class Solution { public: int evalRPN(vector<string>& tokens) { return 0; } };`,
    },
    solutionCode: {
      python: `class Solution:
    def evalRPN(self, tokens: list[str]) -> int:
        stack = []
        for t in tokens:
            if t == "+": stack.append(stack.pop() + stack.pop())
            elif t == "-":
                b, a = stack.pop(), stack.pop()
                stack.append(a - b)
            elif t == "*": stack.append(stack.pop() * stack.pop())
            elif t == "/":
                b, a = stack.pop(), stack.pop()
                stack.append(int(a / b))
            else: stack.append(int(t))
        return stack[0]`,
      javascript: `function evalRPN(tokens) {
    const stack = [];
    for (const t of tokens) {
        if (t === "+") stack.push(stack.pop() + stack.pop());
        else if (t === "-") {
            const b = stack.pop(), a = stack.pop();
            stack.push(a - b);
        } else if (t === "*") stack.push(stack.pop() * stack.pop());
        else if (t === "/") {
            const b = stack.pop(), a = stack.pop();
            stack.push(Math.trunc(a / b));
        } else stack.push(Number(t));
    }
    return stack[0];
}`,
      java: `import java.util.Stack;
class Solution {
    public int evalRPN(String[] tokens) {
        Stack<Integer> stack = new Stack<>();
        for (String t : tokens) {
            if ("+-*/".contains(t) && t.length() == 1) {
                int b = stack.pop(), a = stack.pop();
                if (t.equals("+")) stack.push(a + b);
                else if (t.equals("-")) stack.push(a - b);
                else if (t.equals("*")) stack.push(a * b);
                else stack.push(a / b);
            } else stack.push(Integer.parseInt(t));
        }
        return stack.pop();
    }
}`,
      cpp: `class Solution {
public:
    int evalRPN(vector<string>& tokens) {
        stack<long long> st;
        for (const string& t : tokens) {
            if (t == "+" || t == "-" || t == "*" || t == "/") {
                long long b = st.top(); st.pop();
                long long a = st.top(); st.pop();
                if (t == "+") st.push(a + b);
                else if (t == "-") st.push(a - b);
                else if (t == "*") st.push(a * b);
                else st.push(a / b);
            } else st.push(stoll(t));
        }
        return st.top();
    }
};`,
    },
    hints: ['Operands are pushed to stack; operators pop two operands, compute, and push result back.'],
    editorial: `Evaluate postfix expressions in O(N) using a stack.`,
    expectedTimeComplexity: 'O(N)',
    expectedSpaceComplexity: 'O(N)',
  },
  {
    problemNumber: 54,
    title: 'Daily Temperatures',
    slug: 'daily-temperatures',
    description: `Given an array of integers \`temperatures\` represents the daily temperatures, return *an array* \`answer\` *such that* \`answer[i]\` *is the number of days you have to wait after the* \`i\`-th *day to get a warmer temperature*. If there is no future day for which this is possible, keep \`answer[i] == 0\` instead.`,
    difficulty: 'Medium',
    pattern: 'monotonic-stack',
    topicTags: ['Array', 'Stack', 'Monotonic Stack'],
    companyTags: ['Amazon', 'Meta', 'Google', 'Flipkart'],
    inputFormat: 'temperatures = [73,74,75,71,69,72,76,73]',
    outputFormat: '[1,1,4,2,1,1,0,0]',
    constraints: `• 1 <= temperatures.length <= 10^5`,
    examples: [
      { input: 'temperatures = [73,74,75,71,69,72,76,73]', output: '[1,1,4,2,1,1,0,0]', explanation: 'Next warmer day distances.' },
    ],
    testCases: [
      { input: '[73,74,75,71,69,72,76,73]', expectedOutput: '[1,1,4,2,1,1,0,0]', isHidden: false },
      { input: '[30,40,50,60]', expectedOutput: '[1,1,1,0]', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def dailyTemperatures(self, temperatures: list[int]) -> list[int]: pass`,
      javascript: `function dailyTemperatures(temperatures) {}`,
      java: `class Solution { public int[] dailyTemperatures(int[] temperatures) { return new int[]{}; } }`,
      cpp: `class Solution { public: vector<int> dailyTemperatures(vector<int>& temperatures) { return {}; } };`,
    },
    solutionCode: {
      python: `class Solution:
    def dailyTemperatures(self, temperatures: list[int]) -> list[int]:
        res = [0] * len(temperatures)
        stack = [] # indices
        for i, t in enumerate(temperatures):
            while stack and temperatures[stack[-1]] < t:
                prev_i = stack.pop()
                res[prev_i] = i - prev_i
            stack.append(i)
        return res`,
      javascript: `function dailyTemperatures(temperatures) {
    const res = new Array(temperatures.length).fill(0);
    const stack = [];
    for (let i = 0; i < temperatures.length; i++) {
        while (stack.length && temperatures[stack[stack.length - 1]] < temperatures[i]) {
            const prev = stack.pop();
            res[prev] = i - prev;
        }
        stack.push(i);
    }
    return res;
}`,
      java: `import java.util.Stack;
class Solution {
    public int[] dailyTemperatures(int[] temperatures) {
        int[] res = new int[temperatures.length];
        Stack<Integer> stack = new Stack<>();
        for (int i = 0; i < temperatures.length; i++) {
            while (!stack.isEmpty() && temperatures[stack.peek()] < temperatures[i]) {
                int prev = stack.pop();
                res[prev] = i - prev;
            }
            stack.push(i);
        }
        return res;
    }
}`,
      cpp: `class Solution {
public:
    vector<int> dailyTemperatures(vector<int>& temperatures) {
        vector<int> res(temperatures.size(), 0);
        stack<int> st;
        for (int i = 0; i < temperatures.size(); i++) {
            while (!st.empty() && temperatures[st.top()] < temperatures[i]) {
                int prev = st.top(); st.pop();
                res[prev] = i - prev;
            }
            st.push(i);
        }
        return res;
    }
};`,
    },
    hints: ['Store indices in a decreasing monotonic stack. Pop indices when a warmer temperature arrives.'],
    editorial: `Monotonic decreasing stack of indices resolves next greater element distances in linear O(N) time.`,
    expectedTimeComplexity: 'O(N)',
    expectedSpaceComplexity: 'O(N)',
  },
  {
    problemNumber: 55,
    title: 'Largest Rectangle in Histogram',
    slug: 'largest-rectangle-in-histogram',
    description: `Given an array of integers \`heights\` representing the histogram's bar height where the width of each bar is \`1\`, return *the area of the largest rectangle in the histogram*.`,
    difficulty: 'Hard',
    pattern: 'monotonic-stack',
    topicTags: ['Array', 'Stack', 'Monotonic Stack'],
    companyTags: ['Amazon', 'Google', 'Meta', 'Adobe'],
    inputFormat: 'heights = [2,1,5,6,2,3]',
    outputFormat: '10',
    constraints: `• 1 <= heights.length <= 10^5`,
    examples: [
      { input: 'heights = [2,1,5,6,2,3]', output: '10', explanation: 'Max area is between bars 5 and 6: 5 * 2 = 10.' },
    ],
    testCases: [
      { input: '[2,1,5,6,2,3]', expectedOutput: '10', isHidden: false },
      { input: '[2,4]', expectedOutput: '4', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def largestRectangleArea(self, heights: list[int]) -> int: pass`,
      javascript: `function largestRectangleArea(heights) {}`,
      java: `class Solution { public int largestRectangleArea(int[] heights) { return 0; } }`,
      cpp: `class Solution { public: int largestRectangleArea(vector<int>& heights) { return 0; } };`,
    },
    solutionCode: {
      python: `class Solution:
    def largestRectangleArea(self, heights: list[int]) -> int:
        stack = []
        max_area = 0
        heights.append(0)
        for i, h in enumerate(heights):
            while stack and heights[stack[-1]] >= h:
                height = heights[stack.pop()]
                width = i if not stack else i - stack[-1] - 1
                max_area = max(max_area, height * width)
            stack.append(i)
        heights.pop()
        return max_area`,
      javascript: `function largestRectangleArea(heights) {
    const stack = [];
    let maxArea = 0;
    const hArr = [...heights, 0];
    for (let i = 0; i < hArr.length; i++) {
        while (stack.length && hArr[stack[stack.length - 1]] >= hArr[i]) {
            const h = hArr[stack.pop()];
            const w = stack.length === 0 ? i : i - stack[stack.length - 1] - 1;
            maxArea = Math.max(maxArea, h * w);
        }
        stack.push(i);
    }
    return maxArea;
}`,
      java: `import java.util.Stack;
class Solution {
    public int largestRectangleArea(int[] heights) {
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
      cpp: `class Solution {
public:
    int largestRectangleArea(vector<int>& heights) {
        stack<int> st;
        int maxArea = 0, n = heights.size();
        for (int i = 0; i <= n; i++) {
            int h = (i == n) ? 0 : heights[i];
            while (!st.empty() && heights[st.top()] >= h) {
                int height = heights[st.top()]; st.pop();
                int width = st.empty() ? i : i - 1 - st.top();
                maxArea = max(maxArea, height * width);
            }
            st.push(i);
        }
        return maxArea;
    }
};`,
    },
    hints: ['For each bar of height h, what is the widest interval where all bars are >= h?'],
    editorial: `Using a monotonic increasing stack, calculate max rectangle with each bar as the shortest bar in O(N) time.`,
    expectedTimeComplexity: 'O(N)',
    expectedSpaceComplexity: 'O(N)',
  },
  {
    problemNumber: 56,
    title: 'Implement Queue using Stacks',
    slug: 'implement-queue-using-stacks',
    description: `Implement a first in first out (FIFO) queue using only two stacks. The implemented queue should support all the functions of a normal queue (\`push\`, \`peek\`, \`pop\`, and \`empty\`).`,
    difficulty: 'Easy',
    pattern: 'stacks',
    topicTags: ['Stack', 'Design', 'Queue'],
    companyTags: ['Amazon', 'Microsoft', 'Bloomberg'],
    inputFormat: '["MyQueue", "push", "push", "peek", "pop", "empty"]\n[[], [1], [2], [], [], []]',
    outputFormat: '[null, null, null, 1, 1, false]',
    constraints: `• All calls to pop and peek are valid.`,
    examples: [
      { input: 'push(1), push(2), peek(), pop(), empty()', output: 'peek=1, pop=1, empty=false', explanation: 'FIFO behavior simulated with 2 stacks.' },
    ],
    testCases: [
      { input: '["MyQueue","push","push","peek","pop","empty"]\n[[],[1],[2],[],[],[]]', expectedOutput: '[null,null,null,1,1,false]', isHidden: false },
    ],
    starterCode: {
      python: `class MyQueue:
    def __init__(self): pass
    def push(self, x: int) -> None: pass
    def pop(self) -> int: pass
    def peek(self) -> int: pass
    def empty(self) -> bool: pass`,
      javascript: `class MyQueue {
    constructor() {}
    push(x) {}
    pop() {}
    peek() {}
    empty() {}
}`,
      java: `class MyQueue {
    public MyQueue() {}
    public void push(int x) {}
    public int pop() { return 0; }
    public int peek() { return 0; }
    public boolean empty() { return false; }
}`,
      cpp: `class MyQueue {
public:
    MyQueue() {}
    void push(int x) {}
    int pop() { return 0; }
    int peek() { return 0; }
    bool empty() { return false; }
};`,
    },
    solutionCode: {
      python: `class MyQueue:
    def __init__(self):
        self.in_stack = []
        self.out_stack = []
    def push(self, x: int) -> None:
        self.in_stack.append(x)
    def pop(self) -> int:
        self.peek()
        return self.out_stack.pop()
    def peek(self) -> int:
        if not self.out_stack:
            while self.in_stack:
                self.out_stack.append(self.in_stack.pop())
        return self.out_stack[-1]
    def empty(self) -> bool:
        return not self.in_stack and not self.out_stack`,
      javascript: `class MyQueue {
    constructor() { this.in = []; this.out = []; }
    push(x) { this.in.push(x); }
    pop() { this.peek(); return this.out.pop(); }
    peek() {
        if (!this.out.length) {
            while (this.in.length) this.out.push(this.in.pop());
        }
        return this.out[this.out.length - 1];
    }
    empty() { return !this.in.length && !this.out.length; }
}`,
      java: `import java.util.Stack;
class MyQueue {
    Stack<Integer> in = new Stack<>(), out = new Stack<>();
    public void push(int x) { in.push(x); }
    public int pop() { peek(); return out.pop(); }
    public int peek() {
        if (out.isEmpty()) {
            while (!in.isEmpty()) out.push(in.pop());
        }
        return out.peek();
    }
    public boolean empty() { return in.isEmpty() && out.isEmpty(); }
}`,
      cpp: `class MyQueue {
    stack<int> in, out;
public:
    void push(int x) { in.push(x); }
    int pop() { int v = peek(); out.pop(); return v; }
    int peek() {
        if (out.empty()) {
            while (!in.empty()) { out.push(in.top()); in.pop(); }
        }
        return out.top();
    }
    bool empty() { return in.empty() && out.empty(); }
};`,
    },
    hints: ['Use an input stack and output stack. Transfer elements when output stack is empty.'],
    editorial: `Amortized O(1) operations by lazy transfer from input stack to output stack.`,
    expectedTimeComplexity: 'Amortized O(1)',
    expectedSpaceComplexity: 'O(N)',
  },

  // 57-62: Recursion & Backtracking
  {
    problemNumber: 57,
    title: 'Subsets',
    slug: 'subsets',
    description: `Given an integer array \`nums\` of **unique** elements, return *all possible subsets (the power set)*.

The solution set **must not** contain duplicate subsets. Return the solution in **any order**.`,
    difficulty: 'Medium',
    pattern: 'recursion-backtracking',
    topicTags: ['Array', 'Backtracking', 'Bit Manipulation'],
    companyTags: ['Meta', 'Amazon', 'Google', 'Infosys', 'Zoho'],
    inputFormat: 'nums = [1,2,3]',
    outputFormat: '[[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]]',
    constraints: `• 1 <= nums.length <= 10`,
    examples: [
      { input: 'nums = [1,2,3]', output: '[[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]]', explanation: 'All 8 subsets.' },
    ],
    testCases: [
      { input: '[1,2,3]', expectedOutput: '[[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]]', isHidden: false },
      { input: '[0]', expectedOutput: '[[],[0]]', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def subsets(self, nums: list[int]) -> list[list[int]]: pass`,
      javascript: `function subsets(nums) {}`,
      java: `class Solution { public List<List<Integer>> subsets(int[] nums) { return new ArrayList<>(); } }`,
      cpp: `class Solution { public: vector<vector<int>> subsets(vector<int>& nums) { return {}; } };`,
    },
    solutionCode: {
      python: `class Solution:
    def subsets(self, nums: list[int]) -> list[list[int]]:
        res = []
        def backtrack(start, path):
            res.append(list(path))
            for i in range(start, len(nums)):
                path.append(nums[i])
                backtrack(i + 1, path)
                path.pop()
        backtrack(0, [])
        return res`,
      javascript: `function subsets(nums) {
    const res = [];
    function backtrack(start, path) {
        res.push([...path]);
        for (let i = start; i < nums.length; i++) {
            path.push(nums[i]);
            backtrack(i + 1, path);
            path.pop();
        }
    }
    backtrack(0, []);
    return res;
}`,
      java: `import java.util.*;
class Solution {
    public List<List<Integer>> subsets(int[] nums) {
        List<List<Integer>> res = new ArrayList<>();
        backtrack(0, nums, new ArrayList<>(), res);
        return res;
    }
    private void backtrack(int start, int[] nums, List<Integer> path, List<List<Integer>> res) {
        res.add(new ArrayList<>(path));
        for (int i = start; i < nums.length; i++) {
            path.add(nums[i]);
            backtrack(i + 1, nums, path, res);
            path.remove(path.size() - 1);
        }
    }
}`,
      cpp: `class Solution {
public:
    vector<vector<int>> subsets(vector<int>& nums) {
        vector<vector<int>> res;
        vector<int> path;
        backtrack(0, nums, path, res);
        return res;
    }
    void backtrack(int start, vector<int>& nums, vector<int>& path, vector<vector<int>>& res) {
        res.push_back(path);
        for (int i = start; i < nums.size(); i++) {
            path.push_back(nums[i]);
            backtrack(i + 1, nums, path, res);
            path.pop_back();
        }
    }
};`,
    },
    hints: ['Include/exclude decision or for-loop recursion starting from index.'],
    editorial: `Generates all 2^N subsets via backtracking in O(N * 2^N) time.`,
    expectedTimeComplexity: 'O(N * 2^N)',
    expectedSpaceComplexity: 'O(N)',
  },
  {
    problemNumber: 58,
    title: 'Permutations',
    slug: 'permutations',
    description: `Given an array \`nums\` of distinct integers, return *all the possible permutations*. You can return the answer in **any order**.`,
    difficulty: 'Medium',
    pattern: 'recursion-backtracking',
    topicTags: ['Array', 'Backtracking'],
    companyTags: ['Amazon', 'Microsoft', 'Google'],
    inputFormat: 'nums = [1,2,3]',
    outputFormat: '[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]',
    constraints: `• 1 <= nums.length <= 6`,
    examples: [
      { input: 'nums = [1,2,3]', output: '6 permutations', explanation: 'All orderings.' },
    ],
    testCases: [
      { input: '[1,2,3]', expectedOutput: '[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]', isHidden: false },
      { input: '[0,1]', expectedOutput: '[[0,1],[1,0]]', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def permute(self, nums: list[int]) -> list[list[int]]: pass`,
      javascript: `function permute(nums) {}`,
      java: `class Solution { public List<List<Integer>> permute(int[] nums) { return new ArrayList<>(); } }`,
      cpp: `class Solution { public: vector<vector<int>> permute(vector<int>& nums) { return {}; } };`,
    },
    solutionCode: {
      python: `class Solution:
    def permute(self, nums: list[int]) -> list[list[int]]:
        res = []
        def backtrack(path, used):
            if len(path) == len(nums):
                res.append(list(path))
                return
            for num in nums:
                if num in used: continue
                used.add(num)
                path.append(num)
                backtrack(path, used)
                path.pop()
                used.remove(num)
        backtrack([], set())
        return res`,
      javascript: `function permute(nums) {
    const res = [];
    const used = new Array(nums.length).fill(false);
    function backtrack(path) {
        if (path.length === nums.length) { res.push([...path]); return; }
        for (let i = 0; i < nums.length; i++) {
            if (used[i]) continue;
            used[i] = true;
            path.push(nums[i]);
            backtrack(path);
            path.pop();
            used[i] = false;
        }
    }
    backtrack([]);
    return res;
}`,
      java: `import java.util.*;
class Solution {
    public List<List<Integer>> permute(int[] nums) {
        List<List<Integer>> res = new ArrayList<>();
        backtrack(nums, new ArrayList<>(), new boolean[nums.length], res);
        return res;
    }
    private void backtrack(int[] nums, List<Integer> path, boolean[] used, List<List<Integer>> res) {
        if (path.size() == nums.length) { res.add(new ArrayList<>(path)); return; }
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
      cpp: `class Solution {
public:
    vector<vector<int>> permute(vector<int>& nums) {
        vector<vector<int>> res;
        vector<int> path;
        vector<bool> used(nums.size(), false);
        backtrack(nums, path, used, res);
        return res;
    }
    void backtrack(vector<int>& nums, vector<int>& path, vector<bool>& used, vector<vector<int>>& res) {
        if (path.size() == nums.size()) { res.push_back(path); return; }
        for (int i = 0; i < nums.size(); i++) {
            if (used[i]) continue;
            used[i] = true;
            path.push_back(nums[i]);
            backtrack(nums, path, used, res);
            path.pop_back();
            used[i] = false;
        }
    }
};`,
    },
    hints: ['Track used elements with boolean array. Backtrack when path length equals N.'],
    editorial: `Generates all N! permutations with state unmarking during backtrack. Time: O(N * N!).`,
    expectedTimeComplexity: 'O(N * N!)',
    expectedSpaceComplexity: 'O(N)',
  },
  {
    problemNumber: 59,
    title: 'Combination Sum',
    slug: 'combination-sum',
    description: `Given an array of **distinct** integers \`candidates\` and a target integer \`target\`, return *a list of all **unique combinations** of* \`candidates\` *where the chosen numbers sum to* \`target\`.

The **same** repeated number may be chosen from \`candidates\` an **unlimited number of times**.`,
    difficulty: 'Medium',
    pattern: 'recursion-backtracking',
    topicTags: ['Array', 'Backtracking'],
    companyTags: ['Amazon', 'Google', 'Meta'],
    inputFormat: 'candidates = [2,3,6,7], target = 7',
    outputFormat: '[[2,2,3],[7]]',
    constraints: `• 1 <= candidates.length <= 30`,
    examples: [
      { input: 'candidates = [2,3,6,7], target = 7', output: '[[2,2,3],[7]]', explanation: '2+2+3=7 and 7=7.' },
    ],
    testCases: [
      { input: '[2,3,6,7]\n7', expectedOutput: '[[2,2,3],[7]]', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def combinationSum(self, candidates: list[int], target: int) -> list[list[int]]: pass`,
      javascript: `function combinationSum(candidates, target) {}`,
      java: `class Solution { public List<List<Integer>> combinationSum(int[] candidates, int target) { return new ArrayList<>(); } }`,
      cpp: `class Solution { public: vector<vector<int>> combinationSum(vector<int>& candidates, int target) { return {}; } };`,
    },
    solutionCode: {
      python: `class Solution:
    def combinationSum(self, candidates: list[int], target: int) -> list[list[int]]:
        res = []
        def dfs(i, cur, total):
            if total == target:
                res.append(list(cur))
                return
            if i >= len(candidates) or total > target:
                return
            cur.append(candidates[i])
            dfs(i, cur, total + candidates[i])
            cur.pop()
            dfs(i + 1, cur, total)
        dfs(0, [], 0)
        return res`,
      javascript: `function combinationSum(candidates, target) {
    const res = [];
    function dfs(i, cur, total) {
        if (total === target) { res.push([...cur]); return; }
        if (i >= candidates.length || total > target) return;
        cur.push(candidates[i]);
        dfs(i, cur, total + candidates[i]);
        cur.pop();
        dfs(i + 1, cur, total);
    }
    dfs(0, [], 0);
    return res;
}`,
      java: `import java.util.*;
class Solution {
    public List<List<Integer>> combinationSum(int[] candidates, int target) {
        List<List<Integer>> res = new ArrayList<>();
        dfs(0, 0, candidates, target, new ArrayList<>(), res);
        return res;
    }
    private void dfs(int i, int total, int[] candidates, int target, List<Integer> cur, List<List<Integer>> res) {
        if (total == target) { res.add(new ArrayList<>(cur)); return; }
        if (i >= candidates.length || total > target) return;
        cur.add(candidates[i]);
        dfs(i, total + candidates[i], candidates, target, cur, res);
        cur.remove(cur.size() - 1);
        dfs(i + 1, total, candidates, target, cur, res);
    }
}`,
      cpp: `class Solution {
public:
    vector<vector<int>> combinationSum(vector<int>& candidates, int target) {
        vector<vector<int>> res;
        vector<int> cur;
        dfs(0, 0, candidates, target, cur, res);
        return res;
    }
    void dfs(int i, int total, vector<int>& c, int target, vector<int>& cur, vector<vector<int>>& res) {
        if (total == target) { res.push_back(cur); return; }
        if (i >= c.size() || total > target) return;
        cur.push_back(c[i]);
        dfs(i, total + c[i], c, target, cur, res);
        cur.pop_back();
        dfs(i + 1, total, c, target, cur, res);
    }
};`,
    },
    hints: ['Decision tree: either include the current candidate again (allowing reuse) or move to the next candidate.'],
    editorial: `Recursive decision tree exploring choosing candidate i vs moving to i + 1.`,
    expectedTimeComplexity: 'O(2^target)',
    expectedSpaceComplexity: 'O(target)',
  },
  {
    problemNumber: 60,
    title: 'Letter Combinations of a Phone Number',
    slug: 'letter-combinations-of-a-phone-number',
    description: `Given a string containing digits from \`2-9\` inclusive, return all possible letter combinations that the number could represent. Return the answer in **any order**.`,
    difficulty: 'Medium',
    pattern: 'recursion-backtracking',
    topicTags: ['Hash Table', 'String', 'Backtracking'],
    companyTags: ['Amazon', 'Google', 'Microsoft'],
    inputFormat: 'digits = "23"',
    outputFormat: '["ad","ae","af","bd","be","bf","cd","ce","cf"]',
    constraints: `• 0 <= digits.length <= 4`,
    examples: [
      { input: 'digits = "23"', output: '["ad","ae","af","bd","be","bf","cd","ce","cf"]', explanation: 'All combinations.' },
    ],
    testCases: [
      { input: '"23"', expectedOutput: '["ad","ae","af","bd","be","bf","cd","ce","cf"]', isHidden: false },
      { input: '""', expectedOutput: '[]', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def letterCombinations(self, digits: str) -> list[str]: pass`,
      javascript: `function letterCombinations(digits) {}`,
      java: `class Solution { public List<String> letterCombinations(String digits) { return new ArrayList<>(); } }`,
      cpp: `class Solution { public: vector<string> letterCombinations(string digits) { return {}; } };`,
    },
    solutionCode: {
      python: `class Solution:
    def letterCombinations(self, digits: str) -> list[str]:
        if not digits: return []
        mapping = {"2": "abc", "3": "def", "4": "ghi", "5": "jkl", "6": "mno", "7": "pqrs", "8": "tuv", "9": "wxyz"}
        res = []
        def backtrack(i, path):
            if i == len(digits):
                res.append(path)
                return
            for char in mapping[digits[i]]:
                backtrack(i + 1, path + char)
        backtrack(0, "")
        return res`,
      javascript: `function letterCombinations(digits) {
    if (!digits) return [];
    const map = { 2: "abc", 3: "def", 4: "ghi", 5: "jkl", 6: "mno", 7: "pqrs", 8: "tuv", 9: "wxyz" };
    const res = [];
    function backtrack(i, path) {
        if (i === digits.length) { res.push(path); return; }
        for (const c of map[digits[i]]) backtrack(i + 1, path + c);
    }
    backtrack(0, "");
    return res;
}`,
      java: `import java.util.*;
class Solution {
    public List<String> letterCombinations(String digits) {
        List<String> res = new ArrayList<>();
        if (digits.length() == 0) return res;
        String[] map = {"", "", "abc", "def", "ghi", "jkl", "mno", "pqrs", "tuv", "wxyz"};
        backtrack(0, digits, new StringBuilder(), map, res);
        return res;
    }
    private void backtrack(int idx, String digits, StringBuilder sb, String[] map, List<String> res) {
        if (idx == digits.length()) { res.add(sb.toString()); return; }
        String letters = map[digits.charAt(idx) - '0'];
        for (char c : letters.toCharArray()) {
            sb.append(c);
            backtrack(idx + 1, digits, sb, map, res);
            sb.deleteCharAt(sb.length() - 1);
        }
    }
}`,
      cpp: `class Solution {
public:
    vector<string> letterCombinations(string digits) {
        if (digits.empty()) return {};
        vector<string> map = {"", "", "abc", "def", "ghi", "jkl", "mno", "pqrs", "tuv", "wxyz"};
        vector<string> res;
        string cur = "";
        backtrack(0, digits, cur, map, res);
        return res;
    }
    void backtrack(int idx, string& digits, string& cur, vector<string>& map, vector<string>& res) {
        if (idx == digits.size()) { res.push_back(cur); return; }
        for (char c : map[digits[idx] - '0']) {
            cur.push_back(c);
            backtrack(idx + 1, digits, cur, map, res);
            cur.pop_back();
        }
    }
};`,
    },
    hints: ['Map each digit to letters and recurse through each position.'],
    editorial: `Tree search branching 3 to 4 times per digit level in O(4^N) time.`,
    expectedTimeComplexity: 'O(4^N)',
    expectedSpaceComplexity: 'O(N)',
  },
  {
    problemNumber: 61,
    title: 'N-Queens',
    slug: 'n-queens',
    description: `The **n-queens** puzzle is the problem of placing \`n\` queens on an \`n x n\` chessboard such that no two queens attack each other.

Given an integer \`n\`, return *all distinct solutions to the **n-queens puzzle***.`,
    difficulty: 'Hard',
    pattern: 'recursion-backtracking',
    topicTags: ['Array', 'Backtracking'],
    companyTags: ['Amazon', 'Google', 'Meta'],
    inputFormat: 'n = 4',
    outputFormat: '[[".Q..","...Q","Q...","..Q."],["..Q.","Q...","...Q",".Q.."]]',
    constraints: `• 1 <= n <= 9`,
    examples: [
      { input: 'n = 4', output: '2 solutions', explanation: '2 distinct valid board configurations.' },
    ],
    testCases: [
      { input: '4', expectedOutput: '[[".Q..","...Q","Q...","..Q."],["..Q.","Q...","...Q",".Q.."]]', isHidden: false },
      { input: '1', expectedOutput: '[["Q"]]', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def solveNQueens(self, n: int) -> list[list[str]]: pass`,
      javascript: `function solveNQueens(n) {}`,
      java: `class Solution { public List<List<String>> solveNQueens(int n) { return new ArrayList<>(); } }`,
      cpp: `class Solution { public: vector<vector<string>> solveNQueens(int n) { return {}; } };`,
    },
    solutionCode: {
      python: `class Solution:
    def solveNQueens(self, n: int) -> list[list[str]]:
        cols, pos_diag, neg_diag = set(), set(), set()
        res = []
        board = [["."] * n for _ in range(n)]
        def backtrack(r):
            if r == n:
                res.append(["".join(row) for row in board])
                return
            for c in range(n):
                if c in cols or (r + c) in pos_diag or (r - c) in neg_diag:
                    continue
                cols.add(c); pos_diag.add(r + c); neg_diag.add(r - c)
                board[r][c] = "Q"
                backtrack(r + 1)
                cols.remove(c); pos_diag.remove(r + c); neg_diag.remove(r - c)
                board[r][c] = "."
        backtrack(0)
        return res`,
      javascript: `function solveNQueens(n) {
    const cols = new Set(), posDiag = new Set(), negDiag = new Set();
    const res = [];
    const board = Array.from({ length: n }, () => new Array(n).fill('.'));
    function backtrack(r) {
        if (r === n) { res.push(board.map(row => row.join(''))); return; }
        for (let c = 0; c < n; c++) {
            if (cols.has(c) || posDiag.has(r + c) || negDiag.has(r - c)) continue;
            cols.add(c); posDiag.add(r + c); negDiag.add(r - c);
            board[r][c] = 'Q';
            backtrack(r + 1);
            cols.delete(c); posDiag.delete(r + c); negDiag.delete(r - c);
            board[r][c] = '.';
        }
    }
    backtrack(0);
    return res;
}`,
      java: `import java.util.*;
class Solution {
    public List<List<String>> solveNQueens(int n) {
        List<List<String>> res = new ArrayList<>();
        char[][] board = new char[n][n];
        for (char[] row : board) Arrays.fill(row, '.');
        Set<Integer> cols = new HashSet<>(), posDiag = new HashSet<>(), negDiag = new HashSet<>();
        backtrack(0, n, board, cols, posDiag, negDiag, res);
        return res;
    }
    private void backtrack(int r, int n, char[][] b, Set<Integer> cols, Set<Integer> pos, Set<Integer> neg, List<List<String>> res) {
        if (r == n) {
            List<String> list = new ArrayList<>();
            for (char[] row : b) list.add(new String(row));
            res.add(list);
            return;
        }
        for (int c = 0; c < n; c++) {
            if (cols.contains(c) || pos.contains(r + c) || neg.contains(r - c)) continue;
            cols.add(c); pos.add(r + c); neg.add(r - c);
            b[r][c] = 'Q';
            backtrack(r + 1, n, b, cols, pos, neg, res);
            cols.remove(c); pos.remove(r + c); neg.remove(r - c);
            b[r][c] = '.';
        }
    }
}`,
      cpp: `class Solution {
public:
    vector<vector<string>> solveNQueens(int n) {
        vector<vector<string>> res;
        vector<string> board(n, string(n, '.'));
        unordered_set<int> cols, posDiag, negDiag;
        backtrack(0, n, board, cols, posDiag, negDiag, res);
        return res;
    }
    void backtrack(int r, int n, vector<string>& b, unordered_set<int>& cols, unordered_set<int>& pos, unordered_set<int>& neg, vector<vector<string>>& res) {
        if (r == n) { res.push_back(b); return; }
        for (int c = 0; c < n; c++) {
            if (cols.count(c) || pos.count(r + c) || neg.count(r - c)) continue;
            cols.insert(c); pos.insert(r + c); neg.insert(r - c);
            b[r][c] = 'Q';
            backtrack(r + 1, n, b, cols, pos, neg, res);
            cols.erase(c); pos.erase(r + c); neg.erase(r - c);
            b[r][c] = '.';
        }
    }
};`,
    },
    hints: ['Track attacked diagonals using `r + c` (positive diagonal) and `r - c` (negative diagonal).'],
    editorial: `Track attacked columns, positive diagonals (r + c), and negative diagonals (r - c) using sets for O(1) conflict validation.`,
    expectedTimeComplexity: 'O(N!)',
    expectedSpaceComplexity: 'O(N^2)',
  },
  {
    problemNumber: 62,
    title: 'Word Search',
    slug: 'word-search',
    description: `Given an \`m x n\` grid of characters \`board\` and a string \`word\`, return \`true\` *if* \`word\` *exists in the grid*.

The word can be constructed from letters of sequentially adjacent cells, where adjacent cells are horizontally or vertically neighboring. The same letter cell may not be used more than once.`,
    difficulty: 'Medium',
    pattern: 'recursion-backtracking',
    topicTags: ['Array', 'String', 'Backtracking', 'Matrix'],
    companyTags: ['Amazon', 'Microsoft', 'Bloomberg', 'Zoho'],
    inputFormat: 'board = [["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]], word = "ABCCED"',
    outputFormat: 'true',
    constraints: `• m == board.length, n == board[i].length`,
    examples: [
      { input: 'word = "ABCCED"', output: 'true', explanation: 'Path found.' },
    ],
    testCases: [
      { input: '[["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]]\n"ABCCED"', expectedOutput: 'true', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def exist(self, board: list[list[str]], word: str) -> bool: pass`,
      javascript: `function exist(board, word) {}`,
      java: `class Solution { public boolean exist(char[][] board, String word) { return false; } }`,
      cpp: `class Solution { public: bool exist(vector<vector<char>>& board, string word) { return false; } };`,
    },
    solutionCode: {
      python: `class Solution:
    def exist(self, board: list[list[str]], word: str) -> bool:
        ROWS, COLS = len(board), len(board[0])
        def dfs(r, c, i):
            if i == len(word): return True
            if r < 0 or c < 0 or r >= ROWS or c >= COLS or board[r][c] != word[i]:
                return False
            temp = board[r][c]
            board[r][c] = '#'
            res = dfs(r+1, c, i+1) or dfs(r-1, c, i+1) or dfs(r, c+1, i+1) or dfs(r, c-1, i+1)
            board[r][c] = temp
            return res
        for r in range(ROWS):
            for c in range(COLS):
                if dfs(r, c, 0): return True
        return False`,
      javascript: `function exist(board, word) {
    const R = board.length, C = board[0].length;
    function dfs(r, c, i) {
        if (i === word.length) return true;
        if (r < 0 || c < 0 || r >= R || c >= C || board[r][c] !== word[i]) return false;
        const temp = board[r][c];
        board[r][c] = '#';
        const res = dfs(r+1, c, i+1) || dfs(r-1, c, i+1) || dfs(r, c+1, i+1) || dfs(r, c-1, i+1);
        board[r][c] = temp;
        return res;
    }
    for (let r = 0; r < R; r++) {
        for (let c = 0; c < C; c++) {
            if (dfs(r, c, 0)) return true;
        }
    }
    return false;
}`,
      java: `class Solution {
    public boolean exist(char[][] board, String word) {
        int r = board.length, c = board[0].length;
        for (int i = 0; i < r; i++) {
            for (int j = 0; j < c; j++) {
                if (dfs(i, j, 0, board, word)) return true;
            }
        }
        return false;
    }
    private boolean dfs(int r, int c, int i, char[][] b, String w) {
        if (i == w.length()) return true;
        if (r < 0 || c < 0 || r >= b.length || c >= b[0].length || b[r][c] != w.charAt(i)) return false;
        char temp = b[r][c];
        b[r][c] = '#';
        boolean res = dfs(r+1, c, i+1, b, w) || dfs(r-1, c, i+1, b, w) || dfs(r, c+1, i+1, b, w) || dfs(r, c-1, i+1, b, w);
        b[r][c] = temp;
        return res;
    }
}`,
      cpp: `class Solution {
public:
    bool exist(vector<vector<char>>& board, string word) {
        int r = board.size(), c = board[0].size();
        for (int i = 0; i < r; i++) {
            for (int j = 0; j < c; j++) {
                if (dfs(i, j, 0, board, word)) return true;
            }
        }
        return false;
    }
    bool dfs(int r, int c, int i, vector<vector<char>>& b, string& w) {
        if (i == w.size()) return true;
        if (r < 0 || c < 0 || r >= b.size() || c >= b[0].size() || b[r][c] != w[i]) return false;
        char temp = b[r][c];
        b[r][c] = '#';
        bool res = dfs(r+1, c, i+1, b, w) || dfs(r-1, c, i+1, b, w) || dfs(r, c+1, i+1, b, w) || dfs(r, c-1, i+1, b, w);
        b[r][c] = temp;
        return res;
    }
};`,
    },
    hints: ['Temporarily mark cell with `#` during recursion and restore upon backtracking.'],
    editorial: `DFS backtracking exploring 4 cardinal directions. Modifying board cell to # in-place avoids extra memory.`,
    expectedTimeComplexity: 'O(N * M * 4^L)',
    expectedSpaceComplexity: 'O(L)',
  },

  // 63-72: Trees
  {
    problemNumber: 63,
    title: 'Maximum Depth of Binary Tree',
    slug: 'maximum-depth-of-binary-tree',
    description: `Given the \`root\` of a binary tree, return *its maximum depth*.

A binary tree's **maximum depth** is the number of nodes along the longest path from the root node down to the farthest leaf node.`,
    difficulty: 'Easy',
    pattern: 'trees',
    topicTags: ['Tree', 'Depth-First Search', 'Breadth-First Search', 'Binary Tree'],
    companyTags: ['Amazon', 'Google', 'Apple'],
    inputFormat: 'root = [3,9,20,null,null,15,7]',
    outputFormat: '3',
    constraints: `• The number of nodes in the tree is in the range [0, 10^4].`,
    examples: [
      { input: 'root = [3,9,20,null,null,15,7]', output: '3', explanation: 'Longest path has 3 nodes.' },
    ],
    testCases: [
      { input: '[3,9,20,null,null,15,7]', expectedOutput: '3', isHidden: false },
      { input: '[1,null,2]', expectedOutput: '2', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def maxDepth(self, root: Optional[TreeNode]) -> int: pass`,
      javascript: `function maxDepth(root) {}`,
      java: `class Solution { public int maxDepth(TreeNode root) { return 0; } }`,
      cpp: `class Solution { public: int maxDepth(TreeNode* root) { return 0; } };`,
    },
    solutionCode: {
      python: `class Solution:
    def maxDepth(self, root: Optional[TreeNode]) -> int:
        if not root: return 0
        return 1 + max(self.maxDepth(root.left), self.maxDepth(root.right))`,
      javascript: `function maxDepth(root) {
    if (!root) return 0;
    return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
}`,
      java: `class Solution {
    public int maxDepth(TreeNode root) {
        if (root == null) return 0;
        return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
    }
}`,
      cpp: `class Solution {
public:
    int maxDepth(TreeNode* root) {
        if (!root) return 0;
        return 1 + max(maxDepth(root->left), maxDepth(root->right));
    }
};`,
    },
    hints: ['`depth = 1 + max(left_depth, right_depth)`.'],
    editorial: `Bottom-up post-order DFS computing tree height in O(N) time and O(H) space.`,
    expectedTimeComplexity: 'O(N)',
    expectedSpaceComplexity: 'O(H)',
  },
  {
    problemNumber: 64,
    title: 'Invert Binary Tree',
    slug: 'invert-binary-tree',
    description: `Given the \`root\` of a binary tree, invert the tree, and return *its root*.`,
    difficulty: 'Easy',
    pattern: 'trees',
    topicTags: ['Tree', 'Depth-First Search', 'Breadth-First Search', 'Binary Tree'],
    companyTags: ['Google', 'Amazon', 'Meta'],
    inputFormat: 'root = [4,2,7,1,3,6,9]',
    outputFormat: '[4,7,2,9,6,3,1]',
    constraints: `• 0 <= Number of nodes <= 100`,
    examples: [
      { input: 'root = [4,2,7,1,3,6,9]', output: '[4,7,2,9,6,3,1]', explanation: 'Left and right subtrees inverted.' },
    ],
    testCases: [
      { input: '[4,2,7,1,3,6,9]', expectedOutput: '[4,7,2,9,6,3,1]', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def invertTree(self, root: Optional[TreeNode]) -> Optional[TreeNode]: pass`,
      javascript: `function invertTree(root) {}`,
      java: `class Solution { public TreeNode invertTree(TreeNode root) { return null; } }`,
      cpp: `class Solution { public: TreeNode* invertTree(TreeNode* root) { return nullptr; } };`,
    },
    solutionCode: {
      python: `class Solution:
    def invertTree(self, root: Optional[TreeNode]) -> Optional[TreeNode]:
        if not root: return None
        root.left, root.right = self.invertTree(root.right), self.invertTree(root.left)
        return root`,
      javascript: `function invertTree(root) {
    if (!root) return null;
    const left = invertTree(root.left);
    const right = invertTree(root.right);
    root.left = right;
    root.right = left;
    return root;
}`,
      java: `class Solution {
    public TreeNode invertTree(TreeNode root) {
        if (root == null) return null;
        TreeNode left = invertTree(root.left);
        TreeNode right = invertTree(root.right);
        root.left = right;
        root.right = left;
        return root;
    }
}`,
      cpp: `class Solution {
public:
    TreeNode* invertTree(TreeNode* root) {
        if (!root) return nullptr;
        TreeNode* left = invertTree(root->left);
        TreeNode* right = invertTree(root->right);
        root->left = right;
        root->right = left;
        return root;
    }
};`,
    },
    hints: ['Recursively invert the left and right subtrees, then swap the pointers.'],
    editorial: `Swap left and right children for every node in post-order. Time: O(N), Space: O(H).`,
    expectedTimeComplexity: 'O(N)',
    expectedSpaceComplexity: 'O(H)',
  },
  {
    problemNumber: 65,
    title: 'Same Tree',
    slug: 'same-tree',
    description: `Given the roots of two binary trees \`p\` and \`q\`, write a function to check if they are the same or not.

Two binary trees are considered the same if they are structurally identical, and the nodes have the same value.`,
    difficulty: 'Easy',
    pattern: 'trees',
    topicTags: ['Tree', 'Depth-First Search', 'Binary Tree'],
    companyTags: ['Amazon', 'Google'],
    inputFormat: 'p = [1,2,3], q = [1,2,3]',
    outputFormat: 'true',
    constraints: `• Number of nodes is in range [0, 100].`,
    examples: [
      { input: 'p = [1,2,3], q = [1,2,3]', output: 'true', explanation: 'Structurally identical and identical values.' },
    ],
    testCases: [
      { input: '[1,2,3]\n[1,2,3]', expectedOutput: 'true', isHidden: false },
      { input: '[1,2]\n[1,null,2]', expectedOutput: 'false', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def isSameTree(self, p: Optional[TreeNode], q: Optional[TreeNode]) -> bool: pass`,
      javascript: `function isSameTree(p, q) {}`,
      java: `class Solution { public boolean isSameTree(TreeNode p, TreeNode q) { return false; } }`,
      cpp: `class Solution { public: bool isSameTree(TreeNode* p, TreeNode* q) { return false; } };`,
    },
    solutionCode: {
      python: `class Solution:
    def isSameTree(self, p: Optional[TreeNode], q: Optional[TreeNode]) -> bool:
        if not p and not q: return True
        if not p or not q or p.val != q.val: return False
        return self.isSameTree(p.left, q.left) and self.isSameTree(p.right, q.right)`,
      javascript: `function isSameTree(p, q) {
    if (!p && !q) return true;
    if (!p || !q || p.val !== q.val) return false;
    return isSameTree(p.left, q.left) && isSameTree(p.right, q.right);
}`,
      java: `class Solution {
    public boolean isSameTree(TreeNode p, TreeNode q) {
        if (p == null && q == null) return true;
        if (p == null || q == null || p.val != q.val) return false;
        return isSameTree(p.left, q.left) && isSameTree(p.right, q.right);
    }
}`,
      cpp: `class Solution {
public:
    bool isSameTree(TreeNode* p, TreeNode* q) {
        if (!p && !q) return true;
        if (!p || !q || p->val != q->val) return false;
        return isSameTree(p->left, q->left) && isSameTree(p->right, q->right);
    }
};`,
    },
    hints: ['Check if both nodes are null (true), one is null (false), or values differ (false). Then recurse.'],
    editorial: `Pre-order traversal comparing corresponding nodes simultaneously in O(N) time.`,
    expectedTimeComplexity: 'O(N)',
    expectedSpaceComplexity: 'O(H)',
  },
  {
    problemNumber: 66,
    title: 'Subtree of Another Tree',
    slug: 'subtree-of-another-tree',
    description: `Given the roots of two binary trees \`root\` and \`subRoot\`, return \`true\` if there is a subtree of \`root\` with the same structure and node values of \`subRoot\` and \`false\` otherwise.`,
    difficulty: 'Easy',
    pattern: 'trees',
    topicTags: ['Tree', 'Depth-First Search', 'String Matching', 'Binary Tree'],
    companyTags: ['Amazon', 'Meta'],
    inputFormat: 'root = [3,4,5,1,2], subRoot = [4,1,2]',
    outputFormat: 'true',
    constraints: `• Number of nodes is in range [1, 2000].`,
    examples: [
      { input: 'root = [3,4,5,1,2], subRoot = [4,1,2]', output: 'true', explanation: 'subRoot matches node 4 and its children.' },
    ],
    testCases: [
      { input: '[3,4,5,1,2]\n[4,1,2]', expectedOutput: 'true', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def isSubtree(self, root: Optional[TreeNode], subRoot: Optional[TreeNode]) -> bool: pass`,
      javascript: `function isSubtree(root, subRoot) {}`,
      java: `class Solution { public boolean isSubtree(TreeNode root, TreeNode subRoot) { return false; } }`,
      cpp: `class Solution { public: bool isSubtree(TreeNode* root, TreeNode* subRoot) { return false; } };`,
    },
    solutionCode: {
      python: `class Solution:
    def isSubtree(self, root: Optional[TreeNode], subRoot: Optional[TreeNode]) -> bool:
        if not subRoot: return True
        if not root: return False
        if self.sameTree(root, subRoot): return True
        return self.isSubtree(root.left, subRoot) or self.isSubtree(root.right, subRoot)
    def sameTree(self, p, q):
        if not p and not q: return True
        if not p or not q or p.val != q.val: return False
        return self.sameTree(p.left, q.left) and self.sameTree(p.right, q.right)`,
      javascript: `function isSubtree(root, subRoot) {
    if (!subRoot) return true;
    if (!root) return false;
    function isSame(p, q) {
        if (!p && !q) return true;
        if (!p || !q || p.val !== q.val) return false;
        return isSame(p.left, q.left) && isSame(p.right, q.right);
    }
    if (isSame(root, subRoot)) return true;
    return isSubtree(root.left, subRoot) || isSubtree(root.right, subRoot);
}`,
      java: `class Solution {
    public boolean isSubtree(TreeNode root, TreeNode subRoot) {
        if (subRoot == null) return true;
        if (root == null) return false;
        if (isSame(root, subRoot)) return true;
        return isSubtree(root.left, subRoot) || isSubtree(root.right, subRoot);
    }
    private boolean isSame(TreeNode p, TreeNode q) {
        if (p == null && q == null) return true;
        if (p == null || q == null || p.val != q.val) return false;
        return isSame(p.left, q.left) && isSame(p.right, q.right);
    }
}`,
      cpp: `class Solution {
public:
    bool isSubtree(TreeNode* root, TreeNode* subRoot) {
        if (!subRoot) return true;
        if (!root) return false;
        if (isSame(root, subRoot)) return true;
        return isSubtree(root->left, subRoot) || isSubtree(root->right, subRoot);
    }
    bool isSame(TreeNode* p, TreeNode* q) {
        if (!p && !q) return true;
        if (!p || !q || p->val != q->val) return false;
        return isSame(p->left, q->left) && isSame(p->right, q->right);
    }
};`,
    },
    hints: ['Check if `root` and `subRoot` are the same tree. If not, check recursively on left or right children.'],
    editorial: `Recursive tree comparison in O(N * M) time.`,
    expectedTimeComplexity: 'O(N * M)',
    expectedSpaceComplexity: 'O(H)',
  },
  {
    problemNumber: 67,
    title: 'Binary Tree Level Order Traversal',
    slug: 'binary-tree-level-order-traversal',
    description: `Given the \`root\` of a binary tree, return *the level order traversal of its nodes' values*. (i.e., from left to right, level by level).`,
    difficulty: 'Medium',
    pattern: 'queues',
    topicTags: ['Tree', 'Breadth-First Search', 'Binary Tree'],
    companyTags: ['Amazon', 'Meta', 'Microsoft', 'Google', 'Flipkart'],
    inputFormat: 'root = [3,9,20,null,null,15,7]',
    outputFormat: '[[3],[9,20],[15,7]]',
    constraints: `• 0 <= Number of nodes <= 2000`,
    examples: [
      { input: 'root = [3,9,20,null,null,15,7]', output: '[[3],[9,20],[15,7]]', explanation: 'Grouped by level.' },
    ],
    testCases: [
      { input: '[3,9,20,null,null,15,7]', expectedOutput: '[[3],[9,20],[15,7]]', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def levelOrder(self, root: Optional[TreeNode]) -> list[list[int]]: pass`,
      javascript: `function levelOrder(root) {}`,
      java: `class Solution { public List<List<Integer>> levelOrder(TreeNode root) { return new ArrayList<>(); } }`,
      cpp: `class Solution { public: vector<vector<int>> levelOrder(TreeNode* root) { return {}; } };`,
    },
    solutionCode: {
      python: `class Solution:
    def levelOrder(self, root: Optional[TreeNode]) -> list[list[int]]:
        from collections import deque
        if not root: return []
        res = []
        q = deque([root])
        while q:
            level = []
            for _ in range(len(q)):
                node = q.popleft()
                level.append(node.val)
                if node.left: q.append(node.left)
                if node.right: q.append(node.right)
            res.append(level)
        return res`,
      javascript: `function levelOrder(root) {
    if (!root) return [];
    const res = [], q = [root];
    while (q.length) {
        const len = q.length;
        const level = [];
        for (let i = 0; i < len; i++) {
            const node = q.shift();
            level.push(node.val);
            if (node.left) q.push(node.left);
            if (node.right) q.push(node.right);
        }
        res.push(level);
    }
    return res;
}`,
      java: `import java.util.*;
class Solution {
    public List<List<Integer>> levelOrder(TreeNode root) {
        List<List<Integer>> res = new ArrayList<>();
        if (root == null) return res;
        Queue<TreeNode> q = new LinkedList<>();
        q.offer(root);
        while (!q.isEmpty()) {
            int len = q.size();
            List<Integer> level = new ArrayList<>();
            for (int i = 0; i < len; i++) {
                TreeNode node = q.poll();
                level.add(node.val);
                if (node.left != null) q.offer(node.left);
                if (node.right != null) q.offer(node.right);
            }
            res.add(level);
        }
        return res;
    }
}`,
      cpp: `class Solution {
public:
    vector<vector<int>> levelOrder(TreeNode* root) {
        if (!root) return {};
        vector<vector<int>> res;
        queue<TreeNode*> q;
        q.push(root);
        while (!q.empty()) {
            int len = q.size();
            vector<int> level;
            for (int i = 0; i < len; i++) {
                TreeNode* node = q.front(); q.pop();
                level.push_back(node->val);
                if (node->left) q.push(node->left);
                if (node->right) q.push(node->right);
            }
            res.push_back(level);
        }
        return res;
    }
};`,
    },
    hints: ['Use a Queue. Loop through `q.size()` elements per level.'],
    editorial: `Breadth-First Search grouping nodes by layer in O(N) time and O(W) space.`,
    expectedTimeComplexity: 'O(N)',
    expectedSpaceComplexity: 'O(W)',
  },
  {
    problemNumber: 68,
    title: 'Validate Binary Search Tree',
    slug: 'validate-binary-search-tree',
    description: `Given the \`root\` of a binary tree, *determine if it is a valid binary search tree (BST)*.`,
    difficulty: 'Medium',
    pattern: 'binary-search-trees',
    topicTags: ['Tree', 'Depth-First Search', 'Binary Search Tree', 'Binary Tree'],
    companyTags: ['Amazon', 'Bloomberg', 'Meta', 'Microsoft'],
    inputFormat: 'root = [2,1,3]',
    outputFormat: 'true',
    constraints: `• -2^31 <= Node.val <= 2^31 - 1`,
    examples: [
      { input: 'root = [2,1,3]', output: 'true', explanation: 'Valid BST.' },
      { input: 'root = [5,1,4,null,null,3,6]', output: 'false', explanation: '4 is in right subtree of 5 but is less than 5.' },
    ],
    testCases: [
      { input: '[2,1,3]', expectedOutput: 'true', isHidden: false },
      { input: '[5,1,4,null,null,3,6]', expectedOutput: 'false', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def isValidBST(self, root: Optional[TreeNode]) -> bool: pass`,
      javascript: `function isValidBST(root) {}`,
      java: `class Solution { public boolean isValidBST(TreeNode root) { return false; } }`,
      cpp: `class Solution { public: bool isValidBST(TreeNode* root) { return false; } };`,
    },
    solutionCode: {
      python: `class Solution:
    def isValidBST(self, root: Optional[TreeNode]) -> bool:
        def validate(node, low, high):
            if not node: return True
            if node.val <= low or node.val >= high: return False
            return validate(node.left, low, node.val) and validate(node.right, node.val, high)
        return validate(root, float('-inf'), float('inf'))`,
      javascript: `function isValidBST(root) {
    function validate(node, low, high) {
        if (!node) return true;
        if (node.val <= low || node.val >= high) return false;
        return validate(node.left, low, node.val) && validate(node.right, node.val, high);
    }
    return validate(root, -Infinity, Infinity);
}`,
      java: `class Solution {
    public boolean isValidBST(TreeNode root) {
        return validate(root, Long.MIN_VALUE, Long.MAX_VALUE);
    }
    private boolean validate(TreeNode node, long low, long high) {
        if (node == null) return true;
        if (node.val <= low || node.val >= high) return false;
        return validate(node.left, low, node.val) && validate(node.right, node.val, high);
    }
}`,
      cpp: `class Solution {
public:
    bool isValidBST(TreeNode* root) {
        return validate(root, LONG_MIN, LONG_MAX);
    }
    bool validate(TreeNode* node, long low, long high) {
        if (!node) return true;
        if (node->val <= low || node->val >= high) return false;
        return validate(node->left, low, node->val) && validate(node->right, node->val, high);
    }
};`,
    },
    hints: ['Pass valid intervals `(low, high)` down the recursive call tree.'],
    editorial: 'Each node must strictly fall within (min, max) boundaries passed down from parent ancestors. Time: O(N), Space: O(H).',
    expectedTimeComplexity: 'O(N)',
    expectedSpaceComplexity: 'O(H)',
  },
  {
    problemNumber: 69,
    title: 'Lowest Common Ancestor of a Binary Tree',
    slug: 'lowest-common-ancestor-of-a-binary-tree',
    description: `Given a binary tree, find the lowest common ancestor (LCA) of two given nodes \`p\` and \`q\`.`,
    difficulty: 'Medium',
    pattern: 'trees',
    topicTags: ['Tree', 'Depth-First Search', 'Binary Tree'],
    companyTags: ['Meta', 'Amazon', 'Microsoft', 'Google', 'Adobe'],
    inputFormat: 'root = [3,5,1,6,2,0,8,null,null,7,4], p = 5, q = 1',
    outputFormat: '3',
    constraints: `• All Node.val are unique.
• p != q and both p and q exist in the tree.`,
    examples: [
      { input: 'p = 5, q = 1', output: '3', explanation: 'LCA of 5 and 1 is 3.' },
    ],
    testCases: [
      { input: '[3,5,1,6,2,0,8,null,null,7,4]\n5\n1', expectedOutput: '3', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def lowestCommonAncestor(self, root: 'TreeNode', p: 'TreeNode', q: 'TreeNode') -> 'TreeNode': pass`,
      javascript: `function lowestCommonAncestor(root, p, q) {}`,
      java: `class Solution { public TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) { return null; } }`,
      cpp: `class Solution { public: TreeNode* lowestCommonAncestor(TreeNode* root, TreeNode* p, TreeNode* q) { return nullptr; } };`,
    },
    solutionCode: {
      python: `class Solution:
    def lowestCommonAncestor(self, root: 'TreeNode', p: 'TreeNode', q: 'TreeNode') -> 'TreeNode':
        if not root or root == p or root == q: return root
        left = self.lowestCommonAncestor(root.left, p, q)
        right = self.lowestCommonAncestor(root.right, p, q)
        if left and right: return root
        return left if left else right`,
      javascript: `function lowestCommonAncestor(root, p, q) {
    if (!root || root === p || root === q) return root;
    const left = lowestCommonAncestor(root.left, p, q);
    const right = lowestCommonAncestor(root.right, p, q);
    if (left && right) return root;
    return left || right;
}`,
      java: `class Solution {
    public TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {
        if (root == null || root == p || root == q) return root;
        TreeNode left = lowestCommonAncestor(root.left, p, q);
        TreeNode right = lowestCommonAncestor(root.right, p, q);
        if (left != null && right != null) return root;
        return left != null ? left : right;
    }
}`,
      cpp: `class Solution {
public:
    TreeNode* lowestCommonAncestor(TreeNode* root, TreeNode* p, TreeNode* q) {
        if (!root || root == p || root == q) return root;
        TreeNode* left = lowestCommonAncestor(root->left, p, q);
        TreeNode* right = lowestCommonAncestor(root->right, p, q);
        if (left && right) return root;
        return left ? left : right;
    }
};`,
    },
    hints: ['If left and right subtrees both return non-null, the current root is the LCA.'],
    editorial: `Bottom-up post-order DFS. If p and q are found in different subtrees, root is LCA. If found in same subtree, the higher node is returned. Time: O(N), Space: O(H).`,
    expectedTimeComplexity: 'O(N)',
    expectedSpaceComplexity: 'O(H)',
  },
  {
    problemNumber: 70,
    title: 'Binary Tree Right Side View',
    slug: 'binary-tree-right-side-view',
    description: `Given the \`root\` of a binary tree, imagine yourself standing on the **right side** of it, return *the values of the nodes you can see ordered from top to bottom*.`,
    difficulty: 'Medium',
    pattern: 'queues',
    topicTags: ['Tree', 'Depth-First Search', 'Breadth-First Search', 'Binary Tree'],
    companyTags: ['Meta', 'Amazon', 'Bloomberg'],
    inputFormat: 'root = [1,2,3,null,5,null,4]',
    outputFormat: '[1,3,4]',
    constraints: `• 0 <= Number of nodes <= 100`,
    examples: [
      { input: 'root = [1,2,3,null,5,null,4]', output: '[1,3,4]', explanation: 'Right-most nodes at each level.' },
    ],
    testCases: [
      { input: '[1,2,3,null,5,null,4]', expectedOutput: '[1,3,4]', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def rightSideView(self, root: Optional[TreeNode]) -> list[int]: pass`,
      javascript: `function rightSideView(root) {}`,
      java: `class Solution { public List<Integer> rightSideView(TreeNode root) { return new ArrayList<>(); } }`,
      cpp: `class Solution { public: vector<int> rightSideView(TreeNode* root) { return {}; } };`,
    },
    solutionCode: {
      python: `class Solution:
    def rightSideView(self, root: Optional[TreeNode]) -> list[int]:
        from collections import deque
        if not root: return []
        res = []
        q = deque([root])
        while q:
            right_val = None
            for _ in range(len(q)):
                node = q.popleft()
                right_val = node.val
                if node.left: q.append(node.left)
                if node.right: q.append(node.right)
            res.append(right_val)
        return res`,
      javascript: `function rightSideView(root) {
    if (!root) return [];
    const res = [], q = [root];
    while (q.length) {
        const len = q.length;
        let rightVal = null;
        for (let i = 0; i < len; i++) {
            const node = q.shift();
            rightVal = node.val;
            if (node.left) q.push(node.left);
            if (node.right) q.push(node.right);
        }
        res.push(rightVal);
    }
    return res;
}`,
      java: `import java.util.*;
class Solution {
    public List<Integer> rightSideView(TreeNode root) {
        List<Integer> res = new ArrayList<>();
        if (root == null) return res;
        Queue<TreeNode> q = new LinkedList<>();
        q.offer(root);
        while (!q.isEmpty()) {
            int len = q.size(), rightVal = 0;
            for (int i = 0; i < len; i++) {
                TreeNode node = q.poll();
                rightVal = node.val;
                if (node.left != null) q.offer(node.left);
                if (node.right != null) q.offer(node.right);
            }
            res.add(rightVal);
        }
        return res;
    }
}`,
      cpp: `class Solution {
public:
    vector<int> rightSideView(TreeNode* root) {
        if (!root) return {};
        vector<int> res;
        queue<TreeNode*> q;
        q.push(root);
        while (!q.empty()) {
            int len = q.size(), rightVal = 0;
            for (int i = 0; i < len; i++) {
                TreeNode* node = q.front(); q.pop();
                rightVal = node->val;
                if (node->left) q.push(node->left);
                if (node->right) q.push(node->right);
            }
            res.push_back(rightVal);
        }
        return res;
    }
};`,
    },
    hints: ['Level-order traversal: the last element in each queue level is visible from the right.'],
    editorial: `BFS level-order traversal taking the last node of each row. Time: O(N), Space: O(W).`,
    expectedTimeComplexity: 'O(N)',
    expectedSpaceComplexity: 'O(W)',
  },
  {
    problemNumber: 71,
    title: 'Diameter of Binary Tree',
    slug: 'diameter-of-binary-tree',
    description: `Given the \`root\` of a binary tree, return *the length of the **diameter** of the tree*.

The **diameter** of a binary tree is the **length** of the longest path between any two nodes in a tree. This path may or may not pass through the \`root\`.`,
    difficulty: 'Easy',
    pattern: 'trees',
    topicTags: ['Tree', 'Depth-First Search', 'Binary Tree'],
    companyTags: ['Meta', 'Amazon', 'Google'],
    inputFormat: 'root = [1,2,3,4,5]',
    outputFormat: '3',
    constraints: `• Number of nodes is in range [1, 10^4].`,
    examples: [
      { input: 'root = [1,2,3,4,5]', output: '3', explanation: 'Path 4->2->1->3 has length 3 edges.' },
    ],
    testCases: [
      { input: '[1,2,3,4,5]', expectedOutput: '3', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def diameterOfBinaryTree(self, root: Optional[TreeNode]) -> int: pass`,
      javascript: `function diameterOfBinaryTree(root) {}`,
      java: `class Solution { public int diameterOfBinaryTree(TreeNode root) { return 0; } }`,
      cpp: `class Solution { public: int diameterOfBinaryTree(TreeNode* root) { return 0; } };`,
    },
    solutionCode: {
      python: `class Solution:
    def diameterOfBinaryTree(self, root: Optional[TreeNode]) -> int:
        self.diameter = 0
        def dfs(node):
            if not node: return 0
            left = dfs(node.left)
            right = dfs(node.right)
            self.diameter = max(self.diameter, left + right)
            return 1 + max(left, right)
        dfs(root)
        return self.diameter`,
      javascript: `function diameterOfBinaryTree(root) {
    let diameter = 0;
    function dfs(node) {
        if (!node) return 0;
        const left = dfs(node.left);
        const right = dfs(node.right);
        diameter = Math.max(diameter, left + right);
        return 1 + Math.max(left, right);
    }
    dfs(root);
    return diameter;
}`,
      java: `class Solution {
    int diameter = 0;
    public int diameterOfBinaryTree(TreeNode root) {
        dfs(root);
        return diameter;
    }
    private int dfs(TreeNode node) {
        if (node == null) return 0;
        int left = dfs(node.left);
        int right = dfs(node.right);
        diameter = Math.max(diameter, left + right);
        return 1 + Math.max(left, right);
    }
}`,
      cpp: `class Solution {
    int diameter = 0;
public:
    int diameterOfBinaryTree(TreeNode* root) {
        dfs(root);
        return diameter;
    }
    int dfs(TreeNode* node) {
        if (!node) return 0;
        int left = dfs(node->left);
        int right = dfs(node->right);
        diameter = max(diameter, left + right);
        return 1 + max(left, right);
    }
};`,
    },
    hints: ['Longest path passing through node is `left_depth + right_depth`. Update global max at each node.'],
    editorial: `Post-order traversal computing depth while updating the maximum diameter observed. Time: O(N), Space: O(H).`,
    expectedTimeComplexity: 'O(N)',
    expectedSpaceComplexity: 'O(H)',
  },
  {
    problemNumber: 72,
    title: 'Serialize and Deserialize Binary Tree',
    slug: 'serialize-and-deserialize-binary-tree',
    description: `Serialization is the process of converting a data structure or object into a sequence of bits so that it can be stored in a file or memory buffer.

Design an algorithm to serialize and deserialize a binary tree.`,
    difficulty: 'Hard',
    pattern: 'trees',
    topicTags: ['String', 'Tree', 'Depth-First Search', 'Breadth-First Search', 'Design', 'Binary Tree'],
    companyTags: ['Amazon', 'Meta', 'Google', 'Microsoft'],
    inputFormat: 'root = [1,2,3,null,null,4,5]',
    outputFormat: '[1,2,3,null,null,4,5]',
    constraints: `• Number of nodes is in range [0, 10^4].`,
    examples: [
      { input: 'root = [1,2,3,null,null,4,5]', output: '[1,2,3,null,null,4,5]', explanation: 'Serialized and deserialized back.' },
    ],
    testCases: [
      { input: '[1,2,3,null,null,4,5]', expectedOutput: '[1,2,3,null,null,4,5]', isHidden: false },
    ],
    starterCode: {
      python: `class Codec:
    def serialize(self, root): pass
    def deserialize(self, data): pass`,
      javascript: `class Codec {
    serialize(root) {}
    deserialize(data) {}
}`,
      java: `public class Codec {
    public String serialize(TreeNode root) { return ""; }
    public TreeNode deserialize(String data) { return null; }
}`,
      cpp: `class Codec {
public:
    string serialize(TreeNode* root) { return ""; }
    TreeNode* deserialize(string data) { return nullptr; }
};`,
    },
    solutionCode: {
      python: `class Codec:
    def serialize(self, root):
        res = []
        def dfs(node):
            if not node:
                res.append("N")
                return
            res.append(str(node.val))
            dfs(node.left)
            dfs(node.right)
        dfs(root)
        return ",".join(res)
    def deserialize(self, data):
        vals = data.split(",")
        self.i = 0
        def dfs():
            if vals[self.i] == "N":
                self.i += 1
                return None
            node = TreeNode(int(vals[self.i]))
            self.i += 1
            node.left = dfs()
            node.right = dfs()
            return node
        return dfs()`,
      javascript: `class Codec {
    serialize(root) {
        const res = [];
        function dfs(node) {
            if (!node) { res.push('N'); return; }
            res.push(String(node.val));
            dfs(node.left);
            dfs(node.right);
        }
        dfs(root);
        return res.join(',');
    }
    deserialize(data) {
        const vals = data.split(',');
        let i = 0;
        function dfs() {
            if (vals[i] === 'N') { i++; return null; }
            const node = new TreeNode(parseInt(vals[i++]));
            node.left = dfs();
            node.right = dfs();
            return node;
        }
        return dfs();
    }
}`,
      java: `import java.util.*;
public class Codec {
    public String serialize(TreeNode root) {
        StringBuilder sb = new StringBuilder();
        dfs(root, sb);
        return sb.toString();
    }
    private void dfs(TreeNode node, StringBuilder sb) {
        if (node == null) { sb.append("N,"); return; }
        sb.append(node.val).append(",");
        dfs(node.left, sb);
        dfs(node.right, sb);
    }
    public TreeNode deserialize(String data) {
        Queue<String> q = new LinkedList<>(Arrays.asList(data.split(",")));
        return buildTree(q);
    }
    private TreeNode buildTree(Queue<String> q) {
        String val = q.poll();
        if (val.equals("N")) return null;
        TreeNode node = new TreeNode(Integer.parseInt(val));
        node.left = buildTree(q);
        node.right = buildTree(q);
        return node;
    }
}`,
      cpp: `class Codec {
public:
    string serialize(TreeNode* root) {
        string res = "";
        dfs(root, res);
        return res;
    }
    void dfs(TreeNode* node, string& s) {
        if (!node) { s += "N,"; return; }
        s += to_string(node->val) + ",";
        dfs(node->left, s);
        dfs(node->right, s);
    }
    TreeNode* deserialize(string data) {
        stringstream ss(data);
        string item;
        queue<string> q;
        while (getline(ss, item, ',')) q.push(item);
        return build(q);
    }
    TreeNode* build(queue<string>& q) {
        string val = q.front(); q.pop();
        if (val == "N") return nullptr;
        TreeNode* node = new TreeNode(stoi(val));
        node->left = build(q);
        node->right = build(q);
        return node;
    }
};`,
    },
    hints: ['Pre-order traversal with a null sentinel (`N`) preserves tree topology uniquely.'],
    editorial: `Pre-order traversal with delimiters and null indicators uniquely reconstructs the binary tree in O(N) time.`,
    expectedTimeComplexity: 'O(N)',
    expectedSpaceComplexity: 'O(N)',
  },

  // 73-76: Heaps
  {
    problemNumber: 73,
    title: 'Kth Largest Element in an Array',
    slug: 'kth-largest-element-in-an-array',
    description: `Given an integer array \`nums\` and an integer \`k\`, return *the* \`k\`-th *largest element in the array*.

Note that it is the \`k\`-th largest element in the sorted order, not the \`k\`-th distinct element.`,
    difficulty: 'Medium',
    pattern: 'heaps',
    topicTags: ['Array', 'Divide and Conquer', 'Sorting', 'Heap', 'Quickselect'],
    companyTags: ['Meta', 'Amazon', 'Google', 'Flipkart'],
    inputFormat: 'nums = [3,2,1,5,6,4], k = 2',
    outputFormat: '5',
    constraints: `• 1 <= k <= nums.length <= 10^5`,
    examples: [
      { input: 'nums = [3,2,1,5,6,4], k = 2', output: '5', explanation: 'Sorted: [1,2,3,4,5,6], 2nd largest is 5.' },
    ],
    testCases: [
      { input: '[3,2,1,5,6,4]\n2', expectedOutput: '5', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def findKthLargest(self, nums: list[int], k: int) -> int: pass`,
      javascript: `function findKthLargest(nums, k) {}`,
      java: `class Solution { public int findKthLargest(int[] nums, int k) { return 0; } }`,
      cpp: `class Solution { public: int findKthLargest(vector<int>& nums, int k) { return 0; } };`,
    },
    solutionCode: {
      python: `import heapq
class Solution:
    def findKthLargest(self, nums: list[int], k: int) -> int:
        heap = []
        for n in nums:
            heapq.heappush(heap, n)
            if len(heap) > k: heapq.heappop(heap)
        return heap[0]`,
      javascript: `function findKthLargest(nums, k) {
    nums.sort((a, b) => b - a);
    return nums[k - 1];
}`,
      java: `import java.util.PriorityQueue;
class Solution {
    public int findKthLargest(int[] nums, int k) {
        PriorityQueue<Integer> pq = new PriorityQueue<>();
        for (int n : nums) {
            pq.offer(n);
            if (pq.size() > k) pq.poll();
        }
        return pq.peek();
    }
}`,
      cpp: `class Solution {
public:
    int findKthLargest(vector<int>& nums, int k) {
        priority_queue<int, vector<int>, greater<int>> pq;
        for (int n : nums) {
            pq.push(n);
            if (pq.size() > k) pq.pop();
        }
        return pq.top();
    }
};`,
    },
    hints: ['Min-heap of size k retains the k largest elements; the root is the kth largest.'],
    editorial: `A Min-Heap of size k solves the problem in O(N log K) time with O(K) space.`,
    expectedTimeComplexity: 'O(N log K)',
    expectedSpaceComplexity: 'O(K)',
  },
  {
    problemNumber: 74,
    title: 'Find Median from Data Stream',
    slug: 'find-median-from-data-stream',
    description: `The **median** is the middle value in an ordered integer list.

Implement the \`MedianFinder\` class:
- \`addNum(int num)\` adds the integer num from the data stream.
- \`findMedian()\` returns the median of all elements so far.`,
    difficulty: 'Hard',
    pattern: 'heaps',
    topicTags: ['Two Pointers', 'Design', 'Sorting', 'Heap', 'Data Stream'],
    companyTags: ['Google', 'Amazon', 'Meta'],
    inputFormat: '["MedianFinder", "addNum", "addNum", "findMedian", "addNum", "findMedian"]\n[[], [1], [2], [], [3], []]',
    outputFormat: '[null, null, null, 1.5, null, 2.0]',
    constraints: `• At most 5 * 10^4 calls will be made to addNum and findMedian.`,
    examples: [
      { input: 'add(1), add(2), findMedian() -> 1.5, add(3), findMedian() -> 2.0', output: '1.5 then 2.0', explanation: 'Median computed dynamically.' },
    ],
    testCases: [
      { input: '["MedianFinder","addNum","addNum","findMedian","addNum","findMedian"]\n[[],[1],[2],[],[3],[]]', expectedOutput: '[null,null,null,1.5,null,2.0]', isHidden: false },
    ],
    starterCode: {
      python: `class MedianFinder:
    def __init__(self): pass
    def addNum(self, num: int) -> None: pass
    def findMedian(self) -> float: pass`,
      javascript: `class MedianFinder {
    constructor() {}
    addNum(num) {}
    findMedian() {}
}`,
      java: `class MedianFinder {
    public MedianFinder() {}
    public void addNum(int num) {}
    public double findMedian() { return 0.0; }
}`,
      cpp: `class MedianFinder {
public:
    MedianFinder() {}
    void addNum(int num) {}
    double findMedian() { return 0.0; }
};`,
    },
    solutionCode: {
      python: `import heapq
class MedianFinder:
    def __init__(self):
        self.small = [] # max heap (invert signs)
        self.large = [] # min heap
    def addNum(self, num: int) -> None:
        heapq.heappush(self.small, -num)
        if self.small and self.large and (-self.small[0] > self.large[0]):
            val = -heapq.heappop(self.small)
            heapq.heappush(self.large, val)
        if len(self.small) > len(self.large) + 1:
            val = -heapq.heappop(self.small)
            heapq.heappush(self.large, val)
        if len(self.large) > len(self.small):
            val = heapq.heappop(self.large)
            heapq.heappush(self.small, -val)
    def findMedian(self) -> float:
        if len(self.small) > len(self.large): return float(-self.small[0])
        return (-self.small[0] + self.large[0]) / 2.0`,
      javascript: `class MedianFinder {
    constructor() { this.arr = []; }
    addNum(num) {
        let l = 0, r = this.arr.length;
        while (l < r) {
            const m = (l + r) >> 1;
            if (this.arr[m] < num) l = m + 1;
            else r = m;
        }
        this.arr.splice(l, 0, num);
    }
    findMedian() {
        const n = this.arr.length, mid = n >> 1;
        return n % 2 === 1 ? this.arr[mid] : (this.arr[mid - 1] + this.arr[mid]) / 2;
    }
}`,
      java: `import java.util.*;
class MedianFinder {
    PriorityQueue<Integer> small = new PriorityQueue<>(Collections.reverseOrder());
    PriorityQueue<Integer> large = new PriorityQueue<>();
    public void addNum(int num) {
        small.offer(num);
        large.offer(small.poll());
        if (small.size() < large.size()) small.offer(large.poll());
    }
    public double findMedian() {
        return small.size() > large.size() ? small.peek() : (small.peek() + large.peek()) / 2.0;
    }
}`,
      cpp: `class MedianFinder {
    priority_queue<int> small; // max heap
    priority_queue<int, vector<int>, greater<int>> large; // min heap
public:
    void addNum(int num) {
        small.push(num);
        large.push(small.top()); small.pop();
        if (small.size() < large.size()) {
            small.push(large.top()); large.pop();
        }
    }
    double findMedian() {
        return small.size() > large.size() ? small.top() : (small.top() + large.top()) / 2.0;
    }
};`,
    },
    hints: ['Two Heaps: A Max-Heap for the smaller half of numbers, and a Min-Heap for the larger half.'],
    editorial: `Balance numbers evenly across a Max-Heap and Min-Heap. Finding median takes O(1) time; insertions take O(log N).`,
    expectedTimeComplexity: 'add: O(log N), median: O(1)',
    expectedSpaceComplexity: 'O(N)',
  },
  {
    problemNumber: 75,
    title: 'Merge K Sorted Lists',
    slug: 'merge-k-sorted-lists',
    description: `You are given an array of \`k\` linked-lists \`lists\`, each linked-list is sorted in ascending order.

*Merge all the linked-lists into one sorted linked-list and return it.*`,
    difficulty: 'Hard',
    pattern: 'heaps',
    topicTags: ['Linked List', 'Divide and Conquer', 'Heap', 'Merge Sort'],
    companyTags: ['Amazon', 'Meta', 'Google', 'Microsoft'],
    inputFormat: 'lists = [[1,4,5],[1,3,4],[2,6]]',
    outputFormat: '[1,1,2,3,4,4,5,6]',
    constraints: `• 0 <= k <= 10^4`,
    examples: [
      { input: 'lists = [[1,4,5],[1,3,4],[2,6]]', output: '[1,1,2,3,4,4,5,6]', explanation: 'Merged all into one list.' },
    ],
    testCases: [
      { input: '[[1,4,5],[1,3,4],[2,6]]', expectedOutput: '[1,1,2,3,4,4,5,6]', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def mergeKLists(self, lists: list[Optional[ListNode]]) -> Optional[ListNode]: pass`,
      javascript: `function mergeKLists(lists) {}`,
      java: `class Solution { public ListNode mergeKLists(ListNode[] lists) { return null; } }`,
      cpp: `class Solution { public: ListNode* mergeKLists(vector<ListNode*>& lists) { return nullptr; } };`,
    },
    solutionCode: {
      python: `import heapq
class Solution:
    def mergeKLists(self, lists: list[Optional[ListNode]]) -> Optional[ListNode]:
        heap = []
        for i, l in enumerate(lists):
            if l: heapq.heappush(heap, (l.val, i, l))
        dummy = ListNode(0)
        curr = dummy
        while heap:
            val, i, node = heapq.heappop(heap)
            curr.next = node
            curr = curr.next
            if node.next:
                heapq.heappush(heap, (node.next.val, i, node.next))
        return dummy.next`,
      javascript: `function mergeKLists(lists) {
    const vals = [];
    for (let l of lists) {
        while (l) { vals.push(l.val); l = l.next; }
    }
    vals.sort((a, b) => a - b);
    const dummy = new ListNode(0);
    let curr = dummy;
    for (const v of vals) { curr.next = new ListNode(v); curr = curr.next; }
    return dummy.next;
}`,
      java: `import java.util.PriorityQueue;
class Solution {
    public ListNode mergeKLists(ListNode[] lists) {
        PriorityQueue<ListNode> pq = new PriorityQueue<>((a, b) -> a.val - b.val);
        for (ListNode l : lists) if (l != null) pq.offer(l);
        ListNode dummy = new ListNode(0), curr = dummy;
        while (!pq.isEmpty()) {
            ListNode node = pq.poll();
            curr.next = node;
            curr = curr.next;
            if (node.next != null) pq.offer(node.next);
        }
        return dummy.next;
    }
}`,
      cpp: `class Solution {
public:
    ListNode* mergeKLists(vector<ListNode*>& lists) {
        auto cmp = [](ListNode* a, ListNode* b) { return a->val > b->val; };
        priority_queue<ListNode*, vector<ListNode*>, decltype(cmp)> pq(cmp);
        for (auto l : lists) if (l) pq.push(l);
        ListNode dummy(0);
        ListNode* curr = &dummy;
        while (!pq.empty()) {
            ListNode* node = pq.top(); pq.pop();
            curr->next = node;
            curr = curr->next;
            if (node->next) pq.push(node->next);
        }
        return dummy.next;
    }
};`,
    },
    hints: ['Min-Heap of size K storing the head node of each linked list.'],
    editorial: `Priority queue of size K extracts the smallest head node and enqueues its successor in O(N log K) time with O(K) space.`,
    expectedTimeComplexity: 'O(N log K)',
    expectedSpaceComplexity: 'O(K)',
  },
  {
    problemNumber: 76,
    title: 'Task Scheduler',
    slug: 'task-scheduler',
    description: `Given a characters array \`tasks\`, representing the tasks a CPU needs to do, where each letter represents a different task. Tasks could be done in any order. Each task is done in one unit of time. For each unit of time, the CPU could complete either one task or just be idle.

However, there is a non-negative integer \`n\` that represents the cooldown period between two **same tasks** (the same letter in the array).

Return *the least number of units of times that the CPU will take to finish all the given tasks*.`,
    difficulty: 'Medium',
    pattern: 'greedy',
    topicTags: ['Array', 'Hash Table', 'Greedy', 'Sorting', 'Heap', 'Counting'],
    companyTags: ['Meta', 'Amazon', 'Flipkart'],
    inputFormat: 'tasks = ["A","A","A","B","B","B"], n = 2',
    outputFormat: '8',
    constraints: `• 1 <= tasks.length <= 10^4
• 0 <= n <= 100`,
    examples: [
      { input: 'tasks = ["A","A","A","B","B","B"], n = 2', output: '8', explanation: 'A -> B -> idle -> A -> B -> idle -> A -> B.' },
    ],
    testCases: [
      { input: '["A","A","A","B","B","B"]\n2', expectedOutput: '8', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def leastInterval(self, tasks: list[str], n: int) -> int: pass`,
      javascript: `function leastInterval(tasks, n) {}`,
      java: `class Solution { public int leastInterval(char[] tasks, int n) { return 0; } }`,
      cpp: `class Solution { public: int leastInterval(vector<char>& tasks, int n) { return 0; } };`,
    },
    solutionCode: {
      python: `class Solution:
    def leastInterval(self, tasks: list[str], n: int) -> int:
        from collections import Counter
        counts = Counter(tasks)
        max_f = max(counts.values())
        max_count = sum(1 for f in counts.values() if f == max_f)
        return max(len(tasks), (max_f - 1) * (n + 1) + max_count)`,
      javascript: `function leastInterval(tasks, n) {
    const counts = {};
    for (const t of tasks) counts[t] = (counts[t] || 0) + 1;
    const maxF = Math.max(...Object.values(counts));
    let maxCount = 0;
    for (const v of Object.values(counts)) if (v === maxF) maxCount++;
    return Math.max(tasks.length, (maxF - 1) * (n + 1) + maxCount);
}`,
      java: `class Solution {
    public int leastInterval(char[] tasks, int n) {
        int[] counts = new int[26];
        int maxF = 0;
        for (char c : tasks) {
            counts[c - 'A']++;
            maxF = Math.max(maxF, counts[c - 'A']);
        }
        int maxCount = 0;
        for (int c : counts) if (c == maxF) maxCount++;
        return Math.max(tasks.length, (maxF - 1) * (n + 1) + maxCount);
    }
}`,
      cpp: `class Solution {
public:
    int leastInterval(vector<char>& tasks, int n) {
        vector<int> counts(26, 0);
        int maxF = 0;
        for (char c : tasks) {
            counts[c - 'A']++;
            maxF = max(maxF, counts[c - 'A']);
        }
        int maxCount = 0;
        for (int c : counts) if (c == maxF) maxCount++;
        return max((int)tasks.size(), (maxF - 1) * (n + 1) + maxCount);
    }
};`,
    },
    hints: ['Count the most frequent tasks: `(max_freq - 1) * (n + 1) + count_of_max_freq`.'],
    editorial: `Mathematical greedy formula scheduling most frequent tasks with gap n in O(N) time and O(1) space.`,
    expectedTimeComplexity: 'O(N)',
    expectedSpaceComplexity: 'O(1)',
  },

  // 77-80: Greedy
  {
    problemNumber: 77,
    title: 'Jump Game',
    slug: 'jump-game',
    description: `You are given an integer array \`nums\`. You are initially positioned at the array's **first index**, and each element in the array represents your maximum jump length at that position.

Return \`true\` *if you can reach the last index, or* \`false\` *otherwise*.`,
    difficulty: 'Medium',
    pattern: 'greedy',
    topicTags: ['Array', 'Dynamic Programming', 'Greedy'],
    companyTags: ['Amazon', 'Microsoft', 'Google', 'Adobe', 'Flipkart'],
    inputFormat: 'nums = [2,3,1,1,4]',
    outputFormat: 'true',
    constraints: `• 1 <= nums.length <= 10^4`,
    examples: [
      { input: 'nums = [2,3,1,1,4]', output: 'true', explanation: 'Jump 1 step from 0 to 1, then 3 steps to the last index.' },
      { input: 'nums = [3,2,1,0,4]', output: 'false', explanation: 'Will always arrive at index 3.' },
    ],
    testCases: [
      { input: '[2,3,1,1,4]', expectedOutput: 'true', isHidden: false },
      { input: '[3,2,1,0,4]', expectedOutput: 'false', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def canJump(self, nums: list[int]) -> bool: pass`,
      javascript: `function canJump(nums) {}`,
      java: `class Solution { public boolean canJump(int[] nums) { return false; } }`,
      cpp: `class Solution { public: bool canJump(vector<int>& nums) { return false; } };`,
    },
    solutionCode: {
      python: `class Solution:
    def canJump(self, nums: list[int]) -> bool:
        max_reach = 0
        for i, jump in enumerate(nums):
            if i > max_reach: return False
            max_reach = max(max_reach, i + jump)
        return True`,
      javascript: `function canJump(nums) {
    let maxReach = 0;
    for (let i = 0; i < nums.length; i++) {
        if (i > maxReach) return false;
        maxReach = Math.max(maxReach, i + nums[i]);
    }
    return true;
}`,
      java: `class Solution {
    public boolean canJump(int[] nums) {
        int maxReach = 0;
        for (int i = 0; i < nums.length; i++) {
            if (i > maxReach) return false;
            maxReach = Math.max(maxReach, i + nums[i]);
        }
        return true;
    }
}`,
      cpp: `class Solution {
public:
    bool canJump(vector<int>& nums) {
        int maxReach = 0;
        for (int i = 0; i < nums.size(); i++) {
            if (i > maxReach) return false;
            maxReach = max(maxReach, i + nums[i]);
        }
        return true;
    }
};`,
    },
    hints: ['Track the furthest reachable index. If current index exceeds furthest reach, return false.'],
    editorial: `Greedy scan updating \`maxReach = max(maxReach, i + nums[i])\` in O(N) time and O(1) space.`,
    expectedTimeComplexity: 'O(N)',
    expectedSpaceComplexity: 'O(1)',
  },
  {
    problemNumber: 78,
    title: 'Gas Station',
    slug: 'gas-station',
    description: `There are \`n\` gas stations along a circular route, where the amount of gas at the \`i\`-th station is \`gas[i]\`.

You have a car with an unlimited gas tank and it costs \`cost[i]\` of gas to travel from the \`i\`-th station to its next \`(i + 1)\`-th station.

Return *the starting gas station's index if you can travel around the circuit once in the clockwise direction, otherwise return* \`-1\`.`,
    difficulty: 'Medium',
    pattern: 'greedy',
    topicTags: ['Array', 'Greedy'],
    companyTags: ['Amazon', 'Google', 'Microsoft', 'Flipkart'],
    inputFormat: 'gas = [1,2,3,4,5], cost = [3,4,5,1,2]',
    outputFormat: '3',
    constraints: `• n == gas.length == cost.length`,
    examples: [
      { input: 'gas = [1,2,3,4,5], cost = [3,4,5,1,2]', output: '3', explanation: 'Start at station 3 and complete circle.' },
    ],
    testCases: [
      { input: '[1,2,3,4,5]\n[3,4,5,1,2]', expectedOutput: '3', isHidden: false },
      { input: '[2,3,4]\n[3,4,3]', expectedOutput: '-1', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def canCompleteCircuit(self, gas: list[int], cost: list[int]) -> int: pass`,
      javascript: `function canCompleteCircuit(gas, cost) {}`,
      java: `class Solution { public int canCompleteCircuit(int[] gas, int[] cost) { return -1; } }`,
      cpp: `class Solution { public: int canCompleteCircuit(vector<int>& gas, vector<int>& cost) { return -1; } };`,
    },
    solutionCode: {
      python: `class Solution:
    def canCompleteCircuit(self, gas: list[int], cost: list[int]) -> int:
        if sum(gas) < sum(cost): return -1
        total_tank, start = 0, 0
        for i in range(len(gas)):
            total_tank += gas[i] - cost[i]
            if total_tank < 0:
                start = i + 1
                total_tank = 0
        return start`,
      javascript: `function canCompleteCircuit(gas, cost) {
    let totalGas = 0, totalCost = 0, curTank = 0, start = 0;
    for (let i = 0; i < gas.length; i++) {
        totalGas += gas[i];
        totalCost += cost[i];
        curTank += gas[i] - cost[i];
        if (curTank < 0) {
            start = i + 1;
            curTank = 0;
        }
    }
    return totalGas < totalCost ? -1 : start;
}`,
      java: `class Solution {
    public int canCompleteCircuit(int[] gas, int[] cost) {
        int totalGas = 0, totalCost = 0, curTank = 0, start = 0;
        for (int i = 0; i < gas.length; i++) {
            totalGas += gas[i];
            totalCost += cost[i];
            curTank += gas[i] - cost[i];
            if (curTank < 0) {
                start = i + 1;
                curTank = 0;
            }
        }
        return totalGas < totalCost ? -1 : start;
    }
}`,
      cpp: `class Solution {
public:
    int canCompleteCircuit(vector<int>& gas, vector<int>& cost) {
        int totalGas = 0, totalCost = 0, curTank = 0, start = 0;
        for (int i = 0; i < gas.size(); i++) {
            totalGas += gas[i];
            totalCost += cost[i];
            curTank += gas[i] - cost[i];
            if (curTank < 0) {
                start = i + 1;
                curTank = 0;
            }
        }
        return totalGas < totalCost ? -1 : start;
    }
};`,
    },
    hints: ['If total gas >= total cost, a solution is guaranteed to exist. Whenever current tank dips below 0, reset start to i + 1.'],
    editorial: `Greedy observation: If sum(gas) >= sum(cost), exactly one unique solution exists in O(N) time and O(1) space.`,
    expectedTimeComplexity: 'O(N)',
    expectedSpaceComplexity: 'O(1)',
  },
  {
    problemNumber: 79,
    title: 'Hand of Straights',
    slug: 'hand-of-straights',
    description: `Alice has some number of cards and she wants to rearrange the cards into groups so that each group is of size \`groupSize\`, and consists of \`groupSize\` consecutive cards.

Given an integer array \`hand\` and an integer \`groupSize\`, return \`true\` if she can rearrange the cards, or \`false\` otherwise.`,
    difficulty: 'Medium',
    pattern: 'greedy',
    topicTags: ['Array', 'Hash Table', 'Greedy', 'Sorting'],
    companyTags: ['Google'],
    inputFormat: 'hand = [1,2,3,6,2,3,4,7,8], groupSize = 3',
    outputFormat: 'true',
    constraints: `• 1 <= hand.length <= 10^4`,
    examples: [
      { input: 'hand = [1,2,3,6,2,3,4,7,8], groupSize = 3', output: 'true', explanation: 'Groups: [1,2,3], [2,3,4], [6,7,8].' },
    ],
    testCases: [
      { input: '[1,2,3,6,2,3,4,7,8]\n3', expectedOutput: 'true', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def isNStraightHand(self, hand: list[int], groupSize: int) -> bool: pass`,
      javascript: `function isNStraightHand(hand, groupSize) {}`,
      java: `class Solution { public boolean isNStraightHand(int[] hand, int groupSize) { return false; } }`,
      cpp: `class Solution { public: bool isNStraightHand(vector<int>& hand, int groupSize) { return false; } };`,
    },
    solutionCode: {
      python: `import heapq
from collections import Counter
class Solution:
    def isNStraightHand(self, hand: list[int], groupSize: int) -> bool:
        if len(hand) % groupSize != 0: return False
        counts = Counter(hand)
        min_heap = list(counts.keys())
        heapq.heapify(min_heap)
        while min_heap:
            first = min_heap[0]
            for i in range(first, first + groupSize):
                if counts[i] == 0: return False
                counts[i] -= 1
                if counts[i] == 0:
                    if i != min_heap[0]: return False
                    heapq.heappop(min_heap)
        return True`,
      javascript: `function isNStraightHand(hand, groupSize) {
    if (hand.length % groupSize !== 0) return false;
    hand.sort((a, b) => a - b);
    const count = new Map();
    for (const n of hand) count.set(n, (count.get(n) || 0) + 1);
    for (const n of hand) {
        if (count.get(n) === 0) continue;
        for (let i = 0; i < groupSize; i++) {
            const card = n + i;
            if ((count.get(card) || 0) === 0) return false;
            count.set(card, count.get(card) - 1);
        }
    }
    return true;
}`,
      java: `import java.util.*;
class Solution {
    public boolean isNStraightHand(int[] hand, int groupSize) {
        if (hand.length % groupSize != 0) return false;
        TreeMap<Integer, Integer> map = new TreeMap<>();
        for (int h : hand) map.put(h, map.getOrDefault(h, 0) + 1);
        for (int key : map.keySet()) {
            int count = map.get(key);
            if (count > 0) {
                for (int i = 0; i < groupSize; i++) {
                    if (map.getOrDefault(key + i, 0) < count) return false;
                    map.put(key + i, map.get(key + i) - count);
                }
            }
        }
        return true;
    }
}`,
      cpp: `class Solution {
public:
    bool isNStraightHand(vector<int>& hand, int groupSize) {
        if (hand.size() % groupSize != 0) return false;
        map<int, int> count;
        for (int n : hand) count[n]++;
        for (auto& p : count) {
            if (p.second > 0) {
                int c = p.second;
                for (int i = 0; i < groupSize; i++) {
                    if (count[p.first + i] < c) return false;
                    count[p.first + i] -= c;
                }
            }
        }
        return true;
    }
};`,
    },
    hints: ['Sort the cards, greedily build groups starting from the smallest available card.'],
    editorial: `Greedy grouping starting from smallest keys using TreeMap or sorting in O(N log N).`,
    expectedTimeComplexity: 'O(N log N)',
    expectedSpaceComplexity: 'O(N)',
  },
  {
    problemNumber: 80,
    title: 'Partition Labels',
    slug: 'partition-labels',
    description: `You are given a string \`s\`. We want to partition the string into as many parts as possible so that each letter appears in at most one part.

Return *a list of integers representing the size of these parts*.`,
    difficulty: 'Medium',
    pattern: 'greedy',
    topicTags: ['Hash Table', 'Two Pointers', 'String', 'Greedy'],
    companyTags: ['Amazon', 'Google'],
    inputFormat: 's = "ababcbacadefegdehijhklij"',
    outputFormat: '[9,7,8]',
    constraints: `• 1 <= s.length <= 500`,
    examples: [
      { input: 's = "ababcbacadefegdehijhklij"', output: '[9,7,8]', explanation: 'Partitions: "ababcbaca", "defegde", "hijhklij".' },
    ],
    testCases: [
      { input: '"ababcbacadefegdehijhklij"', expectedOutput: '[9,7,8]', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def partitionLabels(self, s: str) -> list[int]: pass`,
      javascript: `function partitionLabels(s) {}`,
      java: `class Solution { public List<Integer> partitionLabels(String s) { return new ArrayList<>(); } }`,
      cpp: `class Solution { public: vector<int> partitionLabels(string s) { return {}; } };`,
    },
    solutionCode: {
      python: `class Solution:
    def partitionLabels(self, s: str) -> list[int]:
        last = {c: i for i, c in enumerate(s)}
        res = []
        start, end = 0, 0
        for i, c in enumerate(s):
            end = max(end, last[c])
            if i == end:
                res.append(end - start + 1)
                start = i + 1
        return res`,
      javascript: `function partitionLabels(s) {
    const last = {};
    for (let i = 0; i < s.length; i++) last[s[i]] = i;
    const res = [];
    let start = 0, end = 0;
    for (let i = 0; i < s.length; i++) {
        end = Math.max(end, last[s[i]]);
        if (i === end) {
            res.push(end - start + 1);
            start = i + 1;
        }
    }
    return res;
}`,
      java: `import java.util.*;
class Solution {
    public List<Integer> partitionLabels(String s) {
        int[] last = new int[26];
        for (int i = 0; i < s.length(); i++) last[s.charAt(i) - 'a'] = i;
        List<Integer> res = new ArrayList<>();
        int start = 0, end = 0;
        for (int i = 0; i < s.length(); i++) {
            end = Math.max(end, last[s.charAt(i) - 'a']);
            if (i == end) {
                res.add(end - start + 1);
                start = i + 1;
            }
        }
        return res;
    }
}`,
      cpp: `class Solution {
public:
    vector<int> partitionLabels(string s) {
        vector<int> last(26, 0);
        for (int i = 0; i < s.size(); i++) last[s[i] - 'a'] = i;
        vector<int> res;
        int start = 0, end = 0;
        for (int i = 0; i < s.size(); i++) {
            end = max(end, last[s[i] - 'a']);
            if (i == end) {
                res.push_back(end - start + 1);
                start = i + 1;
            }
        }
        return res;
    }
};`,
    },
    hints: ['Map each character to its last occurrence index in string.'],
    editorial: `Record last occurrence of each character. Greedily expand partition boundary until current index reaches the furthest last occurrence. Time: O(N), Space: O(1).`,
    expectedTimeComplexity: 'O(N)',
    expectedSpaceComplexity: 'O(1)',
  },

  // 81-85: 1D Dynamic Programming
  {
    problemNumber: 81,
    title: 'Climbing Stairs',
    slug: 'climbing-stairs',
    description: `You are climbing a staircase. It takes \`n\` steps to reach the top.

Each time you can either climb \`1\` or \`2\` steps. In how many distinct ways can you climb to the top?`,
    difficulty: 'Easy',
    pattern: '1d-dp',
    topicTags: ['Math', 'Dynamic Programming', 'Memoization'],
    companyTags: ['Amazon', 'Google', 'Apple', 'Adobe', 'TCS', 'Infosys', 'Accenture', 'Zoho'],
    inputFormat: 'n = 3',
    outputFormat: '3',
    constraints: `• 1 <= n <= 45`,
    examples: [
      { input: 'n = 2', output: '2', explanation: '1+1 or 2.' },
      { input: 'n = 3', output: '3', explanation: '1+1+1, 1+2, 2+1.' },
    ],
    testCases: [
      { input: '2', expectedOutput: '2', isHidden: false },
      { input: '3', expectedOutput: '3', isHidden: false },
      { input: '5', expectedOutput: '8', isHidden: true },
    ],
    starterCode: {
      python: `class Solution:
    def climbStairs(self, n: int) -> int: pass`,
      javascript: `function climbStairs(n) {}`,
      java: `class Solution { public int climbStairs(int n) { return 0; } }`,
      cpp: `class Solution { public: int climbStairs(int n) { return 0; } };`,
    },
    solutionCode: {
      python: `class Solution:
    def climbStairs(self, n: int) -> int:
        if n <= 2: return n
        a, b = 1, 2
        for _ in range(3, n + 1):
            a, b = b, a + b
        return b`,
      javascript: `function climbStairs(n) {
    if (n <= 2) return n;
    let a = 1, b = 2;
    for (let i = 3; i <= n; i++) {
        const c = a + b; a = b; b = c;
    }
    return b;
}`,
      java: `class Solution {
    public int climbStairs(int n) {
        if (n <= 2) return n;
        int a = 1, b = 2;
        for (int i = 3; i <= n; i++) {
            int c = a + b; a = b; b = c;
        }
        return b;
    }
}`,
      cpp: `class Solution {
public:
    int climbStairs(int n) {
        if (n <= 2) return n;
        int a = 1, b = 2;
        for (int i = 3; i <= n; i++) {
            int c = a + b; a = b; b = c;
        }
        return b;
    }
};`,
    },
    hints: ['To reach step n, you came from step n - 1 or step n - 2. Fibonacci recurrence: `dp[n] = dp[n-1] + dp[n-2]`.'],
    editorial: `Fibonacci recurrence in O(N) time and O(1) space.`,
    expectedTimeComplexity: 'O(N)',
    expectedSpaceComplexity: 'O(1)',
  },
  {
    problemNumber: 82,
    title: 'House Robber',
    slug: 'house-robber',
    description: `You are a professional robber planning to rob houses along a street. Each house has a certain amount of money stashed, the only constraint stopping you from robbing each of them is that adjacent houses have security systems connected and **it will automatically contact the police if two adjacent houses were broken into on the same night**.

Return *the maximum amount of money you can rob tonight without alerting the police*.`,
    difficulty: 'Medium',
    pattern: '1d-dp',
    topicTags: ['Array', 'Dynamic Programming'],
    companyTags: ['Amazon', 'Google', 'Microsoft', 'Accenture'],
    inputFormat: 'nums = [1,2,3,1]',
    outputFormat: '4',
    constraints: `• 1 <= nums.length <= 100`,
    examples: [
      { input: 'nums = [1,2,3,1]', output: '4', explanation: 'Rob house 1 (1) + house 3 (3) = 4.' },
    ],
    testCases: [
      { input: '[1,2,3,1]', expectedOutput: '4', isHidden: false },
      { input: '[2,7,9,3,1]', expectedOutput: '12', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def rob(self, nums: list[int]) -> int: pass`,
      javascript: `function rob(nums) {}`,
      java: `class Solution { public int rob(int[] nums) { return 0; } }`,
      cpp: `class Solution { public: int rob(vector<int>& nums) { return 0; } };`,
    },
    solutionCode: {
      python: `class Solution:
    def rob(self, nums: list[int]) -> int:
        rob1, rob2 = 0, 0
        for n in nums:
            rob1, rob2 = rob2, max(rob1 + n, rob2)
        return rob2`,
      javascript: `function rob(nums) {
    let rob1 = 0, rob2 = 0;
    for (const n of nums) {
        const temp = Math.max(rob1 + n, rob2);
        rob1 = rob2;
        rob2 = temp;
    }
    return rob2;
}`,
      java: `class Solution {
    public int rob(int[] nums) {
        int rob1 = 0, rob2 = 0;
        for (int n : nums) {
            int temp = Math.max(rob1 + n, rob2);
            rob1 = rob2;
            rob2 = temp;
        }
        return rob2;
    }
}`,
      cpp: `class Solution {
public:
    int rob(vector<int>& nums) {
        int rob1 = 0, rob2 = 0;
        for (int n : nums) {
            int temp = max(rob1 + n, rob2);
            rob1 = rob2;
            rob2 = temp;
        }
        return rob2;
    }
};`,
    },
    hints: ['`dp[i] = max(dp[i-1], dp[i-2] + nums[i])`.'],
    editorial: `Track two states: rob current house or skip current house. Time: O(N), Space: O(1).`,
    expectedTimeComplexity: 'O(N)',
    expectedSpaceComplexity: 'O(1)',
  },
  {
    problemNumber: 83,
    title: 'Coin Change',
    slug: 'coin-change',
    description: `You are given an integer array \`coins\` representing coins of different denominations and an integer \`amount\` representing a total amount of money.

Return *the fewest number of coins that you need to make up that amount*. If that amount of money cannot be made up by any combination of the coins, return \`-1\`.`,
    difficulty: 'Medium',
    pattern: '1d-dp',
    topicTags: ['Array', 'Dynamic Programming', 'Breadth-First Search'],
    companyTags: ['Amazon', 'Meta', 'Google', 'Bloomberg', 'Adobe', 'Flipkart', 'Infosys'],
    inputFormat: 'coins = [1,2,5], amount = 11',
    outputFormat: '3',
    constraints: `• 1 <= coins.length <= 12
• 0 <= amount <= 10^4`,
    examples: [
      { input: 'coins = [1,2,5], amount = 11', output: '3', explanation: '11 = 5 + 5 + 1' },
      { input: 'coins = [2], amount = 3', output: '-1', explanation: 'Cannot be formed.' },
    ],
    testCases: [
      { input: '[1,2,5]\n11', expectedOutput: '3', isHidden: false },
      { input: '[2]\n3', expectedOutput: '-1', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def coinChange(self, coins: list[int], amount: int) -> int: pass`,
      javascript: `function coinChange(coins, amount) {}`,
      java: `class Solution { public int coinChange(int[] coins, int amount) { return -1; } }`,
      cpp: `class Solution { public: int coinChange(vector<int>& coins, int amount) { return -1; } };`,
    },
    solutionCode: {
      python: `class Solution:
    def coinChange(self, coins: list[int], amount: int) -> int:
        dp = [float('inf')] * (amount + 1)
        dp[0] = 0
        for a in range(1, amount + 1):
            for c in coins:
                if a - c >= 0:
                    dp[a] = min(dp[a], 1 + dp[a - c])
        return dp[amount] if dp[amount] != float('inf') else -1`,
      javascript: `function coinChange(coins, amount) {
    const dp = new Array(amount + 1).fill(Infinity);
    dp[0] = 0;
    for (let a = 1; a <= amount; a++) {
        for (const c of coins) {
            if (a - c >= 0) dp[a] = Math.min(dp[a], 1 + dp[a - c]);
        }
    }
    return dp[amount] === Infinity ? -1 : dp[amount];
}`,
      java: `import java.util.Arrays;
class Solution {
    public int coinChange(int[] coins, int amount) {
        int[] dp = new int[amount + 1];
        Arrays.fill(dp, amount + 1);
        dp[0] = 0;
        for (int a = 1; a <= amount; a++) {
            for (int c : coins) {
                if (a - c >= 0) dp[a] = Math.min(dp[a], 1 + dp[a - c]);
            }
        }
        return dp[amount] > amount ? -1 : dp[amount];
    }
}`,
      cpp: `class Solution {
public:
    int coinChange(vector<int>& coins, int amount) {
        vector<int> dp(amount + 1, amount + 1);
        dp[0] = 0;
        for (int a = 1; a <= amount; a++) {
            for (int c : coins) {
                if (a - c >= 0) dp[a] = min(dp[a], 1 + dp[a - c]);
            }
        }
        return dp[amount] > amount ? -1 : dp[amount];
    }
};`,
    },
    hints: ['`dp[amount] = min(dp[amount - coin] + 1)` for each coin.'],
    editorial: `Bottom-up DP calculating minimum coins for each sub-amount from 1 to amount in O(amount * len(coins)).`,
    expectedTimeComplexity: 'O(amount * N)',
    expectedSpaceComplexity: 'O(amount)',
  },
  {
    problemNumber: 84,
    title: 'Longest Increasing Subsequence',
    slug: 'longest-increasing-subsequence',
    description: `Given an integer array \`nums\`, return *the length of the longest strictly increasing subsequence*.`,
    difficulty: 'Medium',
    pattern: '1d-dp',
    topicTags: ['Array', 'Binary Search', 'Dynamic Programming'],
    companyTags: ['Amazon', 'Google', 'Meta'],
    inputFormat: 'nums = [10,9,2,5,3,7,101,18]',
    outputFormat: '4',
    constraints: `• 1 <= nums.length <= 2500`,
    examples: [
      { input: 'nums = [10,9,2,5,3,7,101,18]', output: '4', explanation: 'The longest increasing subsequence is [2, 3, 7, 101].' },
    ],
    testCases: [
      { input: '[10,9,2,5,3,7,101,18]', expectedOutput: '4', isHidden: false },
      { input: '[0,1,0,3,2,3]', expectedOutput: '4', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def lengthOfLIS(self, nums: list[int]) -> int: pass`,
      javascript: `function lengthOfLIS(nums) {}`,
      java: `class Solution { public int lengthOfLIS(int[] nums) { return 0; } }`,
      cpp: `class Solution { public: int lengthOfLIS(vector<int>& nums) { return 0; } };`,
    },
    solutionCode: {
      python: `import bisect
class Solution:
    def lengthOfLIS(self, nums: list[int]) -> int:
        tails = []
        for n in nums:
            idx = bisect.bisect_left(tails, n)
            if idx == len(tails): tails.append(n)
            else: tails[idx] = n
        return len(tails)`,
      javascript: `function lengthOfLIS(nums) {
    const tails = [];
    for (const n of nums) {
        let l = 0, r = tails.length;
        while (l < r) {
            const m = (l + r) >> 1;
            if (tails[m] < n) l = m + 1;
            else r = m;
        }
        tails[l] = n;
    }
    return tails.length;
}`,
      java: `import java.util.ArrayList;
class Solution {
    public int lengthOfLIS(int[] nums) {
        ArrayList<Integer> tails = new ArrayList<>();
        for (int n : nums) {
            int l = 0, r = tails.size();
            while (l < r) {
                int m = (l + r) / 2;
                if (tails.get(m) < n) l = m + 1;
                else r = m;
            }
            if (l == tails.size()) tails.add(n);
            else tails.set(l, n);
        }
        return tails.size();
    }
}`,
      cpp: `class Solution {
public:
    int lengthOfLIS(vector<int>& nums) {
        vector<int> tails;
        for (int n : nums) {
            auto it = lower_bound(tails.begin(), tails.end(), n);
            if (it == tails.end()) tails.push_back(n);
            else *it = n;
        }
        return tails.size();
    }
};`,
    },
    hints: ['Patience sorting with binary search builds the tail array in O(N log N).'],
    editorial: `Binary search (Patience Sorting) maintains the smallest tail of all increasing subsequences of length i+1. Time: O(N log N), Space: O(N).`,
    expectedTimeComplexity: 'O(N log N)',
    expectedSpaceComplexity: 'O(N)',
  },
  {
    problemNumber: 85,
    title: 'Word Break',
    slug: 'word-break',
    description: `Given a string \`s\` and a dictionary of strings \`wordDict\`, return \`true\` if \`s\` can be segmented into a space-separated sequence of one or more dictionary words.`,
    difficulty: 'Medium',
    pattern: '1d-dp',
    topicTags: ['Array', 'Hash Table', 'String', 'Dynamic Programming', 'Trie', 'Memoization'],
    companyTags: ['Amazon', 'Meta', 'Bloomberg'],
    inputFormat: 's = "leetcode", wordDict = ["leet","code"]',
    outputFormat: 'true',
    constraints: `• 1 <= s.length <= 300`,
    examples: [
      { input: 's = "leetcode", wordDict = ["leet","code"]', output: 'true', explanation: '"leetcode" can be segmented as "leet code".' },
    ],
    testCases: [
      { input: '"leetcode"\n["leet","code"]', expectedOutput: 'true', isHidden: false },
      { input: '"applepenapple"\n["apple","pen"]', expectedOutput: 'true', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def wordBreak(self, s: str, wordDict: list[str]) -> bool: pass`,
      javascript: `function wordBreak(s, wordDict) {}`,
      java: `class Solution { public boolean wordBreak(String s, List<String> wordDict) { return false; } }`,
      cpp: `class Solution { public: bool wordBreak(string s, vector<string>& wordDict) { return false; } };`,
    },
    solutionCode: {
      python: `class Solution:
    def wordBreak(self, s: str, wordDict: list[str]) -> bool:
        words = set(wordDict)
        dp = [False] * (len(s) + 1)
        dp[len(s)] = True
        for i in range(len(s) - 1, -1, -1):
            for w in words:
                if (i + len(w)) <= len(s) and s[i : i + len(w)] == w:
                    dp[i] = dp[i + len(w)]
                    if dp[i]: break
        return dp[0]`,
      javascript: `function wordBreak(s, wordDict) {
    const words = new Set(wordDict);
    const dp = new Array(s.length + 1).fill(false);
    dp[s.length] = true;
    for (let i = s.length - 1; i >= 0; i--) {
        for (const w of words) {
            if (i + w.length <= s.length && s.substring(i, i + w.length) === w) {
                dp[i] = dp[i + w.length];
                if (dp[i]) break;
            }
        }
    }
    return dp[0];
}`,
      java: `import java.util.*;
class Solution {
    public boolean wordBreak(String s, List<String> wordDict) {
        Set<String> set = new HashSet<>(wordDict);
        boolean[] dp = new boolean[s.length() + 1];
        dp[0] = true;
        for (int i = 1; i <= s.length(); i++) {
            for (int j = 0; j < i; j++) {
                if (dp[j] && set.contains(s.substring(j, i))) {
                    dp[i] = true;
                    break;
                }
            }
        }
        return dp[s.length()];
    }
}`,
      cpp: `class Solution {
public:
    bool wordBreak(string s, vector<string>& wordDict) {
        unordered_set<string> dict(wordDict.begin(), wordDict.end());
        vector<bool> dp(s.size() + 1, false);
        dp[0] = true;
        for (int i = 1; i <= s.size(); i++) {
            for (int j = 0; j < i; j++) {
                if (dp[j] && dict.count(s.substr(j, i - j))) {
                    dp[i] = true;
                    break;
                }
            }
        }
        return dp[s.size()];
    }
};`,
    },
    hints: ['`dp[i] = true` if `dp[j] == true` and substring `j..i` is in dictionary.'],
    editorial: `1D DP tracking valid prefix reachability in O(N^2) time with O(N) space.`,
    expectedTimeComplexity: 'O(N^2)',
    expectedSpaceComplexity: 'O(N)',
  },

  // 86-90: 2D Dynamic Programming
  {
    problemNumber: 86,
    title: 'Unique Paths',
    slug: 'unique-paths',
    description: `There is a robot on an \`m x n\` grid. The robot is initially located at the **top-left corner** (\`grid[0][0]\`). The robot tries to move to the **bottom-right corner** (\`grid[m - 1][n - 1]\`). The robot can only move either down or right at any point in time.

Given the two integers \`m\` and \`n\`, return *the number of possible unique paths that the robot can take to reach the bottom-right corner*.`,
    difficulty: 'Medium',
    pattern: '2d-dp',
    topicTags: ['Math', 'Dynamic Programming', 'Combinatorics'],
    companyTags: ['Amazon', 'Google', 'Meta', 'Adobe'],
    inputFormat: 'm = 3, n = 7',
    outputFormat: '28',
    constraints: `• 1 <= m, n <= 100`,
    examples: [
      { input: 'm = 3, n = 7', output: '28', explanation: '28 distinct paths.' },
    ],
    testCases: [
      { input: '3\n7', expectedOutput: '28', isHidden: false },
      { input: '3\n2', expectedOutput: '3', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def uniquePaths(self, m: int, n: int) -> int: pass`,
      javascript: `function uniquePaths(m, n) {}`,
      java: `class Solution { public int uniquePaths(int m, int n) { return 0; } }`,
      cpp: `class Solution { public: int uniquePaths(int m, int n) { return 0; } };`,
    },
    solutionCode: {
      python: `class Solution:
    def uniquePaths(self, m: int, n: int) -> int:
        row = [1] * n
        for _ in range(m - 1):
            new_row = [1] * n
            for j in range(n - 2, -1, -1):
                new_row[j] = new_row[j + 1] + row[j]
            row = new_row
        return row[0]`,
      javascript: `function uniquePaths(m, n) {
    const row = new Array(n).fill(1);
    for (let i = 1; i < m; i++) {
        for (let j = 1; j < n; j++) {
            row[j] += row[j - 1];
        }
    }
    return row[n - 1];
}`,
      java: `import java.util.Arrays;
class Solution {
    public int uniquePaths(int m, int n) {
        int[] row = new int[n];
        Arrays.fill(row, 1);
        for (int i = 1; i < m; i++) {
            for (int j = 1; j < n; j++) row[j] += row[j - 1];
        }
        return row[n - 1];
    }
}`,
      cpp: `class Solution {
public:
    int uniquePaths(int m, int n) {
        vector<int> row(n, 1);
        for (int i = 1; i < m; i++) {
            for (int j = 1; j < n; j++) row[j] += row[j - 1];
        }
        return row[n - 1];
    }
};`,
    },
    hints: ['`dp[r][c] = dp[r-1][c] + dp[r][c-1]`.'],
    editorial: `Grid paths DP with 1D row memory optimization running in O(M * N) time with O(N) space.`,
    expectedTimeComplexity: 'O(M * N)',
    expectedSpaceComplexity: 'O(N)',
  },
  {
    problemNumber: 87,
    title: 'Edit Distance',
    slug: 'edit-distance',
    description: `Given two strings \`word1\` and \`word2\`, return *the minimum number of operations required to convert \`word1\` to \`word2\`*.

You have the following three operations permitted on a word:
- Insert a character
- Delete a character
- Replace a character`,
    difficulty: 'Medium',
    pattern: '2d-dp',
    topicTags: ['String', 'Dynamic Programming'],
    companyTags: ['Google', 'Amazon', 'Microsoft'],
    inputFormat: 'word1 = "horse", word2 = "ros"',
    outputFormat: '3',
    constraints: `• 0 <= word1.length, word2.length <= 500`,
    examples: [
      { input: 'word1 = "horse", word2 = "ros"', output: '3', explanation: 'horse -> rorse -> rose -> ros (3 ops).' },
    ],
    testCases: [
      { input: '"horse"\n"ros"', expectedOutput: '3', isHidden: false },
      { input: '"intention"\n"execution"', expectedOutput: '5', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def minDistance(self, word1: str, word2: str) -> int: pass`,
      javascript: `function minDistance(word1, word2) {}`,
      java: `class Solution { public int minDistance(String word1, String word2) { return 0; } }`,
      cpp: `class Solution { public: int minDistance(string word1, string word2) { return 0; } };`,
    },
    solutionCode: {
      python: `class Solution:
    def minDistance(self, word1: str, word2: str) -> int:
        m, n = len(word1), len(word2)
        dp = [[0] * (n + 1) for _ in range(m + 1)]
        for i in range(m + 1): dp[i][0] = i
        for j in range(n + 1): dp[0][j] = j
        for i in range(1, m + 1):
            for j in range(1, n + 1):
                if word1[i - 1] == word2[j - 1]:
                    dp[i][j] = dp[i - 1][j - 1]
                else:
                    dp[i][j] = 1 + min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1])
        return dp[m][n]`,
      javascript: `function minDistance(word1, word2) {
    const m = word1.length, n = word2.length;
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = 0; i <= m; i++) dp[i][0] = i;
    for (let j = 0; j <= n; j++) dp[0][j] = j;
    for (let i = 1; i <= m; i++) {
        for (let j = 1; j <= n; j++) {
            if (word1[i - 1] === word2[j - 1]) dp[i][j] = dp[i - 1][j - 1];
            else dp[i][j] = 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
        }
    }
    return dp[m][n];
}`,
      java: `class Solution {
    public int minDistance(String word1, String word2) {
        int m = word1.length(), n = word2.length();
        int[][] dp = new int[m + 1][n + 1];
        for (int i = 0; i <= m; i++) dp[i][0] = i;
        for (int j = 0; j <= n; j++) dp[0][j] = j;
        for (int i = 1; i <= m; i++) {
            for (int j = 1; j <= n; j++) {
                if (word1.charAt(i - 1) == word2.charAt(j - 1)) dp[i][j] = dp[i - 1][j - 1];
                else dp[i][j] = 1 + Math.min(dp[i - 1][j - 1], Math.min(dp[i - 1][j], dp[i][j - 1]));
            }
        }
        return dp[m][n];
    }
}`,
      cpp: `class Solution {
public:
    int minDistance(string word1, string word2) {
        int m = word1.size(), n = word2.size();
        vector<vector<int>> dp(m + 1, vector<int>(n + 1, 0));
        for (int i = 0; i <= m; i++) dp[i][0] = i;
        for (int j = 0; j <= n; j++) dp[0][j] = j;
        for (int i = 1; i <= m; i++) {
            for (int j = 1; j <= n; j++) {
                if (word1[i - 1] == word2[j - 1]) dp[i][j] = dp[i - 1][j - 1];
                else dp[i][j] = 1 + min({dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]});
            }
        }
        return dp[m][n];
    }
};`,
    },
    hints: ['If characters match, cost is `dp[i-1][j-1]`. Otherwise, `1 + min(insert, delete, replace)`.'],
    editorial: `Levenshtein edit distance table in O(M * N) time and space.`,
    expectedTimeComplexity: 'O(M * N)',
    expectedSpaceComplexity: 'O(M * N)',
  },
  {
    problemNumber: 88,
    title: 'Decode Ways',
    slug: 'decode-ways',
    description: `A message containing letters from A-Z can be encoded into numbers using: 'A' -> "1", 'B' -> "2", ..., 'Z' -> "26".

Given a string \`s\` containing only digits, return *the **number** of ways to **decode** it*.`,
    difficulty: 'Medium',
    pattern: '1d-dp',
    topicTags: ['String', 'Dynamic Programming'],
    companyTags: ['Meta', 'Amazon', 'Google'],
    inputFormat: 's = "12"',
    outputFormat: '2',
    constraints: `• 1 <= s.length <= 100`,
    examples: [
      { input: 's = "12"', output: '2', explanation: '"AB" (1 2) or "L" (12).' },
      { input: 's = "226"', output: '3', explanation: '"BZ" (2 26), "VF" (22 6), or "BBF" (2 2 6).' },
    ],
    testCases: [
      { input: '"12"', expectedOutput: '2', isHidden: false },
      { input: '"226"', expectedOutput: '3', isHidden: false },
      { input: '"06"', expectedOutput: '0', isHidden: true },
    ],
    starterCode: {
      python: `class Solution:
    def numDecodings(self, s: str) -> int: pass`,
      javascript: `function numDecodings(s) {}`,
      java: `class Solution { public int numDecodings(String s) { return 0; } }`,
      cpp: `class Solution { public: int numDecodings(string s) { return 0; } };`,
    },
    solutionCode: {
      python: `class Solution:
    def numDecodings(self, s: str) -> int:
        if not s or s[0] == '0': return 0
        dp = [0] * (len(s) + 1)
        dp[0] = 1
        dp[1] = 1
        for i in range(2, len(s) + 1):
            if s[i - 1] != '0': dp[i] += dp[i - 1]
            two_digit = int(s[i - 2 : i])
            if 10 <= two_digit <= 26: dp[i] += dp[i - 2]
        return dp[len(s)]`,
      javascript: `function numDecodings(s) {
    if (!s || s[0] === '0') return 0;
    const dp = new Array(s.length + 1).fill(0);
    dp[0] = 1; dp[1] = 1;
    for (let i = 2; i <= s.length; i++) {
        if (s[i - 1] !== '0') dp[i] += dp[i - 1];
        const two = parseInt(s.substring(i - 2, i));
        if (two >= 10 && two <= 26) dp[i] += dp[i - 2];
    }
    return dp[s.length];
}`,
      java: `class Solution {
    public int numDecodings(String s) {
        if (s == null || s.length() == 0 || s.charAt(0) == '0') return 0;
        int[] dp = new int[s.length() + 1];
        dp[0] = 1; dp[1] = 1;
        for (int i = 2; i <= s.length(); i++) {
            if (s.charAt(i - 1) != '0') dp[i] += dp[i - 1];
            int two = Integer.parseInt(s.substring(i - 2, i));
            if (two >= 10 && two <= 26) dp[i] += dp[i - 2];
        }
        return dp[s.length()];
    }
}`,
      cpp: `class Solution {
public:
    int numDecodings(string s) {
        if (s.empty() || s[0] == '0') return 0;
        vector<int> dp(s.size() + 1, 0);
        dp[0] = 1; dp[1] = 1;
        for (int i = 2; i <= s.size(); i++) {
            if (s[i - 1] != '0') dp[i] += dp[i - 1];
            int two = stoi(s.substr(i - 2, 2));
            if (two >= 10 && two <= 26) dp[i] += dp[i - 2];
        }
        return dp[s.size()];
    }
};`,
    },
    hints: ['Check single digit (1-9) and two-digit combinations (10-26).'],
    editorial: `1D DP similar to climbing stairs with validity constraints on single and double digits. Time: O(N), Space: O(1).`,
    expectedTimeComplexity: 'O(N)',
    expectedSpaceComplexity: 'O(1)',
  },
  {
    problemNumber: 89,
    title: 'Maximum Product Subarray',
    slug: 'maximum-product-subarray',
    description: `Given an integer array \`nums\`, find a subarray that has the largest product, and return *the product*.`,
    difficulty: 'Medium',
    pattern: 'dynamic-programming',
    topicTags: ['Array', 'Dynamic Programming'],
    companyTags: ['Amazon', 'Microsoft', 'Google'],
    inputFormat: 'nums = [2,3,-2,4]',
    outputFormat: '6',
    constraints: `• 1 <= nums.length <= 2 * 10^4`,
    examples: [
      { input: 'nums = [2,3,-2,4]', output: '6', explanation: '[2,3] has the largest product 6.' },
      { input: 'nums = [-2,0,-1]', output: '0', explanation: 'Result cannot be 2, because [-2,-1] is not contiguous.' },
    ],
    testCases: [
      { input: '[2,3,-2,4]', expectedOutput: '6', isHidden: false },
      { input: '[-2,0,-1]', expectedOutput: '0', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def maxProduct(self, nums: list[int]) -> int: pass`,
      javascript: `function maxProduct(nums) {}`,
      java: `class Solution { public int maxProduct(int[] nums) { return 0; } }`,
      cpp: `class Solution { public: int maxProduct(vector<int>& nums) { return 0; } };`,
    },
    solutionCode: {
      python: `class Solution:
    def maxProduct(self, nums: list[int]) -> int:
        res = max(nums)
        cur_min, cur_max = 1, 1
        for n in nums:
            if n == 0:
                cur_min, cur_max = 1, 1
                continue
            temp = cur_max * n
            cur_max = max(n * cur_max, n * cur_min, n)
            cur_min = min(temp, n * cur_min, n)
            res = max(res, cur_max)
        return res`,
      javascript: `function maxProduct(nums) {
    let res = Math.max(...nums);
    let curMin = 1, curMax = 1;
    for (const n of nums) {
        if (n === 0) { curMin = 1; curMax = 1; continue; }
        const temp = curMax * n;
        curMax = Math.max(n * curMax, n * curMin, n);
        curMin = Math.min(temp, n * curMin, n);
        res = Math.max(res, curMax);
    }
    return res;
}`,
      java: `class Solution {
    public int maxProduct(int[] nums) {
        int res = nums[0], curMin = 1, curMax = 1;
        for (int n : nums) {
            if (n == 0) { curMin = 1; curMax = 1; res = Math.max(res, 0); continue; }
            int temp = curMax * n;
            curMax = Math.max(n, Math.max(curMax * n, curMin * n));
            curMin = Math.min(n, Math.min(temp, curMin * n));
            res = Math.max(res, curMax);
        }
        return res;
    }
}`,
      cpp: `class Solution {
public:
    int maxProduct(vector<int>& nums) {
        int res = nums[0], curMin = 1, curMax = 1;
        for (int n : nums) {
            if (n == 0) { curMin = 1; curMax = 1; res = max(res, 0); continue; }
            int temp = curMax * n;
            curMax = max({n, curMax * n, curMin * n});
            curMin = min({n, temp, curMin * n});
            res = max(res, curMax);
        }
        return res;
    }
};`,
    },
    hints: ['Track both `curMax` and `curMin` because multiplying by a negative number can turn the minimum into the maximum!'],
    editorial: `Simultaneously track current minimum and maximum products since signs flip on negative numbers. Time: O(N), Space: O(1).`,
    expectedTimeComplexity: 'O(N)',
    expectedSpaceComplexity: 'O(1)',
  },
  {
    problemNumber: 90,
    title: 'Partition Equal Subset Sum',
    slug: 'partition-equal-subset-sum',
    description: `Given an integer array \`nums\`, return \`true\` *if you can partition the array into two subsets such that the sum of the elements in both subsets is equal or* \`false\` *otherwise*.`,
    difficulty: 'Medium',
    pattern: 'dynamic-programming',
    topicTags: ['Array', 'Dynamic Programming'],
    companyTags: ['Amazon', 'Google', 'Meta'],
    inputFormat: 'nums = [1,5,11,5]',
    outputFormat: 'true',
    constraints: `• 1 <= nums.length <= 200`,
    examples: [
      { input: 'nums = [1,5,11,5]', output: 'true', explanation: '[1, 5, 5] and [11].' },
      { input: 'nums = [1,2,3,5]', output: 'false', explanation: 'Cannot be partitioned.' },
    ],
    testCases: [
      { input: '[1,5,11,5]', expectedOutput: 'true', isHidden: false },
      { input: '[1,2,3,5]', expectedOutput: 'false', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def canPartition(self, nums: list[int]) -> bool: pass`,
      javascript: `function canPartition(nums) {}`,
      java: `class Solution { public boolean canPartition(int[] nums) { return false; } }`,
      cpp: `class Solution { public: bool canPartition(vector<int>& nums) { return false; } };`,
    },
    solutionCode: {
      python: `class Solution:
    def canPartition(self, nums: list[int]) -> bool:
        if sum(nums) % 2 != 0: return False
        target = sum(nums) // 2
        dp = {0}
        for n in nums:
            next_dp = set(dp)
            for t in dp:
                if t + n == target: return True
                next_dp.add(t + n)
            dp = next_dp
        return target in dp`,
      javascript: `function canPartition(nums) {
    const sum = nums.reduce((a, b) => a + b, 0);
    if (sum % 2 !== 0) return false;
    const target = sum / 2;
    let dp = new Set([0]);
    for (const n of nums) {
        const nextDp = new Set(dp);
        for (const t of dp) {
            if (t + n === target) return true;
            nextDp.add(t + n);
        }
        dp = nextDp;
    }
    return dp.has(target);
}`,
      java: `class Solution {
    public boolean canPartition(int[] nums) {
        int sum = 0;
        for (int n : nums) sum += n;
        if (sum % 2 != 0) return false;
        int target = sum / 2;
        boolean[] dp = new boolean[target + 1];
        dp[0] = true;
        for (int n : nums) {
            for (int i = target; i >= n; i--) {
                dp[i] = dp[i] || dp[i - n];
            }
        }
        return dp[target];
    }
}`,
      cpp: `class Solution {
public:
    bool canPartition(vector<int>& nums) {
        int sum = 0;
        for (int n : nums) sum += n;
        if (sum % 2 != 0) return false;
        int target = sum / 2;
        vector<bool> dp(target + 1, false);
        dp[0] = true;
        for (int n : nums) {
            for (int i = target; i >= n; i--) {
                dp[i] = dp[i] || dp[i - n];
            }
        }
        return dp[target];
    }
};`,
    },
    hints: ['Reduces to 0/1 Knapsack where target weight is `sum(nums) / 2`.'],
    editorial: `Subset sum DP checking if a subset of elements equals sum/2 in O(N * Target) time and O(Target) space.`,
    expectedTimeComplexity: 'O(N * Target)',
    expectedSpaceComplexity: 'O(Target)',
  },

  // 91-96: Graphs & Graph Traversal
  {
    problemNumber: 91,
    title: 'Number of Islands',
    slug: 'number-of-islands',
    description: `Given an \`m x n\` 2D binary grid \`grid\` which represents a map of \`'1'\`s (land) and \`'0'\`s (water), return *the number of islands*.

An **island** is surrounded by water and is formed by connecting adjacent lands horizontally or vertically.`,
    difficulty: 'Medium',
    pattern: 'graphs',
    topicTags: ['Array', 'Depth-First Search', 'Breadth-First Search', 'Union Find', 'Matrix'],
    companyTags: ['Amazon', 'Google', 'Meta', 'Microsoft', 'Bloomberg', 'Adobe', 'Flipkart', 'Zoho'],
    inputFormat: 'grid = [["1","1","1","1","0"],["1","1","0","1","0"],["1","1","0","0","0"],["0","0","0","0","0"]]',
    outputFormat: '1',
    constraints: `• m == grid.length, n == grid[i].length`,
    examples: [
      { input: 'grid with 1 connected land mass', output: '1', explanation: 'All 1s connect.' },
    ],
    testCases: [
      { input: '[["1","1","1","1","0"],["1","1","0","1","0"],["1","1","0","0","0"],["0","0","0","0","0"]]', expectedOutput: '1', isHidden: false },
      { input: '[["1","1","0","0","0"],["1","1","0","0","0"],["0","0","1","0","0"],["0","0","0","1","1"]]', expectedOutput: '3', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def numIslands(self, grid: list[list[str]]) -> int: pass`,
      javascript: `function numIslands(grid) {}`,
      java: `class Solution { public int numIslands(char[][] grid) { return 0; } }`,
      cpp: `class Solution { public: int numIslands(vector<vector<char>>& grid) { return 0; } };`,
    },
    solutionCode: {
      python: `class Solution:
    def numIslands(self, grid: list[list[str]]) -> int:
        if not grid: return 0
        ROWS, COLS = len(grid), len(grid[0])
        islands = 0
        def dfs(r, c):
            if r < 0 or c < 0 or r >= ROWS or c >= COLS or grid[r][c] != '1':
                return
            grid[r][c] = '0'
            dfs(r + 1, c); dfs(r - 1, c); dfs(r, c + 1); dfs(r, c - 1)
        for r in range(ROWS):
            for c in range(COLS):
                if grid[r][c] == '1':
                    islands += 1
                    dfs(r, c)
        return islands`,
      javascript: `function numIslands(grid) {
    let islands = 0;
    const R = grid.length, C = grid[0].length;
    function dfs(r, c) {
        if (r < 0 || c < 0 || r >= R || c >= C || grid[r][c] !== '1') return;
        grid[r][c] = '0';
        dfs(r+1, c); dfs(r-1, c); dfs(r, c+1); dfs(r, c-1);
    }
    for (let r = 0; r < R; r++) {
        for (let c = 0; c < C; c++) {
            if (grid[r][c] === '1') {
                islands++;
                dfs(r, c);
            }
        }
    }
    return islands;
}`,
      java: `class Solution {
    public int numIslands(char[][] grid) {
        int count = 0;
        for (int r = 0; r < grid.length; r++) {
            for (int c = 0; c < grid[0].length; c++) {
                if (grid[r][c] == '1') {
                    count++;
                    dfs(r, c, grid);
                }
            }
        }
        return count;
    }
    private void dfs(int r, int c, char[][] g) {
        if (r < 0 || c < 0 || r >= g.length || c >= g[0].length || g[r][c] != '1') return;
        g[r][c] = '0';
        dfs(r+1, c, g); dfs(r-1, c, g); dfs(r, c+1, g); dfs(r, c-1, g);
    }
}`,
      cpp: `class Solution {
public:
    int numIslands(vector<vector<char>>& grid) {
        int count = 0;
        for (int r = 0; r < grid.size(); r++) {
            for (int c = 0; c < grid[0].size(); c++) {
                if (grid[r][c] == '1') {
                    count++;
                    dfs(r, c, grid);
                }
            }
        }
        return count;
    }
    void dfs(int r, int c, vector<vector<char>>& g) {
        if (r < 0 || c < 0 || r >= g.size() || c >= g[0].size() || g[r][c] != '1') return;
        g[r][c] = '0';
        dfs(r+1, c, g); dfs(r-1, c, g); dfs(r, c+1, g); dfs(r, c-1, g);
    }
};`,
    },
    hints: ['Run DFS or BFS flood fill upon encountering land and sink it to 0.'],
    editorial: `Connected components via DFS flood fill in O(M * N) time.`,
    expectedTimeComplexity: 'O(M * N)',
    expectedSpaceComplexity: 'O(M * N)',
  },
  {
    problemNumber: 92,
    title: 'Clone Graph',
    slug: 'clone-graph',
    description: `Given a reference of a node in a **connected** undirected graph.

Return a **deep copy** (clone) of the graph.`,
    difficulty: 'Medium',
    pattern: 'graphs',
    topicTags: ['Hash Table', 'Depth-First Search', 'Breadth-First Search', 'Graph'],
    companyTags: ['Meta', 'Amazon', 'Google'],
    inputFormat: 'adjList = [[2,4],[1,3],[2,4],[1,3]]',
    outputFormat: 'Deep copy of node 1',
    constraints: `• The number of nodes is in range [0, 100].`,
    examples: [
      { input: '4 nodes connected in square', output: 'Identical deep clone', explanation: 'Deep cloned graph.' },
    ],
    testCases: [
      { input: '[[2,4],[1,3],[2,4],[1,3]]', expectedOutput: '[[2,4],[1,3],[2,4],[1,3]]', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def cloneGraph(self, node: Optional['Node']) -> Optional['Node']: pass`,
      javascript: `function cloneGraph(node) {}`,
      java: `class Solution { public Node cloneGraph(Node node) { return null; } }`,
      cpp: `class Solution { public: Node* cloneGraph(Node* node) { return nullptr; } };`,
    },
    solutionCode: {
      python: `class Solution:
    def cloneGraph(self, node: Optional['Node']) -> Optional['Node']:
        old_to_new = {}
        def dfs(n):
            if not n: return None
            if n in old_to_new: return old_to_new[n]
            copy = Node(n.val)
            old_to_new[n] = copy
            for nei in n.neighbors: copy.neighbors.append(dfs(nei))
            return copy
        return dfs(node)`,
      javascript: `function cloneGraph(node) {
    if (!node) return null;
    const map = new Map();
    function dfs(n) {
        if (map.has(n)) return map.get(n);
        const copy = new Node(n.val);
        map.set(n, copy);
        for (const nei of n.neighbors) copy.neighbors.push(dfs(nei));
        return copy;
    }
    return dfs(node);
}`,
      java: `import java.util.*;
class Solution {
    Map<Node, Node> map = new HashMap<>();
    public Node cloneGraph(Node node) {
        if (node == null) return null;
        if (map.containsKey(node)) return map.get(node);
        Node copy = new Node(node.val);
        map.put(node, copy);
        for (Node nei : node.neighbors) copy.neighbors.add(cloneGraph(nei));
        return copy;
    }
}`,
      cpp: `class Solution {
    unordered_map<Node*, Node*> map;
public:
    Node* cloneGraph(Node* node) {
        if (!node) return nullptr;
        if (map.count(node)) return map[node];
        Node* copy = new Node(node->val);
        map[node] = copy;
        for (auto nei : node->neighbors) copy->neighbors.push_back(cloneGraph(nei));
        return copy;
    }
};`,
    },
    hints: ['Map original nodes to cloned nodes using a Hash Map to avoid duplicate clones.'],
    editorial: `DFS graph cloning with a Hash Map mapping old nodes to new nodes in O(V + E) time.`,
    expectedTimeComplexity: 'O(V + E)',
    expectedSpaceComplexity: 'O(V)',
  },
  {
    problemNumber: 93,
    title: 'Course Schedule',
    slug: 'course-schedule',
    description: `There are a total of \`numCourses\` courses you have to take, labeled from \`0\` to \`numCourses - 1\`. You are given an array \`prerequisites\` where \`prerequisites[i] = [ai, bi]\` indicates that you **must** take course \`bi\` first if you want to take course \`ai\`.

Return \`true\` if you can finish all courses. Otherwise, return \`false\`.`,
    difficulty: 'Medium',
    pattern: 'topological-sorting',
    topicTags: ['Depth-First Search', 'Breadth-First Search', 'Graph', 'Topological Sort'],
    companyTags: ['Amazon', 'Google', 'Microsoft', 'Meta', 'Flipkart'],
    inputFormat: 'numCourses = 2, prerequisites = [[1,0]]',
    outputFormat: 'true',
    constraints: `• 1 <= numCourses <= 2000`,
    examples: [
      { input: 'numCourses = 2, prerequisites = [[1,0]]', output: 'true', explanation: 'Take 0 then 1.' },
      { input: 'numCourses = 2, prerequisites = [[1,0],[0,1]]', output: 'false', explanation: 'Cycle exists.' },
    ],
    testCases: [
      { input: '2\n[[1,0]]', expectedOutput: 'true', isHidden: false },
      { input: '2\n[[1,0],[0,1]]', expectedOutput: 'false', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def canFinish(self, numCourses: int, prerequisites: list[list[int]]) -> bool: pass`,
      javascript: `function canFinish(numCourses, prerequisites) {}`,
      java: `class Solution { public boolean canFinish(int numCourses, int[][] prerequisites) { return false; } }`,
      cpp: `class Solution { public: bool canFinish(int numCourses, vector<vector<int>>& prerequisites) { return false; } };`,
    },
    solutionCode: {
      python: `class Solution:
    def canFinish(self, numCourses: int, prerequisites: list[list[int]]) -> bool:
        pre_map = {i: [] for i in range(numCourses)}
        for crs, pre in prerequisites: pre_map[crs].append(pre)
        visited = set()
        def dfs(crs):
            if crs in visited: return False
            if pre_map[crs] == []: return True
            visited.add(crs)
            for pre in pre_map[crs]:
                if not dfs(pre): return False
            visited.remove(crs)
            pre_map[crs] = []
            return True
        for crs in range(numCourses):
            if not dfs(crs): return False
        return True`,
      javascript: `function canFinish(numCourses, prerequisites) {
    const adj = Array.from({ length: numCourses }, () => []);
    const inDegree = new Array(numCourses).fill(0);
    for (const [crs, pre] of prerequisites) {
        adj[pre].push(crs);
        inDegree[crs]++;
    }
    const q = [];
    for (let i = 0; i < numCourses; i++) if (inDegree[i] === 0) q.push(i);
    let count = 0;
    while (q.length) {
        const u = q.shift();
        count++;
        for (const v of adj[u]) {
            if (--inDegree[v] === 0) q.push(v);
        }
    }
    return count === numCourses;
}`,
      java: `import java.util.*;
class Solution {
    public boolean canFinish(int numCourses, int[][] prerequisites) {
        List<List<Integer>> adj = new ArrayList<>();
        int[] inDegree = new int[numCourses];
        for (int i = 0; i < numCourses; i++) adj.add(new ArrayList<>());
        for (int[] p : prerequisites) {
            adj.get(p[1]).add(p[0]);
            inDegree[p[0]]++;
        }
        Queue<Integer> q = new LinkedList<>();
        for (int i = 0; i < numCourses; i++) if (inDegree[i] == 0) q.offer(i);
        int count = 0;
        while (!q.isEmpty()) {
            int u = q.poll();
            count++;
            for (int v : adj.get(u)) {
                if (--inDegree[v] == 0) q.offer(v);
            }
        }
        return count == numCourses;
    }
}`,
      cpp: `class Solution {
public:
    bool canFinish(int numCourses, vector<vector<int>>& prerequisites) {
        vector<vector<int>> adj(numCourses);
        vector<int> inDegree(numCourses, 0);
        for (auto& p : prerequisites) {
            adj[p[1]].push_back(p[0]);
            inDegree[p[0]]++;
        }
        queue<int> q;
        for (int i = 0; i < numCourses; i++) if (inDegree[i] == 0) q.push(i);
        int count = 0;
        while (!q.empty()) {
            int u = q.front(); q.pop();
            count++;
            for (int v : adj[u]) {
                if (--inDegree[v] == 0) q.push(v);
            }
        }
        return count == numCourses;
    }
};`,
    },
    hints: ['Detect whether the directed dependency graph contains a cycle using Kahns algorithm or DFS coloring.'],
    editorial: `Kahns BFS topological sort. If processed course count equals numCourses, no cycle exists. Time: O(V + E).`,
    expectedTimeComplexity: 'O(V + E)',
    expectedSpaceComplexity: 'O(V + E)',
  },
  {
    problemNumber: 94,
    title: 'Pacific Atlantic Water Flow',
    slug: 'pacific-atlantic-water-flow',
    description: `There is an \`m x n\` rectangular island that borders both the **Pacific Ocean** and **Atlantic Ocean**. Water can flow to neighboring cells directly north, south, east, and west if the neighboring cell's height is **less than or equal to** the current cell's height.

Return *a 2D list of grid coordinates where water can flow to both oceans*.`,
    difficulty: 'Medium',
    pattern: 'graph-traversal',
    topicTags: ['Array', 'Depth-First Search', 'Breadth-First Search', 'Matrix'],
    companyTags: ['Google', 'Amazon'],
    inputFormat: 'heights = [[1,2,2,3,5],[3,2,3,4,4],[2,4,5,3,1],[6,7,1,4,5],[5,1,1,2,4]]',
    outputFormat: '[[0,4],[1,3],[1,4],[2,2],[3,0],[3,1],[4,0]]',
    constraints: `• m, n <= 200`,
    examples: [
      { input: 'island grid', output: 'Coordinates that drain to both oceans', explanation: 'Cells flowing into both oceans.' },
    ],
    testCases: [
      { input: '[[1,2,2,3,5],[3,2,3,4,4],[2,4,5,3,1],[6,7,1,4,5],[5,1,1,2,4]]', expectedOutput: '[[0,4],[1,3],[1,4],[2,2],[3,0],[3,1],[4,0]]', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def pacificAtlantic(self, heights: list[list[int]]) -> list[list[int]]: pass`,
      javascript: `function pacificAtlantic(heights) {}`,
      java: `class Solution { public List<List<Integer>> pacificAtlantic(int[][] heights) { return new ArrayList<>(); } }`,
      cpp: `class Solution { public: vector<vector<int>> pacificAtlantic(vector<vector<int>>& heights) { return {}; } };`,
    },
    solutionCode: {
      python: `class Solution:
    def pacificAtlantic(self, heights: list[list[int]]) -> list[list[int]]:
        ROWS, COLS = len(heights), len(heights[0])
        pac, atl = set(), set()
        def dfs(r, c, visit, prev_h):
            if (r, c) in visit or r < 0 or c < 0 or r >= ROWS or c >= COLS or heights[r][c] < prev_h:
                return
            visit.add((r, c))
            dfs(r + 1, c, visit, heights[r][c])
            dfs(r - 1, c, visit, heights[r][c])
            dfs(r, c + 1, visit, heights[r][c])
            dfs(r, c - 1, visit, heights[r][c])
        for c in range(COLS):
            dfs(0, c, pac, heights[0][c])
            dfs(ROWS - 1, c, atl, heights[ROWS - 1][c])
        for r in range(ROWS):
            dfs(r, 0, pac, heights[r][0])
            dfs(r, COLS - 1, atl, heights[r][COLS - 1])
        return [list(coord) for coord in pac.intersection(atl)]`,
      javascript: `function pacificAtlantic(heights) {
    const R = heights.length, C = heights[0].length;
    const pac = Array.from({ length: R }, () => new Array(C).fill(false));
    const atl = Array.from({ length: R }, () => new Array(C).fill(false));
    function dfs(r, c, visited, prevH) {
        if (r < 0 || c < 0 || r >= R || c >= C || visited[r][c] || heights[r][c] < prevH) return;
        visited[r][c] = true;
        dfs(r+1, c, visited, heights[r][c]); dfs(r-1, c, visited, heights[r][c]);
        dfs(r, c+1, visited, heights[r][c]); dfs(r, c-1, visited, heights[r][c]);
    }
    for (let c = 0; c < C; c++) { dfs(0, c, pac, heights[0][c]); dfs(R - 1, c, atl, heights[R - 1][c]); }
    for (let r = 0; r < R; r++) { dfs(r, 0, pac, heights[r][0]); dfs(r, C - 1, atl, heights[r][C - 1]); }
    const res = [];
    for (let r = 0; r < R; r++) {
        for (let c = 0; c < C; c++) if (pac[r][c] && atl[r][c]) res.push([r, c]);
    }
    return res;
}`,
      java: `import java.util.*;
class Solution {
    public List<List<Integer>> pacificAtlantic(int[][] heights) {
        int r = heights.length, c = heights[0].length;
        boolean[][] pac = new boolean[r][c], atl = new boolean[r][c];
        for (int i = 0; i < c; i++) { dfs(0, i, pac, heights[0][i], heights); dfs(r - 1, i, atl, heights[r - 1][i], heights); }
        for (int i = 0; i < r; i++) { dfs(i, 0, pac, heights[i][0], heights); dfs(i, c - 1, atl, heights[i][c - 1], heights); }
        List<List<Integer>> res = new ArrayList<>();
        for (int i = 0; i < r; i++) {
            for (int j = 0; j < c; j++) if (pac[i][j] && atl[i][j]) res.add(Arrays.asList(i, j));
        }
        return res;
    }
    private void dfs(int r, int c, boolean[][] vis, int prevH, int[][] h) {
        if (r < 0 || c < 0 || r >= h.length || c >= h[0].length || vis[r][c] || h[r][c] < prevH) return;
        vis[r][c] = true;
        dfs(r+1, c, vis, h[r][c], h); dfs(r-1, c, vis, h[r][c], h);
        dfs(r, c+1, vis, h[r][c], h); dfs(r, c-1, vis, h[r][c], h);
    }
}`,
      cpp: `class Solution {
public:
    vector<vector<int>> pacificAtlantic(vector<vector<int>>& heights) {
        int r = heights.size(), c = heights[0].size();
        vector<vector<bool>> pac(r, vector<bool>(c, false)), atl(r, vector<bool>(c, false));
        for (int i = 0; i < c; i++) { dfs(0, i, pac, heights[0][i], heights); dfs(r - 1, i, atl, heights[r - 1][i], heights); }
        for (int i = 0; i < r; i++) { dfs(i, 0, pac, heights[i][0], heights); dfs(i, c - 1, atl, heights[i][c - 1], heights); }
        vector<vector<int>> res;
        for (int i = 0; i < r; i++) {
            for (int j = 0; j < c; j++) if (pac[i][j] && atl[i][j]) res.push_back({i, j});
        }
        return res;
    }
    void dfs(int r, int c, vector<vector<bool>>& vis, int prevH, vector<vector<int>>& h) {
        if (r < 0 || c < 0 || r >= h.size() || c >= h[0].size() || vis[r][c] || h[r][c] < prevH) return;
        vis[r][c] = true;
        dfs(r+1, c, vis, h[r][c], h); dfs(r-1, c, vis, h[r][c], h);
        dfs(r, c+1, vis, h[r][c], h); dfs(r, c-1, vis, h[r][c], h);
    }
};`,
    },
    hints: ['Reverse flow: start from ocean borders and flow uphill to higher adjacent cells.'],
    editorial: `Reverse water flow starting from ocean boundaries upwards into land. Intersection of both sets yields reachable cells in O(M * N) time.`,
    expectedTimeComplexity: 'O(M * N)',
    expectedSpaceComplexity: 'O(M * N)',
  },
  {
    problemNumber: 95,
    title: 'Word Ladder',
    slug: 'word-ladder',
    description: `A **transformation sequence** from word \`beginWord\` to word \`endWord\` using a dictionary \`wordList\` is a sequence of words \`beginWord -> s1 -> s2 -> ... -> sk\` such that every adjacent pair differs by exactly one letter and every word is in \`wordList\`.

Return *the **number of words** in the **shortest transformation sequence***, or \`0\` if no such sequence exists.`,
    difficulty: 'Hard',
    pattern: 'graph-traversal',
    topicTags: ['Hash Table', 'String', 'Breadth-First Search'],
    companyTags: ['Amazon', 'Google', 'Meta'],
    inputFormat: 'beginWord = "hit", endWord = "cog", wordList = ["hot","dot","dog","lot","log","cog"]',
    outputFormat: '5',
    constraints: `• 1 <= beginWord.length <= 10`,
    examples: [
      { input: 'hit -> hot -> dot -> dog -> cog', output: '5', explanation: '5 words in shortest transformation sequence.' },
    ],
    testCases: [
      { input: '"hit"\n"cog"\n["hot","dot","dog","lot","log","cog"]', expectedOutput: '5', isHidden: false },
      { input: '"hit"\n"cog"\n["hot","dot","dog","lot","log"]', expectedOutput: '0', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def ladderLength(self, beginWord: str, endWord: str, wordList: list[str]) -> int: pass`,
      javascript: `function ladderLength(beginWord, endWord, wordList) {}`,
      java: `class Solution { public int ladderLength(String beginWord, String endWord, List<String> wordList) { return 0; } }`,
      cpp: `class Solution { public: int ladderLength(string beginWord, string endWord, vector<string>& wordList) { return 0; } };`,
    },
    solutionCode: {
      python: `from collections import deque
class Solution:
    def ladderLength(self, beginWord: str, endWord: str, wordList: list[str]) -> int:
        words = set(wordList)
        if endWord not in words: return 0
        q = deque([(beginWord, 1)])
        visited = {beginWord}
        while q:
            word, length = q.popleft()
            if word == endWord: return length
            for i in range(len(word)):
                for c in 'abcdefghijklmnopqrstuvwxyz':
                    next_word = word[:i] + c + word[i+1:]
                    if next_word in words and next_word not in visited:
                        visited.add(next_word)
                        q.append((next_word, length + 1))
        return 0`,
      javascript: `function ladderLength(beginWord, endWord, wordList) {
    const words = new Set(wordList);
    if (!words.has(endWord)) return 0;
    const q = [[beginWord, 1]];
    const visited = new Set([beginWord]);
    while (q.length) {
        const [word, len] = q.shift();
        if (word === endWord) return len;
        for (let i = 0; i < word.length; i++) {
            for (let c = 97; c <= 122; c++) {
                const nw = word.substring(0, i) + String.fromCharCode(c) + word.substring(i + 1);
                if (words.has(nw) && !visited.has(nw)) {
                    visited.add(nw);
                    q.push([nw, len + 1]);
                }
            }
        }
    }
    return 0;
}`,
      java: `import java.util.*;
class Solution {
    public int ladderLength(String beginWord, String endWord, List<String> wordList) {
        Set<String> words = new HashSet<>(wordList);
        if (!words.contains(endWord)) return 0;
        Queue<String> q = new LinkedList<>();
        q.offer(beginWord);
        int level = 1;
        while (!q.isEmpty()) {
            int size = q.size();
            for (int k = 0; k < size; k++) {
                String word = q.poll();
                if (word.equals(endWord)) return level;
                char[] chars = word.toCharArray();
                for (int i = 0; i < chars.length; i++) {
                    char orig = chars[i];
                    for (char c = 'a'; c <= 'z'; c++) {
                        chars[i] = c;
                        String next = new String(chars);
                        if (words.contains(next)) {
                            q.offer(next);
                            words.remove(next);
                        }
                    }
                    chars[i] = orig;
                }
            }
            level++;
        }
        return 0;
    }
}`,
      cpp: `class Solution {
public:
    int ladderLength(string beginWord, string endWord, vector<string>& wordList) {
        unordered_set<string> words(wordList.begin(), wordList.end());
        if (!words.count(endWord)) return 0;
        queue<pair<string, int>> q;
        q.push({beginWord, 1});
        unordered_set<string> visited = {beginWord};
        while (!q.empty()) {
            auto [word, len] = q.front(); q.pop();
            if (word == endWord) return len;
            for (int i = 0; i < word.size(); i++) {
                char orig = word[i];
                for (char c = 'a'; c <= 'z'; c++) {
                    word[i] = c;
                    if (words.count(word) && !visited.count(word)) {
                        visited.insert(word);
                        q.push({word, len + 1});
                    }
                }
                word[i] = orig;
            }
        }
        return 0;
    }
};`,
    },
    hints: ['BFS guaranteed shortest path in an unweighted graph where edges exist between words differing by 1 character.'],
    editorial: `Breadth-First Search over character permutations. Since each edge represents 1 letter change, BFS finds shortest transformation sequence in O(M^2 * N).`,
    expectedTimeComplexity: 'O(M^2 * N)',
    expectedSpaceComplexity: 'O(M * N)',
  },
  {
    problemNumber: 96,
    title: 'Network Delay Time',
    slug: 'network-delay-time',
    description: `You are given a network of \`n\` nodes, labeled from \`1\` to \`n\`. You are also given \`times\`, a list of travel times as directed edges \`times[i] = (ui, vi, wi)\`.

We will send a signal from a given node \`k\`. Return *the **minimum time** it takes for all the* \`n\` *nodes to receive the signal*. If it is impossible, return \`-1\`.`,
    difficulty: 'Medium',
    pattern: 'advanced-graphs',
    topicTags: ['Depth-First Search', 'Breadth-First Search', 'Graph', 'Heap', 'Shortest Path'],
    companyTags: ['Google', 'Amazon'],
    inputFormat: 'times = [[2,1,1],[2,3,1],[3,4,1]], n = 4, k = 2',
    outputFormat: '2',
    constraints: `• 1 <= k <= n <= 100`,
    examples: [
      { input: 'times = [[2,1,1],[2,3,1],[3,4,1]], n = 4, k = 2', output: '2', explanation: '2 units of time to reach node 4.' },
    ],
    testCases: [
      { input: '[[2,1,1],[2,3,1],[3,4,1]]\n4\n2', expectedOutput: '2', isHidden: false },
      { input: '[[1,2,1]]\n2\n2', expectedOutput: '-1', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def networkDelayTime(self, times: list[list[int]], n: int, k: int) -> int: pass`,
      javascript: `function networkDelayTime(times, n, k) {}`,
      java: `class Solution { public int networkDelayTime(int[][] times, int n, int k) { return -1; } }`,
      cpp: `class Solution { public: int networkDelayTime(vector<vector<int>>& times, int n, int k) { return -1; } };`,
    },
    solutionCode: {
      python: `import heapq
class Solution:
    def networkDelayTime(self, times: list[list[int]], n: int, k: int) -> int:
        adj = {i: [] for i in range(1, n + 1)}
        for u, v, w in times: adj[u].append((v, w))
        pq = [(0, k)]
        dist = {}
        while pq:
            d, u = heapq.heappop(pq)
            if u in dist: continue
            dist[u] = d
            for v, w in adj[u]:
                if v not in dist: heapq.heappush(pq, (d + w, v))
        return max(dist.values()) if len(dist) == n else -1`,
      javascript: `function networkDelayTime(times, n, k) {
        const dist = new Array(n + 1).fill(Infinity);
        dist[k] = 0;
        for (let i = 1; i <= n; i++) {
            for (const [u, v, w] of times) {
                if (dist[u] + w < dist[v]) dist[v] = dist[u] + w;
            }
        }
        let max = 0;
        for (let i = 1; i <= n; i++) max = Math.max(max, dist[i]);
        return max === Infinity ? -1 : max;
}`,
      java: `import java.util.*;
class Solution {
    public int networkDelayTime(int[][] times, int n, int k) {
        int[] dist = new int[n + 1];
        Arrays.fill(dist, Integer.MAX_VALUE);
        dist[k] = 0;
        for (int i = 1; i <= n; i++) {
            for (int[] t : times) {
                int u = t[0], v = t[1], w = t[2];
                if (dist[u] != Integer.MAX_VALUE && dist[u] + w < dist[v]) {
                    dist[v] = dist[u] + w;
                }
            }
        }
        int max = 0;
        for (int i = 1; i <= n; i++) max = Math.max(max, dist[i]);
        return max == Integer.MAX_VALUE ? -1 : max;
    }
}`,
      cpp: `class Solution {
public:
    int networkDelayTime(vector<vector<int>>& times, int n, int k) {
        vector<int> dist(n + 1, 1e9);
        dist[k] = 0;
        for (int i = 1; i <= n; i++) {
            for (auto& t : times) {
                int u = t[0], v = t[1], w = t[2];
                if (dist[u] != 1e9 && dist[u] + w < dist[v]) {
                    dist[v] = dist[u] + w;
                }
            }
        }
        int maxD = 0;
        for (int i = 1; i <= n; i++) maxD = max(maxD, dist[i]);
        return maxD == 1e9 ? -1 : maxD;
    }
};`,
    },
    hints: ['Dijkstras Shortest Path algorithm with priority queue or Bellman-Ford algorithm.'],
    editorial: `Dijkstras algorithm finds shortest path from source k to all other nodes in O(E log V) time.`,
    expectedTimeComplexity: 'O(E log V)',
    expectedSpaceComplexity: 'O(V + E)',
  },

  // 97-100: Bit Manipulation
  {
    problemNumber: 97,
    title: 'Single Number',
    slug: 'single-number',
    description: `Given a **non-empty** array of integers \`nums\`, every element appears *twice* except for one. Find that single one.

You must implement a solution with a linear runtime complexity and use only constant extra space.`,
    difficulty: 'Easy',
    pattern: 'bit-manipulation',
    topicTags: ['Array', 'Bit Manipulation'],
    companyTags: ['Amazon', 'Google', 'Meta', 'TCS', 'Wipro', 'Accenture'],
    inputFormat: 'nums = [2,2,1]',
    outputFormat: '1',
    constraints: `• 1 <= nums.length <= 3 * 10^4
• Each element appears twice except for one which appears once.`,
    examples: [
      { input: 'nums = [2,2,1]', output: '1', explanation: '1 appears once.' },
      { input: 'nums = [4,1,2,1,2]', output: '4', explanation: '4 appears once.' },
    ],
    testCases: [
      { input: '[2,2,1]', expectedOutput: '1', isHidden: false },
      { input: '[4,1,2,1,2]', expectedOutput: '4', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def singleNumber(self, nums: list[int]) -> int: pass`,
      javascript: `function singleNumber(nums) {}`,
      java: `class Solution { public int singleNumber(int[] nums) { return 0; } }`,
      cpp: `class Solution { public: int singleNumber(vector<int>& nums) { return 0; } };`,
    },
    solutionCode: {
      python: `class Solution:
    def singleNumber(self, nums: list[int]) -> int:
        res = 0
        for n in nums: res ^= n
        return res`,
      javascript: `function singleNumber(nums) {
    return nums.reduce((acc, curr) => acc ^ curr, 0);
}`,
      java: `class Solution {
    public int singleNumber(int[] nums) {
        int res = 0;
        for (int n : nums) res ^= n;
        return res;
    }
}`,
      cpp: `class Solution {
public:
    int singleNumber(vector<int>& nums) {
        int res = 0;
        for (int n : nums) res ^= n;
        return res;
    }
};`,
    },
    hints: ['XOR of two identical numbers is 0: `x ^ x = 0`. XOR with 0 is x: `x ^ 0 = x`.'],
    editorial: `XORing all numbers cancels identical pairs, leaving the single unique number in O(N) time and O(1) space.`,
    expectedTimeComplexity: 'O(N)',
    expectedSpaceComplexity: 'O(1)',
  },
  {
    problemNumber: 98,
    title: 'Number of 1 Bits',
    slug: 'number-of-1-bits',
    description: `Write a function that takes the binary representation of a positive integer and returns the number of **set bits** it has (also known as the Hamming weight).`,
    difficulty: 'Easy',
    pattern: 'bit-manipulation',
    topicTags: ['Divide and Conquer', 'Bit Manipulation'],
    companyTags: ['Microsoft', 'Amazon', 'Apple', 'TCS', 'Wipro', 'Accenture'],
    inputFormat: 'n = 11 (binary 1011)',
    outputFormat: '3',
    constraints: `• 1 <= n <= 2^31 - 1`,
    examples: [
      { input: 'n = 11', output: '3', explanation: '11 in binary is 1011, which has 3 set bits.' },
    ],
    testCases: [
      { input: '11', expectedOutput: '3', isHidden: false },
      { input: '128', expectedOutput: '1', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def hammingWeight(self, n: int) -> int: pass`,
      javascript: `function hammingWeight(n) {}`,
      java: `class Solution { public int hammingWeight(int n) { return 0; } }`,
      cpp: `class Solution { public: int hammingWeight(int n) { return 0; } };`,
    },
    solutionCode: {
      python: `class Solution:
    def hammingWeight(self, n: int) -> int:
        count = 0
        while n:
            n &= (n - 1)
            count += 1
        return count`,
      javascript: `function hammingWeight(n) {
    let count = 0;
    while (n !== 0) {
        n &= (n - 1);
        count++;
    }
    return count;
}`,
      java: `class Solution {
    public int hammingWeight(int n) {
        int count = 0;
        while (n != 0) {
            n &= (n - 1);
            count++;
        }
        return count;
    }
}`,
      cpp: `class Solution {
public:
    int hammingWeight(int n) {
        int count = 0;
        while (n) {
            n &= (n - 1);
            count++;
        }
        return count;
    }
};`,
    },
    hints: ['Brian Kernighans algorithm: `n & (n - 1)` drops the lowest set bit.'],
    editorial: `Brian Kernighans bit-clearing loop runs in O(K) where K is number of set bits. Space: O(1).`,
    expectedTimeComplexity: 'O(1)',
    expectedSpaceComplexity: 'O(1)',
  },
  {
    problemNumber: 99,
    title: 'Counting Bits',
    slug: 'counting-bits',
    description: `Given an integer \`n\`, return an array \`ans\` of length \`n + 1\` such that for each \`i\` (\`0 <= i <= n\`), \`ans[i]\` is the **number of** \`1\`**'s** in the binary representation of \`i\`.`,
    difficulty: 'Easy',
    pattern: 'bit-manipulation',
    topicTags: ['Dynamic Programming', 'Bit Manipulation'],
    companyTags: ['Amazon', 'Google', 'Wipro', 'Accenture'],
    inputFormat: 'n = 2',
    outputFormat: '[0,1,1]',
    constraints: `• 0 <= n <= 10^5`,
    examples: [
      { input: 'n = 2', output: '[0,1,1]', explanation: '0 -> 0, 1 -> 1, 2 -> 1' },
    ],
    testCases: [
      { input: '2', expectedOutput: '[0,1,1]', isHidden: false },
      { input: '5', expectedOutput: '[0,1,1,2,1,2]', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def countBits(self, n: int) -> list[int]: pass`,
      javascript: `function countBits(n) {}`,
      java: `class Solution { public int[] countBits(int n) { return new int[]{}; } }`,
      cpp: `class Solution { public: vector<int> countBits(int n) { return {}; } };`,
    },
    solutionCode: {
      python: `class Solution:
    def countBits(self, n: int) -> list[int]:
        dp = [0] * (n + 1)
        for i in range(1, n + 1):
            dp[i] = dp[i >> 1] + (i & 1)
        return dp`,
      javascript: `function countBits(n) {
    const dp = new Array(n + 1).fill(0);
    for (let i = 1; i <= n; i++) dp[i] = dp[i >> 1] + (i & 1);
    return dp;
}`,
      java: `class Solution {
    public int[] countBits(int n) {
        int[] dp = new int[n + 1];
        for (int i = 1; i <= n; i++) dp[i] = dp[i >> 1] + (i & 1);
        return dp;
    }
}`,
      cpp: `class Solution {
public:
    vector<int> countBits(int n) {
        vector<int> dp(n + 1, 0);
        for (int i = 1; i <= n; i++) dp[i] = dp[i >> 1] + (i & 1);
        return dp;
    }
};`,
    },
    hints: ['Bit transition DP: `dp[i] = dp[i >> 1] + (i & 1)`.'],
    editorial: `1D bit DP computes number of 1-bits from previously computed right-shifted integer in O(N) time.`,
    expectedTimeComplexity: 'O(N)',
    expectedSpaceComplexity: 'O(N)',
  },
  {
    problemNumber: 100,
    title: 'Reverse Bits',
    slug: 'reverse-bits',
    description: `Reverse bits of a given 32 bits unsigned integer.`,
    difficulty: 'Easy',
    pattern: 'bit-manipulation',
    topicTags: ['Divide and Conquer', 'Bit Manipulation'],
    companyTags: ['Amazon', 'Apple', 'Google', 'Wipro'],
    inputFormat: 'n = 00000010100101000001111010011100',
    outputFormat: '964176192 (00111001011110000010100101000000)',
    constraints: `• Input must be a binary string of length 32`,
    examples: [
      { input: '43261596 in decimal', output: '964176192 in decimal', explanation: 'All 32 bits reversed.' },
    ],
    testCases: [
      { input: '43261596', expectedOutput: '964176192', isHidden: false },
    ],
    starterCode: {
      python: `class Solution:
    def reverseBits(self, n: int) -> int: pass`,
      javascript: `function reverseBits(n) {}`,
      java: `public class Solution { public int reverseBits(int n) { return 0; } }`,
      cpp: `class Solution { public: uint32_t reverseBits(uint32_t n) { return 0; } };`,
    },
    solutionCode: {
      python: `class Solution:
    def reverseBits(self, n: int) -> int:
        res = 0
        for i in range(32):
            bit = (n >> i) & 1
            res |= (bit << (31 - i))
        return res`,
      javascript: `function reverseBits(n) {
    let res = 0;
    for (let i = 0; i < 32; i++) {
        res = (res << 1) | (n & 1);
        n >>>= 1;
    }
    return res >>> 0;
}`,
      java: `public class Solution {
    public int reverseBits(int n) {
        int res = 0;
        for (int i = 0; i < 32; i++) {
            res = (res << 1) | (n & 1);
            n >>>= 1;
        }
        return res;
    }
}`,
      cpp: `class Solution {
public:
    uint32_t reverseBits(uint32_t n) {
        uint32_t res = 0;
        for (int i = 0; i < 32; i++) {
            res = (res << 1) | (n & 1);
            n >>= 1;
        }
        return res;
    }
};`,
    },
    hints: ['Bit shift: Extract lowest bit from n and insert into reversed result.'],
    editorial: `Shift bits one by one across 32 iterations in O(1) time and space.`,
    expectedTimeComplexity: 'O(1)',
    expectedSpaceComplexity: 'O(1)',
  },
];
