# z-jump

**English** · [Español](README.es.md)

`/z` for Claude Code: move your session to the directory zoxide picks.

```
/z morgan
→ /home/me/Projects/morgan
```

## Why

Claude Code has `/cd` to move a session to another directory, but it doesn't know which folders you visit all the time. [zoxide](https://github.com/ajeetdsouza/zoxide) does. With this mod you type a piece of the name and keep your conversation.

It asks `zoxide query` for the best match (skipping the current directory) and then runs `/cd` with it. Several words work the same way they do in your shell (`/z proj api`).

## Install

You need zoxide installed and already tracking your directories. At the Claude Code prompt:

```
/plugin install z-jump --marketplace ImJustDoingMyPart/z-jump
```

## When to use it

`/z` is handy for quick cross-project lookups, like checking a backend endpoint while you work on the frontend: the session already knows what you're doing, so there's nothing to copy and paste. If you're starting a different task in the new project, open a fresh session in that folder. The old conversation comes along with you, takes up context and costs tokens on every turn.

## Limits

- I have only used it on Linux with Claude Code 2.1.354. It relies on mods, so older versions may not load it.
- `/z` jumps don't raise the folder's rank in zoxide. Ranking still comes from your shell.

## License

[MIT](LICENSE)
