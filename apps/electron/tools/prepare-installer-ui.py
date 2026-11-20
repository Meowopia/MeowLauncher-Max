"""Repackage the supplied official NSIS UI resources without changing its layout."""
from pathlib import Path
import ctypes, hashlib, io, re, shutil, zipfile, struct
import pefile

project = Path(__file__).resolve().parents[1]
original = project / 'vendor/official-installer-1.0.0.36'
source = original / '$PLUGINSDIR/NSIS-UI-Plugin.dll'
output = project / 'vendor/mrad-installer-ui'
output.mkdir(parents=True, exist_ok=True)
setup_path = Path('E:/Download/client_1.0.0.36_Setup.exe')
if hashlib.sha256(setup_path.read_bytes()).hexdigest() != '63bdf042250c58d7baa9b36839d4518aad67f02086958cc667f4e802cc8d412c':
    raise RuntimeError('Official installer changed')
setup = pefile.PE(str(setup_path), fast_load=True)
setup.parse_data_directories(directories=[2])
def resource_bytes(entry):
    r = entry.directory.entries[0].data.struct
    return setup.get_data(r.OffsetToData, r.Size)
icons = {e.id: resource_bytes(e) for t in setup.DIRECTORY_ENTRY_RESOURCE.entries if t.id == 3 for e in t.directory.entries}
group = next(e for t in setup.DIRECTORY_ENTRY_RESOURCE.entries if t.id == 14 for e in t.directory.entries if e.id == 103)
group_bytes = resource_bytes(group)
count = struct.unpack_from('<H', group_bytes, 4)[0]
offset = 6 + 16 * count
icon_directory = bytearray(struct.pack('<HHH', 0, 1, count))
icon_data = bytearray()
for index in range(count):
    item = group_bytes[6 + index * 14:6 + (index + 1) * 14]
    blob = icons[struct.unpack_from('<H', item, 12)[0]]
    icon_directory.extend(item[:12] + struct.pack('<I', offset))
    icon_data.extend(blob); offset += len(blob)
(output / 'installer.ico').write_bytes(icon_directory + icon_data)
data = source.read_bytes()
pe = pefile.PE(data=data)
resource = next(t for t in pe.DIRECTORY_ENTRY_RESOURCE.entries if str(t.name) == 'ZIPRES').directory.entries[0].directory.entries[0].data.struct
archive = zipfile.ZipFile(io.BytesIO(pe.get_data(resource.OffsetToData, resource.Size)))
# Preserve every original bitmap, icon, font and XML file byte-for-byte.
packed = io.BytesIO(pe.get_data(resource.OffsetToData, resource.Size))
# Disable original launcher-service requests; the installer only uses bundled data.
for url in [b'https://launcher.native.qq.com', b'https://online-launcher.launcher.qq.com/basesrv']:
    if data.count(url) != 1:
        raise RuntimeError('Official UI service signature changed')
    data = data.replace(url, b'about:blank' + b'\0' * (len(url)-len(b'about:blank')))
# Modified DLLs must not retain an invalid upstream Authenticode certificate.
pe = pefile.PE(data=data)
security = pe.OPTIONAL_HEADER.DATA_DIRECTORY[4]
certificate_offset = security.VirtualAddress
security.VirtualAddress = security.Size = 0
data = pe.write()
if certificate_offset:
    data = data[:certificate_offset]
target = output / source.name
target.write_bytes(data)
k = ctypes.WinDLL('kernel32', use_last_error=True)
k.BeginUpdateResourceW.argtypes = [ctypes.c_wchar_p, ctypes.c_bool]
k.BeginUpdateResourceW.restype = ctypes.c_void_p
k.UpdateResourceW.argtypes = [ctypes.c_void_p, ctypes.c_wchar_p, ctypes.c_void_p, ctypes.c_ushort, ctypes.c_void_p, ctypes.c_ulong]
k.UpdateResourceW.restype = ctypes.c_bool
k.EndUpdateResourceW.argtypes = [ctypes.c_void_p, ctypes.c_bool]
k.EndUpdateResourceW.restype = ctypes.c_bool
handle = k.BeginUpdateResourceW(str(target), False)
if not handle:
    raise ctypes.WinError(ctypes.get_last_error())
buffer = ctypes.create_string_buffer(packed.getvalue())
if not k.UpdateResourceW(handle, 'ZIPRES', ctypes.c_void_p(103), 2052, buffer, len(packed.getvalue())):
    error = ctypes.get_last_error(); k.EndUpdateResourceW(handle, True); raise ctypes.WinError(error)
if not k.EndUpdateResourceW(handle, False):
    raise ctypes.WinError(ctypes.get_last_error())
for name in ['BgWorker.dll', 'nsis7z.dll']:
    shutil.copyfile(original / '$PLUGINSDIR' / name, output / name)
print('Prepared original NSIS UI:', hashlib.sha256(target.read_bytes()).hexdigest())
