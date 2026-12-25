param(
  [string]$Username,
  [string]$Repo = 'shiguang'
)

$ErrorActionPreference = 'Stop'
Set-Location -LiteralPath $PSScriptRoot

# 没传 -Username 就直接问，省得把尖括号占位符敲进命令里
while ([string]::IsNullOrWhiteSpace($Username) -or $Username.Trim() -eq '<你的用户名>') {
  $Username = Read-Host '请输入你的 GitHub 用户名（只填用户名，不要带 <>、空格或网址）'
}
$Username = $Username.Trim().Trim('<', '>').Trim()
# 兼容直接粘贴 https://github.com/xxx 的情况
if ($Username -match 'github\.com/([^/]+)') { $Username = $Matches[1] }

$remote = "https://github.com/$Username/$Repo.git"

$existing = git remote 2>$null
if ($existing -contains 'origin') {
  git remote set-url origin $remote
} else {
  git remote add origin $remote
}

git push -u origin main
if ($LASTEXITCODE -ne 0) {
  Write-Host "推送失败：请先在 GitHub 创建仓库 $Username/$Repo，并确认本机已登录 GitHub。" -ForegroundColor Yellow
  exit 1
}

$pages = "https://github.com/$Username/$Repo/settings/pages"
Write-Host ""
Write-Host "已推送成功！仓库地址：https://github.com/$Username/$Repo" -ForegroundColor Green
Write-Host "接下来打开：$pages" -ForegroundColor Green
Write-Host "Source 选 Deploy from a branch，Branch 选 main，目录选 / (root)，点 Save。" -ForegroundColor Green
Start-Process $pages
