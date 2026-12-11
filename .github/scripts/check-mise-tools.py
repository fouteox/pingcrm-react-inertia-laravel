"""Refuse un mise.toml qui ferait plus que fixer des versions, et un verrou incomplet.

Le job qui signe l'image installe ses outils depuis mise.toml : aucun hook,
aucun environnement ni aucune option d'outil ne doit pouvoir s'y glisser.
Node et Bun doivent aussi rester ceux que `vp` lit en local, dans
.node-version et le champ packageManager de package.json.
"""

import json
import re
import sys
import tomllib
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
PLATFORMS = ["macos-arm64", "linux-x64", "linux-arm64"]
SETTINGS = {"lockfile": True, "lockfile_platforms": PLATFORMS, "locked_verify_provenance": True}

config = tomllib.loads((ROOT / "mise.toml").read_text())
lock = tomllib.loads((ROOT / "mise.lock").read_text())
tools = config.get("tools", {})
locked = lock.get("tools", {})
errors = []

if sorted(config) != ["min_version", "settings", "tool_config", "tools"]:
    errors.append(f"mise.toml ne peut contenir que min_version, tools, settings et tool_config : {sorted(config)}")
if config.get("settings") != SETTINGS:
    errors.append(f"mise.toml doit garder les réglages {SETTINGS}")
if config.get("tool_config") != {"locked": True}:
    errors.append("mise.toml doit garder tool_config.locked = true, et rien d'autre")
if sorted(locked) != sorted(tools):
    errors.append(f"mise.lock verrouille {sorted(locked)}, mise.toml déclare {sorted(tools)}")

for name, version in tools.items():
    if not isinstance(version, str) or not re.fullmatch(r"\d+\.\d+\.\d+", version):
        errors.append(f"{name} : une version exacte, sans option d'outil")
        continue
    entries = locked.get(name, [])
    if len(entries) != 1 or entries[0].get("version") != version:
        errors.append(f"{name} : mise.lock doit verrouiller exactement {version}")
        continue
    for platform in PLATFORMS:
        checksum = entries[0].get(f"platforms.{platform}", {}).get("checksum", "")
        if not re.fullmatch(r"sha256:[0-9a-f]{64}", checksum):
            errors.append(f"{name} : aucune empreinte SHA-256 pour {platform}")

package_manager = json.loads((ROOT / "package.json").read_text()).get("packageManager")
if package_manager != f"bun@{tools.get('bun')}":
    errors.append(f"bun : mise.toml doit suivre packageManager de package.json ({package_manager})")
node_version = (ROOT / ".node-version").read_text().strip()
if not f"{tools.get('node')}.".startswith(f"{node_version}."):
    errors.append(f"node : mise.toml doit suivre .node-version ({node_version})")

for error in errors:
    print(f"::error::{error}")
sys.exit(1 if errors else 0)
