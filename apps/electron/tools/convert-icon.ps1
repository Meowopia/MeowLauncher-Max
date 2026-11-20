param(
  [Parameter(Mandatory=$true)][string]$Source,
  [Parameter(Mandatory=$true)][string]$Destination
)
$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Drawing
$image=New-Object System.Drawing.Bitmap((Resolve-Path -LiteralPath $Source).Path)
$frames=[System.Collections.Generic.List[byte[]]]::new()
$sizes=@(16,24,32,48,64,128,256)
try {
  foreach($size in $sizes){
    $bitmap=New-Object System.Drawing.Bitmap($size,$size,[System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    $graphics=[System.Drawing.Graphics]::FromImage($bitmap)
    $stream=[System.IO.MemoryStream]::new()
    try {
      $graphics.Clear([System.Drawing.Color]::Transparent)
      $graphics.InterpolationMode=[System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
      $graphics.DrawImage($image,0,0,$size,$size)
      $bitmap.Save($stream,[System.Drawing.Imaging.ImageFormat]::Png)
      $frames.Add($stream.ToArray())
    } finally {$stream.Dispose();$graphics.Dispose();$bitmap.Dispose()}
  }
} finally {$image.Dispose()}
$writer=[System.IO.BinaryWriter]::new([System.IO.File]::Create([System.IO.Path]::GetFullPath($Destination)))
try {
  $writer.Write([uint16]0);$writer.Write([uint16]1);$writer.Write([uint16]$sizes.Count)
  $offset=6+16*$sizes.Count
  for($index=0;$index -lt $sizes.Count;$index++){
    $dimension=if($sizes[$index] -eq 256){0}else{$sizes[$index]}
    $writer.Write([byte]$dimension);$writer.Write([byte]$dimension)
    $writer.Write([byte]0);$writer.Write([byte]0)
    $writer.Write([uint16]1);$writer.Write([uint16]32)
    $writer.Write([uint32]$frames[$index].Length);$writer.Write([uint32]$offset)
    $offset+=$frames[$index].Length
  }
  foreach($frame in $frames){$writer.Write([byte[]]$frame)}
} finally {$writer.Dispose()}
