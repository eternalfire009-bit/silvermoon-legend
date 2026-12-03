$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Drawing
$repo=[IO.Path]::GetFullPath((Join-Path $PSScriptRoot '../../..'))
$inputManifest=if(Test-Path "$PSScriptRoot/animation-manifest.json"){"$PSScriptRoot/animation-manifest.json"}else{"$PSScriptRoot/manifest.json"}
$entries=Get-Content $inputManifest -Raw | ConvertFrom-Json
$font=[System.Drawing.Font]::new('Consolas',10)
foreach($e in ($entries | Where-Object { $_.file -match '^(characters|monsters|npcs)/' })){
 $dir=Join-Path $PSScriptRoot ('gif-frames/'+$e.id)
 New-Item -ItemType Directory -Force -Path $dir | Out-Null
 $src=[System.Drawing.Bitmap]::new((Join-Path $repo ('public/assets/'+$e.file)))
 $number=0
 for($row=0;$row -lt $e.directions;$row++){
  for($frame=0;$frame -lt $e.frames;$frame++){
   $canvas=[System.Drawing.Bitmap]::new(384,300)
   $g=[System.Drawing.Graphics]::FromImage($canvas)
   $g.Clear([System.Drawing.Color]::FromArgb(27,44,55))
   $g.FillRectangle([System.Drawing.Brushes]::WhiteSmoke,128,24,256,256)
   $g.DrawString("$($e.id) row:$row frame:$frame",$font,[System.Drawing.Brushes]::White,4,4)
   $cell=[System.Drawing.Rectangle]::new($frame*$e.cell[0],$row*$e.cell[1],$e.cell[0],$e.cell[1])
   if($null -ne $e.atlasFirstFrame){$index=$e.atlasFirstFrame+$row*$e.frames+$frame;$cell=[System.Drawing.Rectangle]::new(($index%$e.atlasColumns)*256,[int][Math]::Floor($index/$e.atlasColumns)*256,256,256)}
   if($e.cell[0] -eq 256){
    $g.DrawImage($src,[System.Drawing.Rectangle]::new(0,142,128,128),$cell,[System.Drawing.GraphicsUnit]::Pixel)
    $g.DrawImage($src,[System.Drawing.Rectangle]::new(128,34,256,256),$cell,[System.Drawing.GraphicsUnit]::Pixel)
   }else{
    $g.DrawImage($src,[System.Drawing.Rectangle]::new(12,150,110,106),$cell,[System.Drawing.GraphicsUnit]::Pixel)
    $g.DrawImage($src,[System.Drawing.Rectangle]::new(140,44,220,212),$cell,[System.Drawing.GraphicsUnit]::Pixel)
   }
   $g.DrawLine([System.Drawing.Pens]::DarkCyan,0,250,384,250)
   $canvas.Save((Join-Path $dir ($number.ToString('000')+'.gif')),[System.Drawing.Imaging.ImageFormat]::Gif)
   $g.Dispose();$canvas.Dispose();$number++
  }
 }
 $src.Dispose()
}
$font.Dispose()
node "$PSScriptRoot/assemble-gifs.mjs"
