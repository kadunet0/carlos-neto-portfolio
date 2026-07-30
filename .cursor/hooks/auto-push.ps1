# Auto commit + push when the Cursor agent finishes a task successfully.
$ErrorActionPreference = "Continue"

function Write-HookJson([string]$json) {
  [Console]::Out.Write($json)
}

try {
  $raw = [Console]::In.ReadToEnd()
  $payload = $null
  if ($raw) {
    try { $payload = $raw | ConvertFrom-Json } catch { $payload = $null }
  }

  # Only sync on successful completion (skip abort/error).
  if ($payload -and $payload.status -and $payload.status -ne "completed") {
    Write-HookJson "{}"
    exit 0
  }

  Push-Location $PSScriptRoot\..\..
  try {
    git rev-parse --is-inside-work-tree 2>$null | Out-Null
    if ($LASTEXITCODE -ne 0) {
      Write-HookJson "{}"
      exit 0
    }

    git add -A 2>$null | Out-Null

    $changes = git status --porcelain
    if (-not $changes) {
      Write-HookJson "{}"
      exit 0
    }

    $files = @(
      $changes -split "`n" |
        Where-Object { $_.Trim() } |
        ForEach-Object { ($_ -replace '^.{3}', '').Trim() } |
        Select-Object -First 5
    )
    $summary = if ($files.Count -gt 0) { ($files -join ", ") } else { "project files" }
    $message = "Auto-sync: update $summary"

    git commit -m $message 2>&1 | Out-Null
    if ($LASTEXITCODE -ne 0) {
      [Console]::Error.WriteLine("[auto-push] commit failed")
      Write-HookJson "{}"
      exit 0
    }

    git push origin HEAD 2>&1 | Out-Null
    if ($LASTEXITCODE -ne 0) {
      [Console]::Error.WriteLine("[auto-push] push failed")
      Write-HookJson "{}"
      exit 0
    }

    [Console]::Error.WriteLine("[auto-push] synced to GitHub")
  }
  finally {
    Pop-Location
  }
}
catch {
  [Console]::Error.WriteLine("[auto-push] $($_.Exception.Message)")
}

Write-HookJson "{}"
exit 0
