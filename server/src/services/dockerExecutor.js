import { exec } from "child_process";
import { isRestrictedTerminalMode } from "./terminalMode.js";

export function runInWorkspace(roomId, command, cwd = `/workspace/room-${roomId}`){
  if (isRestrictedTerminalMode()) {
    return Promise.reject(
      new Error("Docker execution is disabled in restricted or production mode")
    );
  }

  return new Promise(
    (resolve, reject) => {
        exec(`docker exec collab-1 bash -c "cd '${cwd}' && ${command}"`,(error, stdout, stderr) => {
            if (error) {
                resolve(stderr || error.message);
                return;
            }
            resolve(stdout);
        });
    });
}