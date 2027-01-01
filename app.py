"""Small Flask app: the Python half of the container hosting proof."""

import os
import platform

from flask import Flask, jsonify

VERSION = "v1"
app = Flask(__name__)


@app.get("/")
def home():
    return f"<!doctype html><title>Python sample</title><h1>Python sample {VERSION}</h1>"


@app.get("/health")
def health():
    return jsonify(ok=True, app="python", version=VERSION, runtime=platform.python_version(),
                   greeting=os.environ.get("GREETING", ""))
