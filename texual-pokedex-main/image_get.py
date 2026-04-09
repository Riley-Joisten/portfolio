import io
import aiohttp
from PIL import Image


async def get_image(url):
    async with aiohttp.ClientSession() as sesion:
        async with sesion.get(url) as result:
            img_data = await result.read()
            img = Image.open((io.BytesIO(img_data)))
            return img


async def pokes(name):
    url = f"https://pokeapi.co/api/v2/pokemon/{name}"
    async with aiohttp.ClientSession() as session:
        async with session.get(url) as results:
            data = await results.json()

            return await get_image(data["sprites"]["front_default"]), data["name"]


async def get_poke_data(name):
    url = f"https://pokeapi.co/api/v2/pokemon/{name}"
    async with aiohttp.ClientSession() as session:
        async with session.get(url) as results:
            data = await results.json()

            return data
