# z-jump

🇬🇧 English · [🇪🇸 Español](README.es.md)

Claude Code has `/cd` to move a session to another directory, but it doesn't know which folders you visit all the time. [zoxide](https://github.com/ajeetdsouza/zoxide) does. This small mod adds `/z`, so you can type a piece of the name and keep your conversation:

```
/z morgan
→ /home/me/Projects/morgan
```

It asks `zoxide query` for the best match (skipping the current directory) and then runs `/cd` with it. Several words work the same way they do in your shell (`/z proj api`).

## 📦 Install

You need zoxide installed and already tracking your directories. At the Claude Code prompt:

```
/plugin install z-jump --marketplace ImJustDoingMyPart/z-jump
```

## ⚠️ Limits

- I have only used it on Linux with Claude Code 2.1.354. It relies on mods, so older versions may not load it.
- `/z` jumps don't raise the folder's rank in zoxide. Ranking still comes from your shell.

## 📄 License

[MIT](LICENSE)
