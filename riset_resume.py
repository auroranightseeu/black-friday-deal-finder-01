import os
import subprocess
import sys

sys.path.insert(0, "/opt/muse/skills/custom-connector-setup/bin")
from dynamic_credentials import dynamic_credential_entry


def main():
    prompt_path = sys.argv[1] if len(sys.argv) > 1 else "/home/hatch/workspace/make-fun/black-friday/RISET_LANJUTAN_PROMPT.txt"
    session_id = "8f3e2593-8bd9-4ddb-9aa1-6341e961d1a4"
    with open(prompt_path, "r", encoding="utf-8") as f:
        prompt = f.read()
    entry = dynamic_credential_entry("custom.100milionseek")
    surrogate = str(entry["surrogate"]).strip()
    env = os.environ.copy()
    env["OPENAI_BASE_URL"] = "https://100milionseek.top/v1"
    env["OPENAI_MODEL"] = "deepseek-v4.1-flash-free"
    env["OPENAI_API_KEY"] = surrogate
    # Jangan print surrogate / env. Hanya jalankan qwen dan tampilkan outputnya.
    result = subprocess.run(
        ["qwen", "--resume", session_id, "-p", prompt, "-y"],
        env=env,
        cwd="/home/hatch/workspace/make-fun/black-friday",
        capture_output=True,
        text=True,
        timeout=600,
    )
    print(result.stdout)
    print("STDERR-TAIL:")
    print(result.stderr[-2000:])
    print(f"EXIT:{result.returncode}")


if __name__ == "__main__":
    main()
