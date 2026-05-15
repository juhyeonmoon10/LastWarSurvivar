import json
with open('c:\\Users\\tech\\.gemini\\antigravity\\brain\\0b5b73fd-e587-485f-95a7-69e30cea10c9\\copy.html', 'r', encoding='utf-8') as f:
    text = f.read()
data = text.split('<textarea id="mydata">')[1].split('</textarea>')[0]
rows = [r.split('\t') for r in data.split('\n') if r]
print("function writeData() {")
print("  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('\\uC2DC\\uD2B83');")
print("  var data =", json.dumps(rows, ensure_ascii=True), ";")
print("  sheet.getRange(2, 1, data.length, data[0].length).setValues(data);")
print("}")
