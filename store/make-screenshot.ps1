# GlassTab store screenshot — crop to 1280x800 (CWS requirement)
# Crops the bottom strip (Brave footer + taskbar) from the source capture,
# then center-crops to 16:10 and resizes to exactly 1280x800.
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing

$src = "C:\Users\Omen\.zcode\cli\image-cache\sess_67c3b69d-3036-41b5-9d81-dcbac1ba3191\image-96941dcf74441e33d9b6cb9cf1890d04.png"
$out = "D:\comet-newtab\glasstab\store\screenshot-1.png"

$img = [System.Drawing.Image]::FromFile($src)
"source: $($img.Width)x$($img.Height)"

$cropBottom = 130   # footer bar + taskbar sliver
$regionH = $img.Height - $cropBottom
$regionW = [Math]::Floor($regionH * 1.6)
if ($regionW -gt $img.Width) { $regionW = $img.Width; $regionH = [Math]::Floor($regionW / 1.6) }
$x = [Math]::Floor(($img.Width - $regionW) / 2)
$y = 0
"crop: ${regionW}x${regionH} at ($x,$y)"

$bmp = New-Object System.Drawing.Bitmap(1280, 800)
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$srcRect = New-Object System.Drawing.Rectangle($x, $y, $regionW, $regionH)
$dstRect = New-Object System.Drawing.Rectangle(0, 0, 1280, 800)
$g.DrawImage($img, $dstRect, $srcRect, [System.Drawing.GraphicsUnit]::Pixel)
$g.Dispose()

$bmp.Save($out, [System.Drawing.Imaging.ImageFormat]::Png)
$bmp.Dispose()
$img.Dispose()
"wrote $out"
