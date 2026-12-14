$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Drawing
$repo=[IO.Path]::GetFullPath((Join-Path $PSScriptRoot '../../..'))
$entries=@(Get-Content "$PSScriptRoot/manifest.json" -Raw|ConvertFrom-Json|Where-Object category -eq 'terrain')
$font=[System.Drawing.Font]::new('Consolas',10)
New-Item -ItemType Directory -Force -Path "$PSScriptRoot/terrain"|Out-Null
foreach($e in $entries){
 $src=[System.Drawing.Bitmap]::new("$repo/public/assets/$($e.file)")
 $out=[System.Drawing.Bitmap]::new(1024,1064);$g=[System.Drawing.Graphics]::FromImage($out)
 $g.Clear([System.Drawing.Color]::FromArgb(27,38,48))
 for($v=0;$v -lt 4;$v++){
  $ox=($v%2)*512;$oy=[int][Math]::Floor($v/2)*532
  $g.DrawString("$($e.id) variant $v - 2x2 repeat",$font,[System.Drawing.Brushes]::White,$ox+2,$oy+2)
  for($y=0;$y -lt 2;$y++){for($x=0;$x -lt 2;$x++){
   $g.DrawImage($src,[System.Drawing.Rectangle]::new($ox+$x*256,$oy+20+$y*256,256,256),[System.Drawing.Rectangle]::new($v*256,0,256,256),[System.Drawing.GraphicsUnit]::Pixel)
  }}
 }
 $out.Save("$PSScriptRoot/terrain/$($e.id).png",[System.Drawing.Imaging.ImageFormat]::Png)
 $g.Dispose();$src.Dispose();$out.Dispose()
}
$font.Dispose()
Write-Output "Terrain repeat proofs: $($entries.Count)"
