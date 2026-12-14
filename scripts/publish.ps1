# Build the Hugo site, then commit and push both the source and the generated site.
# Usage: powershell -ExecutionPolicy Bypass -File scripts/publish.ps1 -Message "Add post: my-post"
# (ASCII only: Windows PowerShell 5.1 misreads UTF-8 files without a BOM.)
param([string]$Message = "Update blog posts")

$root = Split-Path -Parent $PSScriptRoot
$public = Join-Path $root "public"

function Assert-Ok([string]$Step) {
    if ($LASTEXITCODE -ne 0) { Write-Host "FAILED: $Step"; exit 1 }
}

# public/ must be its own repo; otherwise git would act on the source repo instead.
if (-not (Test-Path (Join-Path $public ".git"))) {
    Write-Host "FAILED: public/ is not the site repository"; exit 1
}
if ((git -C $root branch --show-current) -ne "source") {
    Write-Host "FAILED: the source repo is not on branch 'source'"; exit 1
}
if ((git -C $public branch --show-current) -ne "master") {
    Write-Host "FAILED: the site repo is not on branch 'master'"; exit 1
}

# Publish files byte for byte. Pages carry checksums of their scripts, and browsers block
# a script whose line endings git has converted.
git -C $public config core.autocrlf false
Assert-Ok "git config"

# Build first, so a broken post stops here and nothing is pushed.
hugo --source $root
Assert-Ok "hugo build"

# Only posts, images and the home page data are committed; other source changes are left alone.
$targets = @(
    @{ Dir = $root;   Branch = "source"; Paths = @("content", "static", "data") },
    @{ Dir = $public; Branch = "master"; Paths = @(".") }
)
foreach ($t in $targets) {
    $paths = @($t.Paths | Where-Object { Test-Path (Join-Path $t.Dir $_) })
    git -C $t.Dir -c core.safecrlf=false add -A -- $paths
    Assert-Ok "git add ($($t.Branch))"
    git -C $t.Dir diff --cached --quiet
    if ($LASTEXITCODE -ne 0) {
        git -C $t.Dir commit -q -m $Message
        Assert-Ok "git commit ($($t.Branch))"
    }
    git -C $t.Dir push origin $t.Branch
    Assert-Ok "git push ($($t.Branch))"
}
Write-Host "PUBLISHED. GitHub Pages usually updates within a minute or two."
