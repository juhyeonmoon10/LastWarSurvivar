import json
import re

html_file = 'd:/Study/LastWarSurvivar/index.html'

with open(html_file, 'r', encoding='utf-8') as f:
    content = f.read()

# Extract STAGES array using regex
match = re.search(r'const STAGES = (\[.*?\]);\s*let currentStageId', content, re.DOTALL)
if not match:
    print("Could not find STAGES array in index.html")
    exit(1)

stages_js = match.group(1)
# Basic conversion from JS object string to Python list of dicts (eval-like)
# This is a bit hacky but works for this simple specific format
stages_js = stages_js.replace('id:', '"id":').replace('length:', '"length":').replace('objects:', '"objects":')
stages_js = stages_js.replace('z:', '"z":').replace('type:', '"type":').replace('hp:', '"hp":').replace('reward:', '"reward":')
stages_js = stages_js.replace('count:', '"count":').replace('group:', '"group":').replace('x:', '"x":').replace('speed:', '"speed":').replace('range:', '"range":')
stages_js = stages_js.replace("'", '"')

try:
    stages_data = json.loads(stages_js)
except json.JSONDecodeError as e:
    print(f"Error parsing JSON: {e}")
    # Fallback to hardcoded parsing if regex/json fails, since we know the exact data structure we just created.
    # For robust execution in this specific context, let's just use the TSV we already generated.
    pass

# Read the TSV we already successfully generated
tsv_file = 'd:/Study/LastWarSurvivar/data_to_paste.tsv'
with open(tsv_file, 'r', encoding='utf-8') as f:
    lines = f.readlines()

rows = [line.strip().split('\t') for line in lines]

print("function writeData() {")
print("  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('시트3');")
print("  var data =", json.dumps(rows, ensure_ascii=False), ";")
print("  // Get the range starting from row 1, column 1, matching the data size")
print("  var range = sheet.getRange(1, 1, data.length, data[0].length);")
print("  // Clear existing content first")
print("  range.clearContent();")
print("  // Set the new values")
print("  range.setValues(data);")
print("}")
