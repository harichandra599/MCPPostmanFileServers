import os, zipfile, xml.etree.ElementTree as ET
path = r'C:\Users\admin\Postman\mcp-servers\mcp-pmmcp-RdlNdkGo\Testdata.xlsx'
print('exists', os.path.exists(path))

z = zipfile.ZipFile(path)
ns = {'x': 'http://schemas.openxmlformats.org/spreadsheetml/2006/main'}
shared = []
if 'xl/sharedStrings.xml' in z.namelist():
    ss = ET.fromstring(z.read('xl/sharedStrings.xml'))
    shared = [si.find('x:t', ns).text if si.find('x:t', ns) is not None else '' for si in ss.findall('.//x:si', ns)]

# Sheet1 is testdata sheet according to workbook content
sh = ET.fromstring(z.read('xl/worksheets/sheet1.xml'))
rows = sh.findall('.//x:sheetData/x:row', ns)
print('rows', len(rows))

for i, row in enumerate(rows[:20], start=1):
    vals = []
    for c in row.findall('x:c', ns):
        t = c.get('t')
        v = c.find('x:v', ns)
        if v is None:
            vals.append('')
        elif t == 's':
            idx = int(v.text)
            vals.append(shared[idx] if idx < len(shared) else '')
        else:
            vals.append(v.text)
    print(i, vals)
