"""Update text links only, preserving original installer artwork and controls."""
from pathlib import Path
import ctypes, io, zipfile, re, hashlib, json

project = Path(__file__).resolve().parents[1]
target = project / 'vendor/mrad-installer-ui/NSIS-UI-Plugin.dll'
k = ctypes.WinDLL('kernel32', use_last_error=True)
for name, args, result in [
    ('LoadLibraryExW', [ctypes.c_wchar_p, ctypes.c_void_p, ctypes.c_uint], ctypes.c_void_p),
    ('FindResourceW', [ctypes.c_void_p, ctypes.c_void_p, ctypes.c_wchar_p], ctypes.c_void_p),
    ('LoadResource', [ctypes.c_void_p, ctypes.c_void_p], ctypes.c_void_p),
    ('LockResource', [ctypes.c_void_p], ctypes.c_void_p),
    ('SizeofResource', [ctypes.c_void_p, ctypes.c_void_p], ctypes.c_uint),
    ('FreeLibrary', [ctypes.c_void_p], ctypes.c_bool),
    ('BeginUpdateResourceW', [ctypes.c_wchar_p, ctypes.c_bool], ctypes.c_void_p),
    ('UpdateResourceW', [ctypes.c_void_p, ctypes.c_wchar_p, ctypes.c_void_p, ctypes.c_ushort, ctypes.c_void_p, ctypes.c_ulong], ctypes.c_bool),
    ('EndUpdateResourceW', [ctypes.c_void_p, ctypes.c_bool], ctypes.c_bool),
]:
    getattr(k, name).argtypes, getattr(k, name).restype = args, result
m = k.LoadLibraryExW(str(target), None, 2)
if not m: raise ctypes.WinError(ctypes.get_last_error())
try:
    r = k.FindResourceW(m, ctypes.c_void_p(103), 'ZIPRES')
    if not r: raise RuntimeError('ZIPRES missing')
    data = ctypes.string_at(k.LockResource(k.LoadResource(m, r)), k.SizeofResource(m, r))
finally:
    k.FreeLibrary(m)
links = '、'.join('{a https://game.meowopia.com/legal/' + route + '/}{f 2}《' + title + '（审阅版）》{/f}{/a}' for route, title in [('terms', '许可及服务协议'), ('privacy', '隐私保护说明'), ('rights', '第三方组件与权利说明')])
packed, changed = io.BytesIO(), []
with zipfile.ZipFile(io.BytesIO(data)) as source, zipfile.ZipFile(packed, 'w') as output:
    for item in source.infolist():
        value = source.read(item.filename)
        if item.filename.endswith('.xml'):
            text = value.decode('utf-8-sig')
            def replace(match):
                tag = match.group(0)
                return re.sub(r' text="[^"]*"', ' text="' + links + '"', tag)
            updated = re.sub(r'<TextEx\b[^>]*name="SetupProtocol"[^>]*>', replace, text)
            updated = updated.replace('已阅读并认可', '已阅读说明').replace('请阅读并勾选下方协议', '请阅读下方项目说明（审阅版）')
            if updated != text:
                changed.append(item.filename)
                value = updated.encode('utf-8-sig' if value.startswith(b'\xef\xbb\xbf') else 'utf-8')
        output.writestr(item, value)
if changed:
    backup = project / 'reports/installer-ui-before-project-legal.dll'
    if not backup.exists(): backup.write_bytes(target.read_bytes())
    handle = k.BeginUpdateResourceW(str(target), False)
    if not handle: raise ctypes.WinError(ctypes.get_last_error())
    buffer = ctypes.create_string_buffer(packed.getvalue())
    if not k.UpdateResourceW(handle, 'ZIPRES', ctypes.c_void_p(103), 2052, buffer, len(packed.getvalue())):
        k.EndUpdateResourceW(handle, True)
        raise ctypes.WinError(ctypes.get_last_error())
    if not k.EndUpdateResourceW(handle, False): raise ctypes.WinError(ctypes.get_last_error())
print(json.dumps({'changedXml': changed, 'sha256': hashlib.sha256(target.read_bytes()).hexdigest()}))
