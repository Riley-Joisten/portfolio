from image_get import pokes, get_poke_data
from textual.app import App, ComposeResult, RenderResult
from textual.widget import Widget
from textual.widgets import Input, Static
from textual.containers import Grid
from rich_pixels import Pixels
from textual.reactive import reactive


# class Pokeinfo(Static):
#     poke_name: reactive[str | None] = reactive(None)
#     height: reactive[int | None] = reactive(None)
#     weight: reactive[int | None] = reactive(None)

#     def __init__(self, name: str, height: int, weight: int, **kwargs):
#         super().__init__(**kwargs)
#         self.poke_name = name
#         self.height = height
#         self.weight = weight

#     def render(self) -> RenderResult:
#         return f"Name: {self.poke_name}\nHeight: {self.height}\nWeight: {self.weight}"


class Info_poke(Static):
    data: reactive[dict | None] = reactive(None)
    poke_id: reactive[int] = reactive(0)  # 1. Make ID reactive

    def __init__(self, poke_id: int, **kwargs):
        super().__init__(**kwargs)
        self.poke_id = poke_id

    async def watch_poke_id(self, new_id: int) -> None:
        if new_id:
            self.data = None
            self.data = await get_poke_data(new_id)

    def render(self) -> RenderResult:
        if self.poke_id == 0:
            self.border_title = None
            return "Please enter a Pokemon ID"
        if self.data is None:
            return f"Loading #{self.poke_id}..."

        return f"Name: {self.data['name']}\nHeight: {self.data['height']}\nWeight: {self.data['weight']}\nTypes: {', '.join([t['type']['name'] for t in self.data['types']])}"


class Render_poke(Widget):
    data = reactive(None)
    names = reactive(None)
    poke_id: reactive[int] = reactive(0)  # 1. Make ID reactive

    def __init__(self, poke_id: int, **kwargs):
        super().__init__(**kwargs)
        self.poke_id = poke_id

    async def watch_poke_id(self, new_id: int) -> None:
        """Called automatically when self.poke_id is updated."""
        if new_id:
            self.data = None  # Show loading state
            self.data, self.names = await pokes(new_id)

    def render(self) -> RenderResult:
        if self.poke_id == "":
            return "Please enter a Pokemon ID"
        if self.poke_id == 0:
            self.border_title = None
            return "Please enter a Pokemon ID"
        if self.data is None:
            return f"Loading #{self.poke_id}..."

        # Sizing logic
        w, h = self.size.width, self.size.height
        resized_img = self.data.resize((w, h * 2))
        self.border_title = f"#{self.poke_id} {self.names}"
        return Pixels.from_image(resized_img)


class PokeApp(App):
    CSS_PATH = "test.tcss"

    def compose(self) -> ComposeResult:
        # Give the widget an ID so we can find it later

        yield Grid(
            Render_poke(0, id="poke_view"),
            Info_poke(0, id="poke_data"),
            Input(
                placeholder="Pokemon id",
                type="integer",
                id="poke_input",
            ),
        )

    def on_input_submitted(self, event: Input.Submitted) -> None:
        # 2. Find the widget by ID and update its reactive property
        if not event.value.isdigit():
            return
        if int(event.value) < 1 or int(event.value) > 1025:
            return
        poke_widget = self.query_one("#poke_view", Render_poke)
        poke_widget.poke_id = int(event.value)
        poks_info = self.query_one("#poke_data", Info_poke)
        poks_info.poke_id = int(event.value)

    def on_mount(self) -> None:
        self.theme = "nord"


app = PokeApp()


if __name__ == "__main__":
    app.run()
