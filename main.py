import json
import os
import subprocess
import aiohttp
import asyncio
from functools import partial

subprocess.Popen = partial(subprocess.Popen, encoding='utf-8')
import execjs

os.environ["EXECJS_RUNTIME"] = "Node"
api_getWorkModelFileJson = "https://api.aplaybox.com/api/web/v1/work/getWorkModelFileJson"
api_getWorkModelLoadUrl = "https://api.aplaybox.com/api/web/v1/work/getWorkModelLoadUrl"
headers = {"Origin": "https://details.aplaybox.com", "Referer": "https://details.aplaybox.com/"}


async def main():
    work_uuid = input("Enter work uuid: ")
    key = input("Enter key: ")
    session = aiohttp.ClientSession(headers=headers)

    post_json = {"work_uuid": work_uuid}
    async with session.post(api_getWorkModelFileJson, json=post_json) as response:
        response_json = await response.json()
        model_uuid = response_json["data"]["result"]["data"]["work_model_file_json"]["pmxModels"][0]["uuid"]
        print(f"got model_uuid: {model_uuid}")

    post_json = {"work_model_file_id": model_uuid, "work_uuid": work_uuid}
    async with session.post(api_getWorkModelLoadUrl, json=post_json) as response:
        response_json = await response.json()
        model_file_url = response_json["data"]["result"]["data"]
        print(f"got model_file_url: {model_file_url}")

    model_file_name = model_file_url.split("/")[-1]
    print(f"model_file_name: {model_file_name}")
    model_file_base_url = "".join([part + "/" for part in model_file_url.split("/")[0:-1]])
    print(f"model_file_base_url: {model_file_base_url}")

    print("downloading model file")
    async with session.get(model_file_url) as response:
        with open(model_file_name, "wb") as f:
            async for chunk in response.content.iter_chunked(1024):
                f.write(chunk)

    print("parsing model")
    with open("parser.js", "r", encoding="utf-8") as f:
        parser = execjs.compile(f.read())
        model_json_text = parser.call("main", model_file_name, key)

    model_json = json.loads(model_json_text)
    print("downloading textures")
    for texture in model_json["textures"]:
        texture_file_name = texture.replace("\\", "/").lower()
        download_url = model_file_base_url + texture_file_name
        async with session.get(download_url) as response:
            os.makedirs(os.path.dirname(f"output/textures/{texture_file_name}"), exist_ok=True)
            with open(f"output/textures/{texture_file_name}", "wb") as f:
                async for chunk in response.content.iter_chunked(1024):
                    f.write(chunk)
        print(f"downloaded: {texture_file_name}")

    # TODO: convert json to pmx
    with open("output/" + model_file_name.replace(".cf.pbx.gz", "") + ".json", "w", encoding="utf-8") as ff:
        ff.write(json.dumps(model_json, ensure_ascii=False, indent=4))

    await session.close()


if __name__ == '__main__':
    asyncio.run(main())
