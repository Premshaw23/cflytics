import { NextRequest, NextResponse } from 'next/server'

const JUDGE0_URL = process.env.JUDGE0_API_URL || 'http://127.0.0.1:2358'

// Language ID mapping for Judge0
const LANGUAGE_IDS: Record<string, number> = {
  'cpp': 105,      // C++ (GCC 14.1.0)
  'python': 71,   // Python (3.8.1)
  'java': 62,     // Java (OpenJDK 13.0.1)
  'javascript': 63, // JavaScript (Node.js 12.14.0)
  'go': 60,       // Go (1.13.5)
  'rust': 73,     // Rust (1.40.0)
}

interface ExecutionRequest {
  code: string
  language: string
  testCases: Array<{
    input: string
    expectedOutput: string
  }>
  timeLimit?: number // seconds
  memoryLimit?: number // MB
}

function decode(str: string | null): string {
  if (!str) return ''
  return Buffer.from(str, 'base64').toString('utf-8')
}

function normalizeOutput(output: string): string {
  return output.trim().split(/\s+/).join(' ')
}

export async function POST(request: NextRequest) {
  try {
    const body: ExecutionRequest = await request.json()
    const { code, language, testCases, timeLimit = 2, memoryLimit = 256 } = body

    const languageId = LANGUAGE_IDS[language]
    if (!languageId) {
      return NextResponse.json({ error: 'Unsupported language' }, { status: 400 })
    }
    if (typeof code !== 'string' || !code.trim()) {
      return NextResponse.json({ error: 'Code is required' }, { status: 400 })
    }
    if (
      !Array.isArray(testCases) ||
      testCases.length === 0 ||
      testCases.some(testCase =>
        !testCase ||
        typeof testCase.input !== 'string' ||
        typeof testCase.expectedOutput !== 'string'
      )
    ) {
      return NextResponse.json({ error: 'At least one valid test case is required' }, { status: 400 })
    }

    const results = await Promise.all(
      testCases.map(async (testCase, index) => {
        try {
          let submitResponse;
          for (let attempt = 0; attempt < 3; attempt++) {
            try {
              submitResponse = await fetch(`${JUDGE0_URL}/submissions?base64_encoded=true`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  source_code: Buffer.from(code).toString('base64'),
                  language_id: languageId,
                  stdin: Buffer.from(testCase.input).toString('base64'),
                  cpu_time_limit: timeLimit,
                  memory_limit: memoryLimit * 1024,
                  compiler_options: language === 'cpp' ? '-std=c++20' : undefined,
                }),
              });
              if (submitResponse.ok) break;
              if (attempt === 2) {
                const statusText = submitResponse.statusText ? ` ${submitResponse.statusText}` : ''
                throw new Error(`Judge0 submission failed (${submitResponse.status}${statusText})`)
              }
            } catch (error) {
              if (attempt === 2) throw error
            }
            await new Promise(resolve => setTimeout(resolve, 1000))
          }

          if (!submitResponse || !submitResponse.ok) {
            throw new Error(`Judge0 submission failed (${submitResponse?.status || 'no response'})`)
          }

          const { token } = await submitResponse.json()
          if (typeof token !== 'string' || !token) {
            throw new Error('Judge0 did not return a submission token')
          }

          let result
          let attempts = 0
          const maxAttempts = 30
          
          while (attempts < maxAttempts) {
            const res = await fetch(`${JUDGE0_URL}/submissions/${encodeURIComponent(token)}?base64_encoded=true&fields=*`)
            if (!res.ok) {
              const statusText = res.statusText ? ` ${res.statusText}` : ''
              throw new Error(`Judge0 result request failed (${res.status}${statusText})`)
            }
            result = await res.json()
            if (result.status && result.status.id > 2) break
            await new Promise(resolve => setTimeout(resolve, 500))
            attempts++
          }

          if (!result || !result.status || result.status.id <= 2) {
            return {
              testCase: index + 1,
              verdict: 'IE',
              actualOutput: 'System timeout waiting for Judge0',
              error: 'The execution took too long or the server is busy.'
            }
          }

          const stdout = decode(result.stdout)
          const stderr = decode(result.stderr)
          const compileOutput = decode(result.compile_output)
          const message = decode(result.message)
          const statusVerdict = getVerdict(result.status.id)
          const verdict = statusVerdict === 'AC' &&
            normalizeOutput(stdout) !== normalizeOutput(testCase.expectedOutput)
              ? 'WA'
              : statusVerdict

          return {
            testCase: index + 1,
            verdict,
            input: testCase.input,
            expectedOutput: testCase.expectedOutput,
            actualOutput: stdout || stderr || compileOutput || 'No output',
            runtime: parseFloat(result.time) || 0,
            memory: result.memory || 0,
            statusId: result.status.id,
            compilationError: result.status.id === 6 ? compileOutput : null,
            message: message || (result.status.id > 3 ? result.status.description : null)
          }
        } catch (error) {
          console.error(`Case ${index + 1} Error:`, error)
          return {
            testCase: index + 1,
            verdict: 'IE',
            input: testCase.input,
            expectedOutput: testCase.expectedOutput,
            actualOutput: 'System Error',
            error: error instanceof Error ? error.message : 'Unknown'
          }
        }
      })
    )

    return NextResponse.json({
      success: true,
      summary: {
        totalTests: testCases.length,
        passed: results.filter(r => r.verdict === 'AC').length,
        failed: results.filter(r => r.verdict !== 'AC').length,
        allPassed: results.every(r => r.verdict === 'AC'),
      },
      results,
    })
  } catch (error) {
    console.error('Compiler API error:', error)
    return NextResponse.json({ error: 'Compiler Internal Error' }, { status: 500 })
  }
}

function getVerdict(statusId: number): string {
  const verdicts: Record<number, string> = {
    3: 'AC',    // Accepted
    4: 'WA',    // Wrong Answer
    5: 'TLE',   // Time Limit Exceeded
    6: 'CE',    // Compilation Error
    7: 'RE',    // Runtime Error (SIGSEGV)
    8: 'RE',    // Runtime Error (SIGXFSZ)
    9: 'RE',    // Runtime Error (SIGFPE)
    10: 'RE',   // Runtime Error (SIGABRT)
    11: 'RE',   // Runtime Error (NZEC)
    12: 'RE',   // Runtime Error (Other)
    13: 'IE',   // Internal Error
    14: 'IE',   // Exec Format Error
    15: 'MLE',  // Memory Limit Exceeded
    16: 'OLE',  // Output Limit Exceeded
    17: 'RE',   // Runtime Error (SIGKILL)
    18: 'TLE',  // Runtime Error (SIGXCPU)
  }
  return verdicts[statusId] || 'UNKNOWN'
}
