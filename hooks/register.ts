import type { Register } from 'claude-code'

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({
      name: 'z',
      description: 'Jump to a frequent directory (zoxide)',
      argumentHint: '<keywords>',
    })
    return next(e)
  })

  on('command.run', { command: 'z' }, async ($, e) => {
    const words = e.args.trim().split(/\s+/).filter(Boolean)
    if (!words.length) return { text: 'Usage: /z <keywords>' }

    const cwd = await $.session.cwd()
    const found = await $.process.run(['zoxide', 'query', '--exclude', cwd, '--', ...words])
    const path = found.stdout.replace(/\n$/, '')
    if (found.exitCode !== 0 || !path) return { text: `zoxide found no match for "${words.join(' ')}"` }

    // $.command.run is rejected if this hook awaits it, so run it after answering.
    $.clock.after(0, async () => {
      try {
        await $.command.run({ command: 'cd', args: path })
      } catch (error) {
        $.ui.toast(`/z could not run /cd: ${String(error)}`)
      }
    })
    return { text: `→ ${path}` }
  })
}
