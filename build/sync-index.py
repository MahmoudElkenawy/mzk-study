# sync-index.py — regenerates BOTH packs-index.js copies (site root and bundle) from packs/index.json.
# MZK_REPO overrides where it works; publish-pack.py does the same regeneration itself.
"""Regenerate BOTH packs-index.js copies from packs/index.json (site root + bundle).
MZK_REPO overrides where it works; default /workspace/mzk-deploy."""
import json, os, sys
REPO = os.environ.get('MZK_REPO', '/workspace/mzk-deploy')
if not os.path.isfile(os.path.join(REPO, 'packs/index.json')):
    sys.exit('MZK_REPO must point at a full checkout: %s has no packs/index.json' % REPO)
cat = json.load(open(os.path.join(REPO, 'packs/index.json'), encoding='utf-8'))
body = json.dumps(cat, ensure_ascii=False, indent=1)
out = '/* data/packs-index.js — مولّد من build/make_packs.js. متعدلش بالإيد. */\nwindow.PACKS_INDEX = ' + body + ';\n'
for p in (os.path.join(REPO, 'assets/packs-index.js'), os.path.join(REPO, 'apk/p1/files/assets/packs-index.js')):
    open(p, 'w', encoding='utf-8').write(out)
    print('wrote', p, len(out))
