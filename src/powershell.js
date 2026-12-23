/* Generates a paste-able PowerShell script that writes userChrome.css and enables the stylesheet pref. */

function utf16leBase64(text) {
  const bytes = new Uint8Array(text.length * 2);
  for (let i = 0; i < text.length; i++) {
    const code = text.charCodeAt(i);
    bytes[i * 2] = code & 0xff;
    bytes[i * 2 + 1] = (code >> 8) & 0xff;
  }
  let binary = "";
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}

/* Wraps the readable script in a single-line `-EncodedCommand` invocation.
   Multi-line pastes into the PowerShell console can stay stuck in PSReadLine's
   >> continuation editor and never run on Enter; one line always executes. */
export function encodePowerShell(script) {
  return `powershell -NoProfile -ExecutionPolicy Bypass -EncodedCommand ${utf16leBase64(script)}`;
}

export function generatePowerShell(css) {
  const cssBlock = css.endsWith("\n") ? css : css + "\n";
  return `# Firefox Context Menu Editor — deploy script
# Paste into PowerShell and press Enter, then restart Firefox.
$ErrorActionPreference = 'Stop'
$css = @'
${cssBlock}
'@

$fxRoot = Join-Path $env:APPDATA 'Mozilla\\Firefox'
$profiles = New-Object System.Collections.Generic.List[string]
function Add-ProfilePath([string]$rel) {
  if (-not $rel) { return }
  $p = $rel.Trim() -replace '/', '\\'
  if ($p -notmatch '^[A-Za-z]:') { $p = Join-Path $fxRoot $p }
  if ((Test-Path $p) -and (-not $profiles.Contains($p))) { $profiles.Add($p) }
}
$installsIni = Join-Path $fxRoot 'installs.ini'
if (Test-Path $installsIni) {
  foreach ($line in Get-Content $installsIni) {
    if ($line -match '^Default=(.+)$') { Add-ProfilePath $Matches[1] }
  }
}
$prefsIni = Join-Path $fxRoot 'profiles.ini'
if ($profiles.Count -eq 0 -and (Test-Path $prefsIni)) {
  $sections = @{}
  $current = $null
  foreach ($line in Get-Content $prefsIni) {
    if ($line -match '^\\[(.+)\\]$') {
      $current = $Matches[1]
      $sections[$current] = @{}
    } elseif ($current -and $line -match '^([^=]+)=(.*)$') {
      $sections[$current][$Matches[1].Trim()] = $Matches[2].Trim()
    }
  }
  foreach ($name in $sections.Keys) {
    $sec = $sections[$name]
    if ($name -like 'Install*' -and $sec.ContainsKey('Default')) { Add-ProfilePath $sec['Default'] }
  }
  if ($profiles.Count -eq 0) {
    foreach ($name in $sections.Keys) {
      $sec = $sections[$name]
      if ($name -like 'Profile*' -and $sec.ContainsKey('Path') -and $sec['Default'] -eq '1') {
        Add-ProfilePath $sec['Path']
      }
    }
  }
}
if ($profiles.Count -eq 0) {
  Write-Host "No Firefox profile found under: $fxRoot" -ForegroundColor Red
  return
}
$utf8 = New-Object System.Text.UTF8Encoding($false)
foreach ($profile in $profiles) {
  $chrome = Join-Path $profile 'chrome'
  New-Item -ItemType Directory -Force -Path $chrome | Out-Null
  [IO.File]::WriteAllText((Join-Path $chrome 'userChrome.css'), $css, $utf8)
  $userJs = Join-Path $profile 'user.js'
  $existing = ''
  if (Test-Path $userJs) { $existing = [IO.File]::ReadAllText($userJs) }
  if ($existing -notmatch 'toolkit\\.legacyUserProfileCustomizations\\.stylesheets') {
    $sep = if ($existing.Length -gt 0 -and -not $existing.EndsWith("\`n")) { "\`r\`n" } else { '' }
    [IO.File]::AppendAllText($userJs, $sep + 'user_pref("toolkit.legacyUserProfileCustomizations.stylesheets", true);' + "\`r\`n", $utf8)
  }
  Write-Host "Installed userChrome.css -> $profile" -ForegroundColor Green
}
Write-Host 'Done. Restart Firefox to load the new context menu.' -ForegroundColor Cyan
`;
}
