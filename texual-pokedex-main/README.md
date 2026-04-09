# texual-pokedex

A simple Pokedex built with [Textual](https://textual.textualize.io/) and powered by [uv](https://astral.sh/blog/uv).

## Install

```bash
uv sync
```

## Run In The Terminal

```bash
uv run python main.py
```

## Run In A Web Browser

Textual can serve the same app in a browser with the `textual serve` command.

```bash
uv run textual serve main.py
```

Then open the local URL shown in the terminal.

## Notes

- This project includes `textual-dev` because the Textual tooling for `textual serve` comes from that package.
- The module exposes `app = PokeApp()` so Textual can discover and serve the app cleanly.

## References

- [Textual getting started](https://textual.textualize.io/getting_started/)
- [Textual devtools](https://textual.textualize.io/guide/devtools/)
- [What is Textual Web?](https://textual.textualize.io/blog/2023/09/06/what-is-textual-web/)
