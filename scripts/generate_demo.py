# -*- coding: utf-8 -*-
"""按需合成一条 demo 音频（es-MX 混说口播）。

凭证全部走环境变量，不写进仓库：

    export TTS_TOKEN_KEY=<token>
    export TTS_APP_ID=<app id>          # 可选，默认用下方 DEFAULT_APP_ID
    export TTS_ENDPOINT=<url>           # 可选

用法：

    python scripts/generate_demo.py \
        --text "Chécate la GEELY MONJARO 2026: trae HUD y 221 caballos." \
        --speaker mx_female_ref02 \
        --out audio/s1_v1_f.mp3

    # 批量：每行一条文本
    python scripts/generate_demo.py --text-file lines.txt --out-dir audio_batch
"""
import argparse
import base64
import os
import random
import string
import sys
from datetime import datetime

import requests

DEFAULT_APP_ID = "2114897828445687808"
DEFAULT_ENDPOINT = "https://vesta.yxqiche.com/vesta_test/v2/engine_online/flow_schedule/custom_inference"
VERSION = "singapore_tts_v1"
TEXT_LANG = "en"  # 墨西哥链路约定：固定 en，西语文本由服务端 replace 处理


def request_id():
    ts = datetime.now().strftime("%Y%m%d%H%M%S%f")[:-1]
    rnd = "".join(random.choices(string.ascii_letters + string.digits, k=13))
    return "demo_%s%s" % (ts, rnd)


def synth(text, speaker, out_path, token_key, app_id, endpoint, speed=1.0, volume=0):
    payload = {
        "appId": app_id,
        "userId": "11",
        "version": VERSION,
        "requestId": request_id(),
        "data": {"Input": {
            "orig_text": text,
            "text": text,
            "text_lang": TEXT_LANG,
            "volume": volume,
            "speed_factor": speed,
            "speaker": speaker,
            "audio_type": "mp3",
            "use_timestamps": False,
        }},
    }
    headers = {
        "TenantId": os.environ.get("TTS_TENANT_ID", "YIXIN"),
        "AccountId": os.environ.get("TTS_ACCOUNT_ID", "X-Project"),
        "AccountToken": os.environ.get("TTS_ACCOUNT_TOKEN", ""),
        "TokenKey": token_key,
    }
    r = requests.post(endpoint, json=payload, headers=headers, timeout=180).json()
    if r.get("code") != 0:
        raise RuntimeError("合成失败: %s" % (r.get("msg") or r))
    audio = (r.get("data") or {}).get("Audio")
    if not audio:
        raise RuntimeError("返回里没有 Audio 字段")
    os.makedirs(os.path.dirname(out_path) or ".", exist_ok=True)
    with open(out_path, "wb") as f:
        f.write(base64.b64decode(audio))
    return out_path


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--text")
    ap.add_argument("--text-file")
    ap.add_argument("--speaker", default="mx_female_ref02")
    ap.add_argument("--out")
    ap.add_argument("--out-dir")
    ap.add_argument("--speed", type=float, default=1.0)
    args = ap.parse_args()

    token_key = os.environ.get("TTS_TOKEN_KEY")
    if not token_key:
        sys.exit("缺少环境变量 TTS_TOKEN_KEY")
    app_id = os.environ.get("TTS_APP_ID", DEFAULT_APP_ID)
    endpoint = os.environ.get("TTS_ENDPOINT", DEFAULT_ENDPOINT)

    if args.text:
        print(synth(args.text, args.speaker, args.out or "demo.mp3",
                    token_key, app_id, endpoint, args.speed))
    elif args.text_file:
        out_dir = args.out_dir or "audio_batch"
        with open(args.text_file, encoding="utf-8") as f:
            lines = [l.strip() for l in f if l.strip()]
        for i, line in enumerate(lines, 1):
            path = os.path.join(out_dir, "%s_%02d.mp3" % (args.speaker, i))
            print(synth(line, args.speaker, path, token_key, app_id, endpoint, args.speed))
    else:
        sys.exit("需要 --text 或 --text-file")


if __name__ == "__main__":
    main()
