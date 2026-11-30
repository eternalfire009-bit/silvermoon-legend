param([string]$FrameRoot,[string[]]$Ids)
$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Drawing
$repo=[IO.Path]::GetFullPath((Join-Path $PSScriptRoot '../../..'))
if(!$FrameRoot){$FrameRoot=Join-Path ([IO.Path]::GetTempPath()) ('silvermoon-gif-'+(Split-Path $PSScriptRoot -Leaf))}
$entries=@(Get-Content "$PSScriptRoot/animation-manifest.json" -Raw|ConvertFrom-Json)
if($Ids){$entries=@($entries|Where-Object id -in $Ids)}
$font=[System.Drawing.Font]::new('Consolas',9)
New-Item -ItemType Directory -Force -Path "$PSScriptRoot/animations",$FrameRoot|Out-Null
foreach($e in $entries){
 $dir=Join-Path $FrameRoot $e.id;New-Item -ItemType Directory -Force -Path $dir|Out-Null
 $src=[System.Drawing.Bitmap]::new("$repo/public/assets/$($e.file)")
 $cw=[int]$e.cell[0];$ch=[int]$e.cell[1];$number=0
 for($row=0;$row -lt $e.directions;$row++){
  for($frame=0;$frame -lt $e.frames;$frame++){
   $canvas=[System.Drawing.Bitmap]::new(384,300);$g=[System.Drawing.Graphics]::FromImage($canvas)
   $g.Clear([System.Drawing.Color]::FromArgb(27,38,48));$g.FillRectangle([System.Drawing.Brushes]::WhiteSmoke,128,24,256,270)
   $g.DrawString("$($e.id) d:$row f:$frame",$font,[System.Drawing.Brushes]::White,3,3)
   $cell=[System.Drawing.Rectangle]::new($frame*$cw,$row*$ch,$cw,$ch)
   if($null -ne $e.atlasFirstFrame){$index=$e.atlasFirstFrame+$row*$e.frames+$frame;$cell=[System.Drawing.Rectangle]::new(($index%$e.atlasColumns)*$cw,[int][Math]::Floor($index/$e.atlasColumns)*$ch,$cw,$ch)}
   foreach($sz in @(120,240)){
    $scale=[Math]::Min($sz/[double]$cw,$sz/[double]$ch);$dw=[int]($cw*$scale);$dh=[int]($ch*$scale)
    $dx=if($sz -eq 120){[int]((128-$dw)/2)}else{128+[int]((256-$dw)/2)}
    $dy=270-$dh
    $g.DrawImage($src,[System.Drawing.Rectangle]::new($dx,$dy,$dw,$dh),$cell,[System.Drawing.GraphicsUnit]::Pixel)
   }
   $canvas.Save((Join-Path $dir ($number.ToString('000')+'.gif')),[System.Drawing.Imaging.ImageFormat]::Gif)
   $g.Dispose();$canvas.Dispose();$number++
  }
 }
 $src.Dispose()
}
$font.Dispose()
node "$PSScriptRoot/assemble-gifs.mjs" $FrameRoot "$PSScriptRoot/animations"
if($LASTEXITCODE -ne 0){throw 'GIF assembly failed'}

