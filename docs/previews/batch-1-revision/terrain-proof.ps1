$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Drawing
$repo=[IO.Path]::GetFullPath((Join-Path $PSScriptRoot '../../..'))
$entries=Get-Content "$PSScriptRoot/manifest.json" -Raw | ConvertFrom-Json
New-Item -ItemType Directory -Force -Path "$PSScriptRoot/terrain-proof" | Out-Null
$font=[System.Drawing.Font]::new('Consolas',12)
foreach($e in ($entries | Where-Object file -like 'terrain/*')){
 $src=[System.Drawing.Bitmap]::new((Join-Path $repo ('public/assets/'+$e.file)))
 $out=[System.Drawing.Bitmap]::new(1536,1576);$g=[System.Drawing.Graphics]::FromImage($out)
 $g.Clear([System.Drawing.Color]::FromArgb(30,35,40))
 for($v=0;$v -lt 4;$v++){
  $ox=($v%2)*768;$oy=[int][Math]::Floor($v/2)*788
  $g.DrawString("$($e.id) variant $v repeated 3x3",$font,[System.Drawing.Brushes]::White,$ox+5,$oy+2)
  for($y=0;$y -lt 3;$y++){for($x=0;$x -lt 3;$x++){
   $g.DrawImage($src,[System.Drawing.Rectangle]::new($ox+$x*256,$oy+20+$y*256,256,256),[System.Drawing.Rectangle]::new($v*256,0,256,256),[System.Drawing.GraphicsUnit]::Pixel)
  }}
 }
 $out.Save("$PSScriptRoot/terrain-proof/$($e.id).png",[System.Drawing.Imaging.ImageFormat]::Png)
 $g.Dispose();$out.Dispose();$src.Dispose()
}
$font.Dispose()
