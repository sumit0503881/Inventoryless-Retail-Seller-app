/**
 * Post-install script to set up ngrok v3 compatibility.
 *
 * The bundled @expo/ngrok-bin ships ngrok v2.3.x which can no longer connect
 * to ngrok servers due to expired TLS certificates. This script replaces it
 * with the system-installed ngrok v3 binary (installed via `npm install -g ngrok`
 * or `npx ngrok`). It also ensures ~/.expo/ngrok.yml has the version field
 * required by ngrok v3.
 */

const { execSync } = require("child_process");
const fs = require("fs");
const path = require("path");
const os = require("os");

const EXPO_NGROK_YML = path.join(os.homedir(), ".expo", "ngrok.yml");
const EXPO_AUTH_TOKEN = "5W1bR67GNbWcXqmxZzBG1_56GezNeaX6sSRvn8npeQ8";

function findNgrokV3Binary() {
  // Try npx cache first
  try {
    const npmCache = path.join(os.homedir(), ".npm", "_npx");
    if (fs.existsSync(npmCache)) {
      const dirs = fs.readdirSync(npmCache);
      for (const dir of dirs) {
        const candidate = path.join(
          npmCache,
          dir,
          "node_modules",
          "ngrok",
          "bin",
          "ngrok"
        );
        if (fs.existsSync(candidate)) {
          const version = execSync(`"${candidate}" version 2>/dev/null`)
            .toString()
            .trim();
          if (version.includes("3.")) return candidate;
        }
      }
    }
  } catch (_) {}

  // Try global ngrok
  try {
    const globalRoot = execSync("npm root -g").toString().trim();
    const candidate = path.join(
      globalRoot,
      "@expo",
      "ngrok",
      "node_modules",
      "@expo",
      `ngrok-bin-${process.platform}-${process.arch}`,
      "ngrok"
    );
    if (fs.existsSync(candidate)) return candidate;
  } catch (_) {}

  // Try which ngrok
  try {
    const bin = execSync("which ngrok 2>/dev/null").toString().trim();
    if (bin) return bin;
  } catch (_) {}

  return null;
}

function setupNgrokBinary() {
  const platform = process.platform;
  const arch = process.arch;
  const bundledBinDir = path.join(
    __dirname,
    "..",
    "node_modules",
    "@expo",
    `ngrok-bin-${platform}-${arch}`
  );
  const bundledBin = path.join(
    bundledBinDir,
    platform === "win32" ? "ngrok.exe" : "ngrok"
  );

  if (!fs.existsSync(bundledBinDir)) {
    console.log(
      `[ngrok-setup] No bundled ngrok binary for ${platform}-${arch}, skipping.`
    );
    return;
  }

  // Check if bundled binary is already v3
  try {
    const version = execSync(`"${bundledBin}" version 2>/dev/null`)
      .toString()
      .trim();
    if (version.includes("3.")) {
      console.log(`[ngrok-setup] Bundled ngrok is already ${version}, OK.`);
      return;
    }
    console.log(
      `[ngrok-setup] Bundled ngrok is ${version} (v2 - TLS certs expired).`
    );
  } catch (_) {
    console.log("[ngrok-setup] Could not detect bundled ngrok version.");
  }

  // Find a v3 binary to use
  const v3bin = findNgrokV3Binary();
  if (!v3bin) {
    console.log(
      "[ngrok-setup] No ngrok v3 binary found. Install it with: npx ngrok version"
    );
    console.log(
      "[ngrok-setup] Tunnel mode (--tunnel) will not work until ngrok v3 is available."
    );
    return;
  }

  // Replace the bundled binary
  try {
    fs.copyFileSync(v3bin, bundledBin);
    fs.chmodSync(bundledBin, 0o755);
    const newVersion = execSync(`"${bundledBin}" version 2>/dev/null`)
      .toString()
      .trim();
    console.log(`[ngrok-setup] Replaced bundled ngrok with ${newVersion}.`);
  } catch (err) {
    console.log(`[ngrok-setup] Failed to replace binary: ${err.message}`);
    return;
  }
}

function setupNgrokConfig() {
  const expoDir = path.dirname(EXPO_NGROK_YML);
  if (!fs.existsSync(expoDir)) {
    fs.mkdirSync(expoDir, { recursive: true });
  }

  const content = `version: "2"\nauthtoken: ${EXPO_AUTH_TOKEN}\n`;

  if (fs.existsSync(EXPO_NGROK_YML)) {
    const existing = fs.readFileSync(EXPO_NGROK_YML, "utf8");
    if (!existing.includes("version:")) {
      // Add version field for v3 compat
      fs.writeFileSync(EXPO_NGROK_YML, content);
      console.log("[ngrok-setup] Updated ~/.expo/ngrok.yml with version field.");
    }
  } else {
    fs.writeFileSync(EXPO_NGROK_YML, content);
    console.log("[ngrok-setup] Created ~/.expo/ngrok.yml.");
  }

  // Move system ngrok config out of the way if it conflicts
  const systemConfig = path.join(
    os.homedir(),
    "Library",
    "Application Support",
    "ngrok",
    "ngrok.yml"
  );
  if (fs.existsSync(systemConfig)) {
    const sysContent = fs.readFileSync(systemConfig, "utf8");
    if (
      sysContent.includes("authtoken") &&
      !sysContent.includes(EXPO_AUTH_TOKEN)
    ) {
      const backup = systemConfig + ".bak";
      if (!fs.existsSync(backup)) {
        fs.renameSync(systemConfig, backup);
        console.log(
          "[ngrok-setup] Backed up system ngrok config (conflicting authtoken)."
        );
      }
    }
  }
}

console.log("[ngrok-setup] Setting up ngrok v3 compatibility...");
setupNgrokBinary();
setupNgrokConfig();
console.log("[ngrok-setup] Done.");
