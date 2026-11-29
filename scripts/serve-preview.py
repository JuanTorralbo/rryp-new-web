#!/usr/bin/env python3
"""Run the same Cloudflare Pages Functions used on the deployed site."""

import os
import sys
from pathlib import Path


if __name__ == "__main__":
    root = Path(__file__).resolve().parent.parent
    port = sys.argv[1] if len(sys.argv) > 1 else os.environ.get("PORT", "4321")
    if not (root / "dist" / "index.html").is_file():
        sys.exit("Compile el sitio primero con npm run build.")
    os.chdir(root)
    args = ["npx", "wrangler", "pages", "dev", "dist", "--ip", "127.0.0.1", "--port", port]
    if (root / ".env").is_file():
        args.extend(["--env-file", ".env"])
    os.execvp(args[0], args)
