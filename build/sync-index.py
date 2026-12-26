# sync-index.py — regenerates BOTH packs-index.js copies (site root and bundle) from packs/index.json.
# publish-pack.py does this itself; run this alone only after editing packs/index.json by hand.
"""Regenerate BOTH packs-index.js copies from packs/index.json (site root + bundle).
Run after any catalog change; they are two files and only one was being updated."""
import json
cat=json.load(open('/workspace/mzk-deploy/packs/index.json',encoding='utf-8'))
body=json.dumps(cat,ensure_ascii=False,indent=1)
out='/* data/packs-index.js — مولّد من build/make_packs.js. متعدلش بالإيد. */\nwindow.PACKS_INDEX = '+body+';\n'
for p in ('/workspace/mzk-deploy/assets/packs-index.js','/workspace/mzk-deploy/apk/p1/files/assets/packs-index.js'):
    open(p,'w',encoding='utf-8').write(out); print('wrote',p,len(out))
