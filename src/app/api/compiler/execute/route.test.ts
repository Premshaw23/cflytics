import { NextRequest } from 'next/server'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { POST } from './route'

function createRequest(body: unknown) {
  return new NextRequest('http://localhost/api/compiler/execute', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
}

function judgeResponse(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status })
}

describe('POST /api/compiler/execute', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('compares output while ignoring whitespace differences', async () => {
    const fetchMock = vi.fn()
      .mockResolvedValueOnce(judgeResponse({ token: 'run-token' }, 201))
      .mockResolvedValueOnce(judgeResponse({
        status: { id: 3, description: 'Accepted' },
        stdout: Buffer.from('42 \n').toString('base64'),
        time: '0.01',
        memory: 1024,
      }))
    vi.stubGlobal('fetch', fetchMock)

    const response = await POST(createRequest({
      code: 'print(42)',
      language: 'python',
      testCases: [{ input: '', expectedOutput: '42\n' }],
    }))
    const body = await response.json()

    expect(body.results[0].verdict).toBe('AC')
    expect(body.results[0].actualOutput).toBe('42 \n')
    const submittedProgram = JSON.parse(fetchMock.mock.calls[0][1].body)
    expect(submittedProgram).not.toHaveProperty('expected_output')
  })

  it('returns WA when the program output differs', async () => {
    vi.stubGlobal('fetch', vi.fn()
      .mockResolvedValueOnce(judgeResponse({ token: 'run-token' }, 201))
      .mockResolvedValueOnce(judgeResponse({
        status: { id: 3, description: 'Accepted' },
        stdout: Buffer.from('41\n').toString('base64'),
      })))

    const response = await POST(createRequest({
      code: 'print(41)',
      language: 'python',
      testCases: [{ input: '', expectedOutput: '42\n' }],
    }))
    const body = await response.json()

    expect(body.results[0].verdict).toBe('WA')
  })

  it('rejects requests without runnable test cases', async () => {
    const response = await POST(createRequest({
      code: 'print(42)',
      language: 'python',
      testCases: [],
    }))

    expect(response.status).toBe(400)
    await expect(response.json()).resolves.toMatchObject({
      error: 'At least one valid test case is required',
    })
  })
})
