$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Drawing
$repo=[IO.Path]::GetFullPath((Join-Path $PSScriptRoot '../../..'))
$entries=Get-Content "$PSScriptRoot/animation-manifest.json" -Raw | ConvertFrom-Json
New-Item -ItemType Directory -Force -Path "$PSScriptRoot/storyboards" | Out-Null
$font=[System.Drawing.Font]::new('Consolas',9)
foreach($e in ($entries | Where-Object id -in @('char_mage_walk','char_mage_attack','char_knight_walk','char_elf_walk','mon_grey_wolf_walk','mon_grey_wolf_attack'))){
 $src=[System.Drawing.Bitmap]::new((Join-Path $repo ('public/assets/'+$e.file)))
 $out=[System.Drawing.Bitmap]::new([int]($e.frames*128),600)
 $g=[System.Drawing.Graphics]::FromImage($out);$g.Clear([System.Drawing.Color]::FromArgb(24,35,44))
 for($d=0;$d -lt 4;$d++){for($f=0;$f -lt $e.frames;$f++){
  $cell=[System.Drawing.Rectangle]::new($f*256,$d*256,256,256)
  if($null-ne$e.atlasFirstFrame){$i=$e.atlasFirstFrame+$d*$e.frames+$f;$cell=[System.Drawing.Rectangle]::new(($i%8)*256,[int][Math]::Floor($i/8)*256,256,256)}
  $g.DrawImage($src,[System.Drawing.Rectangle]::new($f*128,$d*150,128,128),$cell,[System.Drawing.GraphicsUnit]::Pixel)
  $g.DrawString("$(@('S','E','N','W')[$d]) / $f",$font,[System.Drawing.Brushes]::White,$f*128+4,$d*150+130)
 }}
 $out.Save("$PSScriptRoot/storyboards/$($e.id).png",[System.Drawing.Imaging.ImageFormat]::Png)
 $g.Dispose();$out.Dispose();$src.Dispose()
}
$font.Dispose()
