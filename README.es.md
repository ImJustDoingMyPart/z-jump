# z-jump

[🇬🇧 English](README.md) · 🇪🇸 Español

Claude Code tiene `/cd` para mover la sesión a otra carpeta, pero no sabe cuáles visitás todo el tiempo. [zoxide](https://github.com/ajeetdsouza/zoxide) sí. Este mod chiquito agrega `/z`, para que escribas un pedazo del nombre sin perder la conversación:

```
/z morgan
→ /home/me/Projects/morgan
```

Le pide a `zoxide query` la mejor coincidencia (sin contar la carpeta actual) y después ejecuta `/cd` con esa ruta. Con varias palabras funciona igual que en tu shell (`/z proj api`).

## 📦 Instalación

Necesitás zoxide instalado y con tus carpetas ya registradas. En el prompt de Claude Code:

```
/plugin install z-jump --marketplace ImJustDoingMyPart/z-jump
```

## 🧭 Cuándo usarlo

`/z` sirve para consultas cruzadas, como mirar un endpoint del backend mientras trabajás en el front: la sesión ya sabe qué estás haciendo y no tenés que copiar y pegar nada. Si vas a arrancar otra tarea en el proyecto nuevo, abrí una sesión limpia en esa carpeta. La conversación anterior viaja con vos, ocupa contexto y gasta tokens en cada turno.

## ⚠️ Límites

- Solo lo usé en Linux con Claude Code 2.1.354. Depende de los mods, así que en versiones anteriores puede no cargar.
- Los saltos con `/z` no suben la carpeta en el ranking de zoxide. El ranking sale de tu shell.

## 📄 Licencia

[MIT](LICENSE)
