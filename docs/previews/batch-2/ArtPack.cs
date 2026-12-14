using System;
using System.Drawing;
using System.Drawing.Drawing2D;
using System.Drawing.Imaging;
using System.Runtime.InteropServices;
public sealed class Pixels {
 public int W,H,Stride; public byte[] Bytes;
 public Pixels(Bitmap b) { W=b.Width;H=b.Height;var d=b.LockBits(new Rectangle(0,0,W,H),ImageLockMode.ReadOnly,PixelFormat.Format32bppArgb);Stride=d.Stride;Bytes=new byte[Stride*H];Marshal.Copy(d.Scan0,Bytes,0,Bytes.Length);b.UnlockBits(d); }
 public byte A(int x,int y){return Bytes[y*Stride+x*4+3];}
 public Rectangle Bounds(Rectangle r){int l=r.Right,t=r.Bottom,rr=-1,bb=-1;for(int y=r.Top;y<r.Bottom;y++)for(int x=r.Left;x<r.Right;x++)if(A(x,y)>8){l=Math.Min(l,x);t=Math.Min(t,y);rr=Math.Max(rr,x);bb=Math.Max(bb,y);}if(rr<0)throw new Exception("Empty frame");return Rectangle.FromLTRB(l,t,rr+1,bb+1);}
 public int Cut(int ideal,int radius,int start,int end,bool vertical){for(int d=0;d<=radius;d++)foreach(int p in new int[]{ideal-d,ideal+d}){if(p<=0||p>=(vertical?W:H)-1)continue;bool clear=true;for(int q=start;q<end;q++)if((vertical?A(p,q):A(q,p))>16){clear=false;break;}if(clear)return p;}return ideal;}
}
public static class ArtPack {
 public static void Pack(string input,string output,int cols,int rows,int w,int h,bool terrain,int outCols,int anchor,int artHeight){
 using(var src=new Bitmap(input)){var px=new Pixels(src);
 if(!terrain && px.A(0,0)>16)throw new Exception("Opaque source corner");
 int count=cols*rows;var bounds=new Rectangle[count];double scale=1000;var ys=new int[rows+1];ys[rows]=src.Height;
 for(int r=1;r<rows;r++)ys[r]=terrain?r*src.Height/rows:px.Cut(r*src.Height/rows,src.Height/rows/5,0,src.Width,false);
 for(int i=0;i<count;i++){int x=i%cols,y=i/cols;
 int l=x==0?0:(terrain?x*src.Width/cols:px.Cut(x*src.Width/cols,src.Width/cols/4,ys[y],ys[y+1],true));
 int rr=x==cols-1?src.Width:(terrain?(x+1)*src.Width/cols:px.Cut((x+1)*src.Width/cols,src.Width/cols/4,ys[y],ys[y+1],true));
 var cell=Rectangle.FromLTRB(l,ys[y],rr,ys[y+1]);if(cell.Width<1||cell.Height<1)throw new Exception("Invalid source grid");
 if(!terrain){int touch=0;for(int sx=cell.Left;sx<cell.Right;sx++){if(px.A(sx,cell.Top)>160)touch++;if(px.A(sx,cell.Bottom-1)>160)touch++;}for(int sy=cell.Top;sy<cell.Bottom;sy++){if(px.A(cell.Left,sy)>160)touch++;if(px.A(cell.Right-1,sy)>160)touch++;}if(touch>0)throw new Exception("Source frame "+i+" touches boundary: "+touch);}
 bounds[i]=terrain?cell:px.Bounds(cell);if(!terrain){double maxW=w==256?208:w-2*Math.Max(2,w/12);scale=Math.Min(scale,Math.Min(maxW/bounds[i].Width,(double)artHeight/bounds[i].Height));}
 }
 using(var dst=new Bitmap(outCols*w,(count/outCols)*h,PixelFormat.Format32bppArgb))using(var g=Graphics.FromImage(dst)){
 g.Clear(Color.Transparent);g.CompositingMode=CompositingMode.SourceCopy;
 for(int i=0;i<count;i++){var b=bounds[i];int x=i%outCols*w,y=i/outCols*h;double dw=terrain?w:b.Width*scale,dh=terrain?h:b.Height*scale;
 using(var cb=new Bitmap(w,h,PixelFormat.Format32bppArgb))using(var cg=Graphics.FromImage(cb))using(var attr=new ImageAttributes()){
 cg.Clear(Color.Transparent);cg.InterpolationMode=InterpolationMode.HighQualityBicubic;cg.PixelOffsetMode=PixelOffsetMode.HighQuality;cg.CompositingMode=CompositingMode.SourceCopy;attr.SetWrapMode(WrapMode.TileFlipXY);
 int dx=terrain?0:(int)Math.Round((w-dw)/2),dy=terrain?0:(int)Math.Round(anchor>=0?anchor-dh:(h-dh)/2);
 cg.DrawImage(src,new Rectangle(dx,dy,(int)Math.Round(dw),(int)Math.Round(dh)),b.X,b.Y,b.Width,b.Height,GraphicsUnit.Pixel,attr);
 int shift=!terrain&&anchor>=0?anchor-new Pixels(cb).Bounds(new Rectangle(0,0,w,h)).Bottom:0;
 g.DrawImageUnscaled(cb,x,y+shift);
 }}
 dst.Save(output,ImageFormat.Png);
 }}}
 public static int[] Check(string path,int cw,int ch){using(var b=new Bitmap(path)){var p=new Pixels(b);int n=0,edge=0,margin=100000,bmin=100000,bmax=0,trans=0;
 for(int r=0;r<b.Height/ch;r++)for(int c=0;c<b.Width/cw;c++){var z=p.Bounds(new Rectangle(c*cw,r*ch,cw,ch));int m=Math.Min(Math.Min(z.Left-c*cw,(c+1)*cw-z.Right),Math.Min(z.Top-r*ch,(r+1)*ch-z.Bottom));margin=Math.Min(margin,m);if(m==0)edge++;bmin=Math.Min(bmin,z.Bottom-r*ch);bmax=Math.Max(bmax,z.Bottom-r*ch);n++;}
 for(int y=0;y<p.H;y++)for(int x=0;x<p.W;x++)if(p.A(x,y)==0)trans++;
 return new int[]{b.Width,b.Height,n,edge,margin,bmin,bmax,trans};
 }}
}
