import axios from 'axios';
import vm from 'vm';
import fs from 'fs';
import os from 'os';
import path from 'path';
import { execFile } from 'child_process';
import { promisify } from 'util';

const execFileAsync = promisify(execFile);

// Judge0 language mapping IDs
export const LANGUAGE_IDS = {
  python: 71, // Python (3.8.1)
  javascript: 63, // JavaScript (Node.js 12.14.0)
  java: 62, // Java (OpenJDK 13.0.1)
  cpp: 54, // C++ (GCC 9.2.0)
};

function normalizeOutput(val) {
  if (val === null || val === undefined) return '';
  let str = String(val).trim();
  // Normalize Python/Java booleans and compact JSON spacing
  if (str === 'True') return 'true';
  if (str === 'False') return 'false';
  if (str === 'None') return 'null';
  try {
    const parsed = JSON.parse(str);
    return JSON.stringify(parsed);
  } catch {
    return str.replace(/\r\n/g, '\n').replace(/,\s+/g, ',').trim();
  }
}

function getStarterMethodName(problem, language) {
  const starter = problem?.starterCode?.[language];
  if (!starter) return null;
  if (language === 'python') {
    const match = starter.match(/def\s+([a-zA-Z_]\w*)\s*\(/);
    return match ? match[1] : null;
  }
  if (language === 'javascript') {
    const match = starter.match(/function\s+([a-zA-Z_]\w*)\s*\(/);
    return match ? match[1] : null;
  }
  if (language === 'java') {
    const match = starter.match(/public\s+[\w<>\[\]]+\s+([a-zA-Z_]\w*)\s*\(/);
    return match ? match[1] : null;
  }
  return null;
}

/**
 * Execute a single test case using Judge0 API (if configured) or real local runtime
 */
export const executeSingleTestCase = async (
  code,
  language,
  stdin = '',
  expectedOutput = '',
  options = {}
) => {
  const apiKey = process.env.JUDGE0_API_KEY;
  const apiUrl = process.env.JUDGE0_API_URL || 'https://judge0-ce.p.rapidapi.com';
  const apiHost = process.env.JUDGE0_API_HOST || 'judge0-ce.p.rapidapi.com';

  const lang = (language || 'python').toLowerCase();
  const languageId = LANGUAGE_IDS[lang] || 71;

  // If Judge0 API credentials are configured and valid
  if (apiKey && apiKey !== 'your_judge0_api_key' && !apiKey.startsWith('your_')) {
    try {
      const submitRes = await axios.post(
        `${apiUrl}/submissions?base64_encoded=false&wait=true`,
        {
          source_code: code,
          language_id: languageId,
          stdin: stdin || '',
          expected_output: expectedOutput || undefined,
        },
        {
          headers: {
            'content-type': 'application/json',
            'X-RapidAPI-Key': apiKey,
            'X-RapidAPI-Host': apiHost,
          },
          timeout: 15000,
        }
      );

      const result = submitRes.data;
      const stdout = (result.stdout || '').trim();
      const stderr = (result.stderr || result.compile_output || '').trim();
      const isAccepted = result.status?.id === 3;

      return {
        status: result.status?.description || (isAccepted ? 'Accepted' : 'Wrong Answer'),
        stdout,
        stderr,
        compile_output: result.compile_output || null,
        time: result.time ? `${result.time}s` : '0.05s',
        memory: result.memory ? `${result.memory} KB` : '15 MB',
        passed:
          isAccepted ||
          (!stderr &&
            expectedOutput &&
            normalizeOutput(stdout) === normalizeOutput(expectedOutput)),
      };
    } catch (err) {
      console.warn('Judge0 API call failed or timed out, falling back to local runtime:', err.message);
    }
  }

  return await runLocalExecution(code, lang, stdin, expectedOutput, options);
};

async function runLocalExecution(code, language, stdin, expectedOutput, options = {}) {
  if (!code || !code.trim()) {
    return {
      status: 'Compilation Error',
      stdout: '',
      stderr: 'Empty code submitted. Please write a solution before running.',
      time: '0.000s',
      memory: '0 MB',
      passed: false,
    };
  }

  const startTime = Date.now();
  const problem = options?.problem;

  if (language === 'javascript') {
    return runJavaScriptLocal(code, stdin, expectedOutput, problem, startTime);
  }
  if (language === 'python' || language === 'python3') {
    return await runPythonLocal(code, stdin, expectedOutput, problem, startTime);
  }
  if (language === 'java') {
    return await runJavaLocal(code, stdin, expectedOutput, problem, startTime);
  }

  // C++ or unsupported local compiler when Judge0 API key is absent
  return {
    status: 'Compilation Error',
    stdout: '',
    stderr:
      `${language.toUpperCase()} compiler is not available locally and JUDGE0_API_KEY is not configured. Please use Python 3, JavaScript, or Java.`,
    time: '0.000s',
    memory: '0 MB',
    passed: false,
  };
}

function runJavaScriptLocal(code, stdin, expectedOutput, problem, startTime) {
  let stdout = '';
  let stderr = '';
  let status = 'Accepted';
  let passed = false;

  try {
    const logs = [];
    const expectedMethod = getStarterMethodName(problem, 'javascript');
    const isVoid = Boolean(
      problem?.starterCode?.javascript?.includes('in-place') ||
        problem?.starterCode?.python?.includes('-> None')
    );

    const harness = `
      function ListNode(val, next) {
        this.val = (val === undefined ? 0 : val);
        this.next = (next === undefined ? null : next);
      }
      function TreeNode(val, left, right) {
        this.val = (val === undefined ? 0 : val);
        this.left = (left === undefined ? null : left);
        this.right = (right === undefined ? null : right);
      }
      function __toList(arr, pos) {
        if (!Array.isArray(arr) || arr.length === 0) return null;
        const nodes = arr.map(v => new ListNode(v));
        for (let i = 0; i < nodes.length - 1; i++) nodes[i].next = nodes[i + 1];
        if (typeof pos === 'number' && pos >= 0 && pos < nodes.length) {
          nodes[nodes.length - 1].next = nodes[pos];
        }
        return nodes[0];
      }
      function __fromList(head) {
        const out = [];
        const seen = new Set();
        let cur = head;
        while (cur && !seen.has(cur) && out.length < 1000) {
          seen.add(cur);
          out.push(cur.val);
          cur = cur.next;
        }
        return out;
      }
      function __toTree(arr) {
        if (!Array.isArray(arr) || arr.length === 0 || arr[0] === null) return null;
        const root = new TreeNode(arr[0]);
        const q = [root];
        let i = 1;
        while (q.length && i < arr.length) {
          const node = q.shift();
          if (i < arr.length && arr[i] !== null && arr[i] !== undefined) {
            node.left = new TreeNode(arr[i]);
            q.push(node.left);
          }
          i++;
          if (i < arr.length && arr[i] !== null && arr[i] !== undefined) {
            node.right = new TreeNode(arr[i]);
            q.push(node.right);
          }
          i++;
        }
        return root;
      }
      function __fromTree(root) {
        if (!root) return [];
        const out = [];
        const q = [root];
        while (q.length && out.length < 1000) {
          const n = q.shift();
          if (n) {
            out.push(n.val);
            q.push(n.left);
            q.push(n.right);
          } else {
            out.push(null);
          }
        }
        while (out.length && out[out.length - 1] === null) out.pop();
        return out;
      }
      ${code}
      ;(() => {
        const lines = __stdin ? __stdin.split(/\\r?\\n/).map(l => l.trim()).filter(Boolean) : [];
        const parsedArgs = lines.map(l => { try { return JSON.parse(l); } catch { return l; } });
        const targetName = ${JSON.stringify(expectedMethod)} || (() => {
          const m = ${JSON.stringify(code)}.match(/function\\s+([a-zA-Z_]\\w*)\\s*\\(/);
          return m ? m[1] : null;
        })();
        let fn = null;
        if (targetName) {
          try { fn = eval(targetName); } catch {}
        }
        if (typeof fn === 'function') {
          const fnStr = fn.toString();
          const paramMatch = fnStr.match(/\\(([^)]*)\\)/);
          const paramNames = paramMatch ? paramMatch[1].split(',').map(s => s.trim()) : [];
          const starter = ${JSON.stringify(problem?.starterCode?.python || '')};
          const usesList = starter.includes('ListNode');
          const usesTree = starter.includes('TreeNode');
          let callArgs = [...parsedArgs];
          if (usesList && targetName === 'hasCycle' && Array.isArray(callArgs[0])) {
            callArgs = [__toList(callArgs[0], typeof callArgs[1] === 'number' ? callArgs[1] : -1)];
          } else if (usesList) {
            callArgs = callArgs.map((a, idx) => {
              const pname = (paramNames[idx] || '').toLowerCase();
              if (Array.isArray(a) && ['head', 'l1', 'l2', 'list1', 'list2', 'node'].includes(pname)) {
                return __toList(a, -1);
              }
              return a;
            });
          } else if (usesTree) {
            callArgs = callArgs.map((a, idx) => {
              const pname = (paramNames[idx] || '').toLowerCase();
              if (Array.isArray(a) && ['root', 'p', 'q', 'subroot', 'root1', 'root2'].includes(pname)) {
                return __toTree(a);
              }
              return a;
            });
          }
          let res = fn(...callArgs);
          if (res === undefined && ${JSON.stringify(isVoid)} && callArgs.length > 0) {
            res = callArgs[0];
          }
          if (res && typeof res === 'object' && 'val' in res && 'next' in res) res = __fromList(res);
          if (res && typeof res === 'object' && 'val' in res && ('left' in res || 'right' in res)) res = __fromTree(res);
          return res;
        }
        return '__USE_LOGS__';
      })();
    `;

    const context = vm.createContext({
      __stdin: stdin || '',
      console: {
        log: (...args) =>
          logs.push(
            args
              .map((a) => (typeof a === 'object' ? JSON.stringify(a) : String(a)))
              .join(' ')
          ),
        error: (...args) => logs.push('[Error] ' + args.join(' ')),
      },
    });

    const retVal = vm.runInContext(harness, context, { timeout: 3000 });

    if (retVal === '__USE_LOGS__') {
      stdout = logs.join('\n').trim();
    } else if (retVal === undefined) {
      stdout = logs.length > 0 ? logs.join('\n').trim() : 'undefined';
    } else {
      stdout = JSON.stringify(retVal);
    }

    if (expectedOutput) {
      passed = normalizeOutput(stdout) === normalizeOutput(expectedOutput);
      status = passed ? 'Accepted' : 'Wrong Answer';
    } else {
      passed = true;
      status = 'Accepted';
    }
  } catch (err) {
    if (err.code === 'ERR_SCRIPT_EXECUTION_TIMEOUT' || /timed out/i.test(err.message)) {
      status = 'Time Limit Exceeded';
      stderr = 'Execution timed out after 3.0s (possible infinite loop).';
    } else if (err instanceof SyntaxError) {
      status = 'Compilation Error';
      stderr = err.message;
    } else {
      status = 'Runtime Error';
      stderr = err.message;
    }
    passed = false;
  }

  const duration = ((Date.now() - startTime) / 1000).toFixed(3);
  return {
    status,
    stdout,
    stderr,
    time: `${duration}s`,
    memory: '14.2 MB',
    passed,
  };
}

async function runPythonLocal(code, stdin, expectedOutput, problem, startTime) {
  const tmpFile = path.join(
    os.tmpdir(),
    `dsahub_py_${Date.now()}_${Math.random().toString(36).slice(2)}.py`
  );

  const expectedMethod = getStarterMethodName(problem, 'python');
  const starterPy = problem?.starterCode?.python || '';

  const runnerScript = `
import json, sys, math, collections, heapq, bisect, itertools, functools, re, inspect, io
from typing import *

class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def __to_list(arr, pos=-1):
    if not isinstance(arr, list) or len(arr) == 0:
        return None
    nodes = [ListNode(v) for v in arr]
    for i in range(len(nodes) - 1):
        nodes[i].next = nodes[i + 1]
    if isinstance(pos, int) and 0 <= pos < len(nodes):
        nodes[-1].next = nodes[pos]
    return nodes[0]

def __from_list(head):
    out = []
    seen = set()
    cur = head
    while cur is not None and id(cur) not in seen and len(out) < 1000:
        seen.add(id(cur))
        out.append(cur.val)
        cur = cur.next
    return out

def __to_tree(arr):
    if not isinstance(arr, list) or len(arr) == 0 or arr[0] is None:
        return None
    root = TreeNode(arr[0])
    q = collections.deque([root])
    i = 1
    while q and i < len(arr):
        node = q.popleft()
        if i < len(arr) and arr[i] is not None:
            node.left = TreeNode(arr[i])
            q.append(node.left)
        i += 1
        if i < len(arr) and arr[i] is not None:
            node.right = TreeNode(arr[i])
            q.append(node.right)
        i += 1
    return root

def __from_tree(root):
    if root is None:
        return []
    out = []
    q = collections.deque([root])
    while q and len(out) < 1000:
        n = q.popleft()
        if n is not None:
            out.append(n.val)
            q.append(n.left)
            q.append(n.right)
        else:
            out.append(None)
    while out and out[-1] is None:
        out.pop()
    return out

__USER_CODE = ${JSON.stringify(code)}
__STDIN = ${JSON.stringify(stdin || '')}
__EXPECTED_METHOD = ${JSON.stringify(expectedMethod)}
__STARTER_PY = ${JSON.stringify(starterPy)}

__ns = {
    'ListNode': ListNode,
    'TreeNode': TreeNode,
    'List': List, 'Optional': Optional, 'Dict': Dict, 'Set': Set, 'Tuple': Tuple, 'Any': Any,
    'collections': collections, 'Counter': collections.Counter, 'defaultdict': collections.defaultdict,
    'deque': collections.deque, 'heapq': heapq, 'bisect': bisect, 'math': math,
    'itertools': itertools, 'functools': functools, 're': re, 'sys': sys
}

__buf = io.StringIO()
__old_stdout = sys.stdout
sys.stdout = __buf
try:
    exec(compile(__USER_CODE, 'solution.py', 'exec'), __ns)
    lines = [l.strip() for l in __STDIN.splitlines() if l.strip()]
    args = []
    for l in lines:
        try:
            args.append(json.loads(l))
        except Exception:
            args.append(l)

    if 'Solution' in __ns and isinstance(__ns['Solution'], type):
        sol = __ns['Solution']()
        method_name = __EXPECTED_METHOD
        if not method_name or not hasattr(sol, method_name):
            candidates = [m for m in dir(sol) if not m.startswith('_') and callable(getattr(sol, m))]
            method_name = candidates[0] if candidates else None
        if not method_name:
            raise RuntimeError('No method found inside Solution class.')
        method = getattr(sol, method_name)
        sig = inspect.signature(method)
        param_names = [p for p in sig.parameters.keys() if p != 'self']
        is_void = ('-> None' in __STARTER_PY) or (sig.return_annotation is None)

        uses_list = 'ListNode' in __STARTER_PY
        uses_tree = 'TreeNode' in __STARTER_PY
        call_args = list(args)
        if uses_list and method_name == 'hasCycle' and len(call_args) >= 1 and isinstance(call_args[0], list):
            pos = call_args[1] if len(call_args) > 1 and isinstance(call_args[1], int) else -1
            call_args = [__to_list(call_args[0], pos)]
        elif uses_list:
            for idx, pname in enumerate(param_names):
                if idx < len(call_args) and isinstance(call_args[idx], list) and pname.lower() in ('head','l1','l2','list1','list2','node'):
                    call_args[idx] = __to_list(call_args[idx])
        elif uses_tree:
            for idx, pname in enumerate(param_names):
                if idx < len(call_args) and isinstance(call_args[idx], list) and pname.lower() in ('root','p','q','subroot','root1','root2'):
                    call_args[idx] = __to_tree(call_args[idx])

        res = method(*call_args)
        if res is None and is_void and len(call_args) > 0:
            res = call_args[0]
        if isinstance(res, ListNode):
            res = __from_list(res)
        elif isinstance(res, TreeNode):
            res = __from_tree(res)
        sys.stdout = __old_stdout
        print(json.dumps(res, separators=(',', ':')))
    else:
        sys.stdout = __old_stdout
        print(__buf.getvalue().strip())
except SyntaxError as e:
    sys.stdout = __old_stdout
    sys.stderr.write(f"SyntaxError: {e.msg} (line {e.lineno})\\n")
    sys.exit(2)
except Exception as e:
    sys.stdout = __old_stdout
    sys.stderr.write(f"{type(e).__name__}: {e}\\n")
    sys.exit(1)
`;

  let stdout = '';
  let stderr = '';
  let status = 'Accepted';
  let passed = false;

  try {
    fs.writeFileSync(tmpFile, runnerScript, 'utf8');
    const execRes = await execFileAsync('python', [tmpFile], {
      timeout: 5000,
      windowsHide: true,
    });
    stdout = (execRes.stdout || '').trim();
    stderr = (execRes.stderr || '').trim();

    if (expectedOutput) {
      passed = normalizeOutput(stdout) === normalizeOutput(expectedOutput);
      status = passed ? 'Accepted' : 'Wrong Answer';
    } else {
      passed = true;
      status = 'Accepted';
    }
  } catch (err) {
    if (err.killed || err.signal === 'SIGTERM') {
      status = 'Time Limit Exceeded';
      stderr = 'Execution timed out after 5.0s.';
    } else if (err.code === 2) {
      status = 'Compilation Error';
      stderr = (err.stderr || err.message).trim();
    } else {
      status = 'Runtime Error';
      stderr = (err.stderr || err.message).trim();
    }
    passed = false;
  } finally {
    try {
      if (fs.existsSync(tmpFile)) fs.unlinkSync(tmpFile);
    } catch {}
  }

  const duration = ((Date.now() - startTime) / 1000).toFixed(3);
  return {
    status,
    stdout,
    stderr,
    time: `${duration}s`,
    memory: '16.4 MB',
    passed,
  };
}

function findJavaBinaries() {
  if (process.env.JAVA_HOME) {
    const jHomeBin = path.join(process.env.JAVA_HOME, 'bin');
    if (fs.existsSync(path.join(jHomeBin, 'javac.exe'))) {
      return {
        javac: path.join(jHomeBin, 'javac.exe'),
        java: path.join(jHomeBin, 'java.exe'),
      };
    }
  }
  const winJavaDir = 'C:\\Program Files\\Java';
  if (fs.existsSync(winJavaDir)) {
    const jdks = fs
      .readdirSync(winJavaDir)
      .filter((d) => d.toLowerCase().startsWith('jdk'))
      .sort()
      .reverse();
    for (const jdk of jdks) {
      const binDir = path.join(winJavaDir, jdk, 'bin');
      if (fs.existsSync(path.join(binDir, 'javac.exe'))) {
        return {
          javac: path.join(binDir, 'javac.exe'),
          java: path.join(binDir, 'java.exe'),
        };
      }
    }
  }
  return { javac: 'javac', java: 'java' };
}

async function runJavaLocal(code, stdin, expectedOutput, problem, startTime) {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'dsahub_java_'));
  let stdout = '';
  let stderr = '';
  let status = 'Accepted';
  let passed = false;

  try {
    const cleanUserCode = code.includes('import java.util.')
      ? code
      : `import java.util.*;\n${code}`;

    fs.writeFileSync(path.join(tmpDir, 'Solution.java'), cleanUserCode, 'utf8');

    const expectedMethod = getStarterMethodName(problem, 'java');
    const mainJava = `
import java.util.*;
import java.lang.reflect.*;

public class Main {
    private static List<String> splitTopLevel(String s) {
        List<String> out = new ArrayList<>();
        s = s.trim();
        if (s.startsWith("[") && s.endsWith("]")) s = s.substring(1, s.length() - 1).trim();
        if (s.isEmpty()) return out;
        int depth = 0; boolean inStr = false;
        StringBuilder cur = new StringBuilder();
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            if (c == '"' && (i == 0 || s.charAt(i - 1) != '\\\\')) inStr = !inStr;
            if (!inStr) {
                if (c == '[' || c == '{') depth++;
                else if (c == ']' || c == '}') depth--;
                else if (c == ',' && depth == 0) {
                    out.add(cur.toString().trim());
                    cur.setLength(0);
                    continue;
                }
            }
            cur.append(c);
        }
        if (cur.length() > 0) out.add(cur.toString().trim());
        return out;
    }

    private static String unquote(String s) {
        s = s.trim();
        if (s.startsWith("\\"") && s.endsWith("\\"") && s.length() >= 2) {
            return s.substring(1, s.length() - 1);
        }
        return s;
    }

    private static Object parseArg(String raw, Class<?> type) {
        raw = raw.trim();
        if (type == int.class || type == Integer.class) return Integer.parseInt(raw);
        if (type == long.class || type == Long.class) return Long.parseLong(raw);
        if (type == double.class || type == Double.class) return Double.parseDouble(raw);
        if (type == boolean.class || type == Boolean.class) return Boolean.parseBoolean(raw);
        if (type == String.class) return unquote(raw);
        if (type == int[].class) {
            List<String> items = splitTopLevel(raw);
            int[] arr = new int[items.size()];
            for (int i = 0; i < items.size(); i++) arr[i] = Integer.parseInt(items.get(i));
            return arr;
        }
        if (type == String[].class) {
            List<String> items = splitTopLevel(raw);
            String[] arr = new String[items.size()];
            for (int i = 0; i < items.size(); i++) arr[i] = unquote(items.get(i));
            return arr;
        }
        if (type == char[].class) {
            List<String> items = splitTopLevel(raw);
            char[] arr = new char[items.size()];
            for (int i = 0; i < items.size(); i++) {
                String u = unquote(items.get(i));
                arr[i] = u.isEmpty() ? '\\0' : u.charAt(0);
            }
            return arr;
        }
        throw new IllegalArgumentException("Unsupported Java parameter type: " + type.getSimpleName());
    }

    private static String toJson(Object obj) {
        if (obj == null) return "null";
        if (obj instanceof int[]) return Arrays.toString((int[]) obj).replace(" ", "");
        if (obj instanceof long[]) return Arrays.toString((long[]) obj).replace(" ", "");
        if (obj instanceof double[]) return Arrays.toString((double[]) obj).replace(" ", "");
        if (obj instanceof boolean[]) return Arrays.toString((boolean[]) obj).replace(" ", "");
        if (obj instanceof char[]) {
            char[] c = (char[]) obj;
            StringBuilder sb = new StringBuilder("[");
            for (int i = 0; i < c.length; i++) {
                if (i > 0) sb.append(",");
                sb.append("\\"").append(c[i]).append("\\"");
            }
            return sb.append("]").toString();
        }
        if (obj instanceof String[]) {
            String[] s = (String[]) obj;
            StringBuilder sb = new StringBuilder("[");
            for (int i = 0; i < s.length; i++) {
                if (i > 0) sb.append(",");
                sb.append("\\"").append(s[i]).append("\\"");
            }
            return sb.append("]").toString();
        }
        if (obj instanceof String) return "\\"" + obj + "\\"";
        if (obj instanceof List) {
            List<?> l = (List<?>) obj;
            StringBuilder sb = new StringBuilder("[");
            for (int i = 0; i < l.size(); i++) {
                if (i > 0) sb.append(",");
                sb.append(toJson(l.get(i)));
            }
            return sb.append("]").toString();
        }
        return String.valueOf(obj);
    }

    public static void main(String[] args) throws Exception {
        String rawStdin = ${JSON.stringify(stdin || '')};
        List<String> lines = new ArrayList<>();
        for (String line : rawStdin.split("\\\\r?\\\\n")) {
            if (!line.trim().isEmpty()) lines.add(line.trim());
        }
        Solution sol = new Solution();
        Method target = null;
        String expected = ${JSON.stringify(expectedMethod || '')};
        for (Method m : Solution.class.getDeclaredMethods()) {
            if (!expected.isEmpty() && m.getName().equals(expected)) { target = m; break; }
            if (Modifier.isPublic(m.getModifiers()) && target == null) target = m;
        }
        if (target == null) throw new RuntimeException("No public method found in Solution.");
        Class<?>[] pTypes = target.getParameterTypes();
        Object[] callArgs = new Object[pTypes.length];
        for (int i = 0; i < pTypes.length && i < lines.size(); i++) {
            callArgs[i] = parseArg(lines.get(i), pTypes[i]);
        }
        Object res = target.invoke(sol, callArgs);
        if (target.getReturnType() == void.class && callArgs.length > 0) {
            res = callArgs[0];
        }
        System.out.println(toJson(res));
    }
}
`;
    fs.writeFileSync(path.join(tmpDir, 'Main.java'), mainJava, 'utf8');

    const { javac: javacBin, java: javaBin } = findJavaBinaries();

    try {
      await execFileAsync(javacBin, ['Solution.java', 'Main.java'], {
        cwd: tmpDir,
        timeout: 12000,
        windowsHide: true,
      });
    } catch (compErr) {
      return {
        status: 'Compilation Error',
        stdout: '',
        stderr: (compErr.stderr || compErr.message).trim(),
        compile_output: (compErr.stderr || compErr.message).trim(),
        time: `${((Date.now() - startTime) / 1000).toFixed(3)}s`,
        memory: '0 MB',
        passed: false,
      };
    }

    const runRes = await execFileAsync(javaBin, ['-cp', tmpDir, 'Main'], {
      cwd: tmpDir,
      timeout: 5000,
      windowsHide: true,
    });
    stdout = (runRes.stdout || '').trim();
    stderr = (runRes.stderr || '').trim();

    if (expectedOutput) {
      passed = normalizeOutput(stdout) === normalizeOutput(expectedOutput);
      status = passed ? 'Accepted' : 'Wrong Answer';
    } else {
      passed = true;
      status = 'Accepted';
    }
  } catch (err) {
    if (err.killed || err.signal === 'SIGTERM') {
      status = 'Time Limit Exceeded';
      stderr = 'Execution timed out after 5.0s.';
    } else {
      status = 'Runtime Error';
      stderr = (err.stderr || err.message).trim();
    }
    passed = false;
  } finally {
    try {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    } catch {}
  }

  const duration = ((Date.now() - startTime) / 1000).toFixed(3);
  return {
    status,
    stdout,
    stderr,
    time: `${duration}s`,
    memory: '28.5 MB',
    passed,
  };
}

/**
 * Execute multiple test cases for complete problem submission
 */
export const executeAllTestCases = async (code, language, testCases, options = {}) => {
  let passedCount = 0;
  const totalCount = testCases.length;
  let lastResult = null;
  let failedTestCase = null;

  for (let i = 0; i < testCases.length; i++) {
    const tc = testCases[i];
    const result = await executeSingleTestCase(
      code,
      language,
      tc.input,
      tc.expectedOutput,
      options
    );
    lastResult = result;

    if (result.passed) {
      passedCount++;
    } else {
      failedTestCase = {
        testCaseIndex: i + 1,
        input: tc.isHidden ? '[Hidden Test Case]' : tc.input,
        expectedOutput: tc.isHidden ? '[Hidden]' : tc.expectedOutput,
        actualOutput: result.stdout || result.stderr || '(no output)',
        status: result.status,
      };
      break;
    }
  }

  const overallStatus =
    passedCount === totalCount
      ? 'Accepted'
      : failedTestCase?.status || 'Wrong Answer';

  return {
    status: overallStatus,
    passedCount,
    totalCount,
    runtime: lastResult?.time || '0.05s',
    memory: lastResult?.memory || '15 MB',
    failedTestCase,
    lastResult,
  };
};
