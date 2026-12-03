using System;using System.Drawing;using System.Drawing.Imaging;
public static class TileEdges {
 static int Clamp(double v){return Math.Max(0,Math.Min(255,(int)Math.Round(v)));}
 static int Channel(Color c,int k){return k==0?c.R:k==1?c.G:c.B;}
 public static void Harmonize(string input,string output){using(var src=new Bitmap(input))using(var dst=src.Clone(new Rectangle(0,0,src.Width,src.Height),PixelFormat.Format32bppArgb)){
 int c=256,n=4,w=6;var target=new double[c,3];
 for(int y=0;y<c;y++)for(int k=0;k<3;k++){double sum=0;for(int v=0;v<n;v++)sum+=Channel(src.GetPixel(v*c,y),k)+Channel(src.GetPixel(v*c+c-1,y),k);target[y,k]=Math.Round(sum/(2*n));}
 for(int v=0;v<n;v++)for(int y=0;y<c;y++)for(int x=0;x<w;x++){double weight=(1+Math.Cos(Math.PI*x/w))/2;
 for(int side=0;side<2;side++){int px=v*c+(side==0?x:c-1-x),edge=v*c+(side==0?0:c-1);var a=src.GetPixel(px,y);var b=src.GetPixel(edge,y);int[] rgb=new int[3];for(int k=0;k<3;k++)rgb[k]=Clamp(Channel(a,k)+(target[y,k]-Channel(b,k))*weight);dst.SetPixel(px,y,Color.FromArgb(255,rgb[0],rgb[1],rgb[2]));}}
 using(var mid=dst.Clone(new Rectangle(0,0,dst.Width,dst.Height),PixelFormat.Format32bppArgb)){
 for(int x=0;x<c;x++)for(int k=0;k<3;k++){double sum=0;for(int v=0;v<n;v++)sum+=Channel(mid.GetPixel(v*c+x,0),k)+Channel(mid.GetPixel(v*c+x,c-1),k);target[x,k]=Math.Round(sum/(2*n));}
 for(int v=0;v<n;v++)for(int x=0;x<c;x++)for(int y=0;y<w;y++){double weight=(1+Math.Cos(Math.PI*y/w))/2;
 for(int side=0;side<2;side++){int py=side==0?y:c-1-y,edge=side==0?0:c-1;var a=mid.GetPixel(v*c+x,py);var b=mid.GetPixel(v*c+x,edge);int[] rgb=new int[3];for(int k=0;k<3;k++)rgb[k]=Clamp(Channel(a,k)+(target[x,k]-Channel(b,k))*weight);dst.SetPixel(v*c+x,py,Color.FromArgb(255,rgb[0],rgb[1],rgb[2]));}}}
 dst.Save(output,ImageFormat.Png);
 }}
}