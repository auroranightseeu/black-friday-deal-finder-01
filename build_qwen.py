import os
import subprocess
import sys

sys.path.insert(0, "/opt/muse/skills/custom-connector-setup/bin")
from dynamic_credentials import dynamic_credential_entry


def main():
    # usage: build_qwen.py <prompt_file> [session_id|new] [timeout_sec]
    prompt_path = sys.argv[1]
    session_id = sys.argv[2] if len(sys.argv) > 2 else "new"
    timeout = int(sys.argv[3]) if len(sys.argv) > 3 else 5400
    with open(prompt_path, "r", encoding="utf-8") as f:
        prompt = f.read()
    entry = dynamic_credential_entry("custom.100milionseek")
    surrogate = str(entry["surrogate"]).strip()
    env = os.environ.copy()
    env["OPENAI_BASE_URL"] = "https://100milionseek.top/v1"
    env["OPENAI_MODEL"] = "deepseek-v4.1-flash-free"
    env["OPENAI_API_KEY"] = surrogate
    cmd = ["qwen", "-p", prompt, "-y"]
    if session_id != "new":
        cmd = ["qwen", "--resume", session_id, "-p", prompt, "-y"]
    result = subprocess.run(
        cmd,
        env=env,
        cwd="/home/hatch/workspace/make-fun/black-friday",
        capture_output=True,
        text=True,
        timeout=timeout,
    )
    print(result.stdout)
    print("STDERR-TAIL:")
    print(result.stderr[-3000:])
    print(f"EXIT:{result.returncode}")


if __name__ == "__main__":
    main()
