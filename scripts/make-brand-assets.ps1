# Generates the brand images used by the site: Open Graph / Twitter cards (1200x630),
# the Apple touch icon (180x180), manifest icons (192 and 512) and a multi-size favicon.ico.
# Colours come from public/assets/styles.css (background #0b1017, text #e9edf2, accents per section).
# Run from anywhere:  powershell -ExecutionPolicy Bypass -File scripts/make-brand-assets.ps1
[CmdletBinding()]
param([string]$Root = '')

if (-not $Root) { $Root = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path) }

Add-Type -AssemblyName System.Drawing

$public = Join-Path $Root 'public'
$ogDir = Join-Path $public 'assets\og'
$iconDir = Join-Path $public 'assets\icons'
New-Item -ItemType Directory -Force -Path $ogDir, $iconDir | Out-Null

function Get-Color([string]$hex) { [System.Drawing.ColorTranslator]::FromHtml($hex) }
function Get-Brush([string]$hex) { New-Object System.Drawing.SolidBrush (Get-Color $hex) }
function Get-Font([float]$size, [System.Drawing.FontStyle]$style = [System.Drawing.FontStyle]::Bold) {
  New-Object System.Drawing.Font 'Segoe UI', $size, $style, ([System.Drawing.GraphicsUnit]::Pixel)
}
function Set-Quality($g) {
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
  $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
}

# Social card: dark gradient, accent rule, name, tagline, section kicker and detail line.
function New-SocialCard([string]$path, [string]$kicker, [string]$detail, [string]$accentHex) {
  $bmp = New-Object System.Drawing.Bitmap 1200, 630
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  Set-Quality $g
  $rect = New-Object System.Drawing.Rectangle 0, 0, 1200, 630
  $bg = New-Object System.Drawing.Drawing2D.LinearGradientBrush $rect, (Get-Color '#0b1017'), (Get-Color '#17212d'), 35.0
  $g.FillRectangle($bg, $rect)
  $accent = Get-Brush $accentHex
  $g.FillRectangle($accent, 96, 120, 8, 390)
  $gt = [System.Drawing.StringFormat]::GenericTypographic
  $g.DrawString($kicker, (Get-Font 28), $accent, [single]132, [single]124, $gt)
  $g.DrawString('Jaeger Stratton', (Get-Font 96), (Get-Brush '#e9edf2'), [single]130, [single]166, $gt)
  $g.DrawString('IT technician, PC hardware and developer', (Get-Font 40 ([System.Drawing.FontStyle]::Regular)), (Get-Brush '#c3ccd6'), [single]132, [single]300, $gt)
  $g.DrawString($detail, (Get-Font 30 ([System.Drawing.FontStyle]::Regular)), $accent, [single]132, [single]370, $gt)
  $g.DrawString('jaegergrs.com', (Get-Font 28), (Get-Brush '#a9b3bf'), [single]132, [single]530, $gt)
  $bmp.Save($path, [System.Drawing.Imaging.ImageFormat]::Png)
  $g.Dispose(); $bmp.Dispose()
}

# Square mark: "J" in the text colour and a full stop in the accent. Solid background, so it is safe for iOS.
function New-Mark([int]$size, [string]$accentHex = '#5fd1c0') {
  $bmp = New-Object System.Drawing.Bitmap $size, $size
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  Set-Quality $g
  $g.Clear((Get-Color '#0b1017'))
  $gt = [System.Drawing.StringFormat]::GenericTypographic
  $font = Get-Font ([float]($size * 0.62))
  $wJ = $g.MeasureString('J', $font, (New-Object System.Drawing.SizeF 1000, 1000), $gt).Width
  $wDot = $g.MeasureString('.', $font, (New-Object System.Drawing.SizeF 1000, 1000), $gt).Width
  $x = ($size - ($wJ + $wDot)) / 2
  $y = ($size - $font.Height) / 2
  $g.DrawString('J', $font, (Get-Brush '#e9edf2'), [single]$x, [single]$y, $gt)
  $g.DrawString('.', $font, (Get-Brush $accentHex), [single]($x + $wJ), [single]$y, $gt)
  $g.Dispose()
  return $bmp
}

# Multi-size ICO whose entries are PNG payloads (valid for Windows Vista and later).
function Save-Ico([string]$path, [int[]]$sizes) {
  $payloads = @()
  foreach ($s in $sizes) {
    $bmp = New-Mark $s
    $ms = New-Object System.IO.MemoryStream
    $bmp.Save($ms, [System.Drawing.Imaging.ImageFormat]::Png)
    $payloads += , $ms.ToArray()
    $bmp.Dispose()
  }
  $out = New-Object System.IO.MemoryStream
  $w = New-Object System.IO.BinaryWriter $out
  $w.Write([uint16]0); $w.Write([uint16]1); $w.Write([uint16]$sizes.Count)
  $offset = 6 + 16 * $sizes.Count
  for ($i = 0; $i -lt $sizes.Count; $i++) {
    $dim = if ($sizes[$i] -ge 256) { 0 } else { $sizes[$i] }
    $w.Write([byte]$dim); $w.Write([byte]$dim); $w.Write([byte]0); $w.Write([byte]0)
    $w.Write([uint16]1); $w.Write([uint16]32)
    $w.Write([uint32]$payloads[$i].Length); $w.Write([uint32]$offset)
    $offset += $payloads[$i].Length
  }
  foreach ($p in $payloads) { $w.Write($p) }
  $w.Flush()
  [System.IO.File]::WriteAllBytes($path, $out.ToArray())
  $w.Dispose(); $out.Dispose()
}

$cards = @(
  @{ File = 'og-default.png';  Kicker = 'PORTFOLIO';     Detail = 'PC building, Windows support and software, with honest statuses.';   Accent = '#5fd1c0' },
  @{ File = 'og-projects.png'; Kicker = 'PROJECTS';      Detail = 'Case studies, each with a status and the evidence behind it.';        Accent = '#5fd1c0' },
  @{ File = 'og-expertise.png'; Kicker = 'EXPERTISE';    Detail = 'Skills by area, each linked to the project that shows it.';          Accent = '#7fb0ff' },
  @{ File = 'og-about.png';    Kicker = 'ABOUT';         Detail = 'A UK-based PC builder, troubleshooter and developer.';                Accent = '#5fd1c0' },
  @{ File = 'og-contact.png';  Kicker = 'CONTACT';       Detail = 'Get in touch about hardware, IT support or software.';                Accent = '#5fd1c0' },
  @{ File = 'og-rig-api.png';  Kicker = 'PROJECT · RIG API'; Detail = 'Live PC specs for a website, from a Windows agent and a Worker.';  Accent = '#e8c468' }
)
foreach ($c in $cards) {
  New-SocialCard (Join-Path $ogDir $c.File) $c.Kicker $c.Detail $c.Accent
  Write-Output "wrote assets/og/$($c.File)"
}

$apple = New-Mark 180
$apple.Save((Join-Path $public 'apple-touch-icon.png'), [System.Drawing.Imaging.ImageFormat]::Png); $apple.Dispose()
Write-Output 'wrote apple-touch-icon.png (180x180)'
foreach ($s in 192, 512) {
  $m = New-Mark $s
  $m.Save((Join-Path $iconDir "icon-$s.png"), [System.Drawing.Imaging.ImageFormat]::Png); $m.Dispose()
  Write-Output "wrote assets/icons/icon-$s.png"
}
Save-Ico (Join-Path $public 'favicon.ico') @(16, 32, 48)
Write-Output 'wrote favicon.ico (16, 32, 48)'
