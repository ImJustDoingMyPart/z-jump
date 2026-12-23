import { expect, mock, test } from 'claude-code/testing'

const run = async ($: any, on: any, args: string, stdout: string, exitCode = 0) => {
  const clock = mock.clock(on)
  const moved: string[] = []
  const queries: string[][] = []
  on('session.cwd', () => ({ value: '/home/u/here' }))
  on('process.run', (_: unknown, e: any) => {
    queries.push([...e.argv])
    return { value: { exitCode, stdout, stderr: '', isStdoutTruncated: false, isStderrTruncated: false } }
  })
  on('command.run', { command: 'cd' }, (_: unknown, e: any) => {
    moved.push(e.args)
    return { text: '' }
  })
  const answer = await $.command.run({ command: 'z', args })
  await clock.settle()
  return { text: answer.text, moved, queries }
}

test('moves to the directory zoxide picks', async ($, on) => {
  const r = await run($, on, 'proj api', '/home/u/proj/api\n')
  expect(r.queries).toEqual([['zoxide', 'query', '--exclude', '/home/u/here', '--', 'proj', 'api']])
  expect(r.moved).toEqual(['/home/u/proj/api'])
})

test('keeps spaces in the path', async ($, on) => {
  const r = await run($, on, 'my', '/home/u/My Projects\n')
  expect(r.moved).toEqual(['/home/u/My Projects'])
})

test('stays put when there is no match', async ($, on) => {
  const r = await run($, on, 'nothing', '', 1)
  expect(r.text).toBe('zoxide found no match for "nothing"')
  expect(r.moved).toEqual([])
})

test('asks for keywords', async ($, on) => {
  const r = await run($, on, '  ', '')
  expect(r.text).toBe('Usage: /z <keywords>')
  expect(r.queries).toEqual([])
})
