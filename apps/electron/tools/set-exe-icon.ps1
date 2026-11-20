param([Parameter(Mandatory=$true)][string]$Executable,[Parameter(Mandatory=$true)][string]$Icon)
$ErrorActionPreference='Stop'
if(-not ('MradIconResources' -as [type])){Add-Type -TypeDefinition @'
using System;
using System.IO;
using System.Collections.Generic;
using System.Runtime.InteropServices;
using System.ComponentModel;
public static class MradIconResources {
 delegate bool Names(IntPtr h,IntPtr t,IntPtr n,IntPtr p);
 delegate bool Languages(IntPtr h,IntPtr t,IntPtr n,ushort l,IntPtr p);
 [DllImport("kernel32.dll",CharSet=CharSet.Unicode,SetLastError=true)]static extern IntPtr LoadLibraryEx(string f,IntPtr z,uint flags);
 [DllImport("kernel32.dll")]static extern bool FreeLibrary(IntPtr h);
 [DllImport("kernel32.dll",CharSet=CharSet.Unicode,SetLastError=true)]static extern bool EnumResourceNames(IntPtr h,IntPtr t,Names c,IntPtr p);
 [DllImport("kernel32.dll",CharSet=CharSet.Unicode,SetLastError=true)]static extern bool EnumResourceLanguages(IntPtr h,IntPtr t,IntPtr n,Languages c,IntPtr p);
 [DllImport("kernel32.dll",CharSet=CharSet.Unicode,SetLastError=true)]static extern IntPtr BeginUpdateResource(string f,bool delete);
 [DllImport("kernel32.dll",CharSet=CharSet.Unicode,SetLastError=true)]static extern bool UpdateResource(IntPtr h,IntPtr t,IntPtr n,ushort lang,byte[] data,uint size);
 [DllImport("kernel32.dll",SetLastError=true)]static extern bool EndUpdateResource(IntPtr h,bool discard);
 class Group {public string Name;public ushort Id;public bool Ordinal;public List<ushort> Langs=new List<ushort>();}
 static void Write(IntPtr handle,int type,IntPtr name,ushort lang,byte[] data){if(!UpdateResource(handle,(IntPtr)type,name,lang,data,(uint)data.Length))throw new Win32Exception();}
 public static int Set(string file,string icon){
  byte[] ico=File.ReadAllBytes(icon);int count=BitConverter.ToUInt16(ico,4);
  if(ico.Length<6||BitConverter.ToUInt16(ico,2)!=1||count<1||count>256)throw new Exception("Invalid ICO");
  var groups=new List<Group>();int maximum=0;
  IntPtr library=LoadLibraryEx(file,IntPtr.Zero,0x22);if(library==IntPtr.Zero)throw new Win32Exception();
  try {
   EnumResourceNames(library,(IntPtr)3,(h,t,n,p)=>{if(((ulong)n.ToInt64()>>16)==0)maximum=Math.Max(maximum,n.ToInt32());return true;},IntPtr.Zero);
   EnumResourceNames(library,(IntPtr)14,(h,t,n,p)=>{
    var group=new Group();group.Ordinal=((ulong)n.ToInt64()>>16)==0;
    if(group.Ordinal)group.Id=(ushort)n.ToInt32();else group.Name=Marshal.PtrToStringUni(n);
    EnumResourceLanguages(h,t,n,(hh,tt,nn,lang,pp)=>{group.Langs.Add(lang);return true;},IntPtr.Zero);
    if(group.Langs.Count==0)group.Langs.Add(1033);groups.Add(group);return true;
   },IntPtr.Zero);
  }finally{FreeLibrary(library);}
  if(groups.Count==0)groups.Add(new Group{Ordinal=true,Id=1,Langs=new List<ushort>{1033}});
  if(maximum+count>65535)throw new Exception("Icon resource ID limit");
  byte[] directory=new byte[6+14*count];Buffer.BlockCopy(ico,0,directory,0,6);
  var images=new List<byte[]>();
  for(int i=0;i<count;i++){
   int offset=6+16*i;uint size=BitConverter.ToUInt32(ico,offset+8),position=BitConverter.ToUInt32(ico,offset+12);
   if((ulong)position+size>(ulong)ico.Length)throw new Exception("Truncated ICO");
   byte[] image=new byte[size];Buffer.BlockCopy(ico,(int)position,image,0,(int)size);images.Add(image);
   Buffer.BlockCopy(ico,offset,directory,6+14*i,12);
   Buffer.BlockCopy(BitConverter.GetBytes((ushort)(maximum+1+i)),0,directory,6+14*i+12,2);
  }
  IntPtr update=BeginUpdateResource(file,false);if(update==IntPtr.Zero)throw new Win32Exception();
  try {
   var languages=new HashSet<ushort>();foreach(var group in groups)foreach(var lang in group.Langs)languages.Add(lang);
   foreach(var lang in languages)for(int i=0;i<count;i++)Write(update,3,(IntPtr)(maximum+1+i),lang,images[i]);
   foreach(var group in groups){IntPtr name=group.Ordinal?(IntPtr)group.Id:Marshal.StringToHGlobalUni(group.Name);
    try{foreach(var lang in group.Langs)Write(update,14,name,lang,directory);}finally{if(!group.Ordinal)Marshal.FreeHGlobal(name);}
   }
   if(!EndUpdateResource(update,false))throw new Win32Exception();update=IntPtr.Zero;
  }finally{if(update!=IntPtr.Zero)EndUpdateResource(update,true);}
  return groups.Count;
 }
}
'@}
[MradIconResources]::Set((Resolve-Path -LiteralPath $Executable).Path,(Resolve-Path -LiteralPath $Icon).Path)
