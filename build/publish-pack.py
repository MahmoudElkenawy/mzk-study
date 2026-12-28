#!/usr/bin/env python3
# publish-pack.py — publishes one pack version in one run: the pack dir, the site root data file, the catalog,
# both packs-index.js copies, the mzk-bundle meta, the sw cache name and bundle.json. MZK_REPO overrides where it works.
# It does not commit or push: push the payloads, check the served sw sha, then commit apk/p1/bundle.json.
"""Publish a pack version in one shot: pack dir + root data file + catalog +
both packs-index.js copies + meta mzk-bundle + sw cache name + bundle.json.

usage: python3 publish-pack.py --id math0 --version 11 \
         --data /downloads/x.js --manifest-v /downloads/v11-manifest.json \
         --manifest-root /downloads/root-manifest.json --versions /downloads/versions.json \
         [--notes-file /tmp/notes.json] [--skip-root] [--dry-run]

Notes file: {"title": "...", "items": ["...", "..."]} (Arabic, user-facing).
Does NOT commit or push; it prints what changed and the two commits to make.
"""
import argparse, hashlib, json, os, re, shutil, sys

REPO = os.environ.get('MZK_REPO', '/workspace/mzk-deploy')
BUNDLE_FILES = os.path.join(REPO, 'apk/p1/files')
IDX_HEADER = '/* data/packs-index.js — مولّد من build/make_packs.js. متعدلش بالإيد. */\n'

def sha(p):
    return hashlib.sha256(open(p, 'rb').read()).hexdigest()

def read_json(p):
    return json.load(open(p, encoding='utf-8'))

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--id', required=True)
    ap.add_argument('--version', type=int, required=True)
    ap.add_argument('--data', required=True, help='the new data/<id>.js')
    ap.add_argument('--manifest-v', required=True, help='manifest for the version dir')
    ap.add_argument('--manifest-root', required=True, help='flat pack manifest')
    ap.add_argument('--versions', required=True, help='versions.json')
    ap.add_argument('--notes-file')
    ap.add_argument('--skip-root', action='store_true', help='site has no root data/<id>.js to update')
    ap.add_argument('--dry-run', action='store_true')
    a = ap.parse_args()

    pid, V = a.id, a.version
    pack = os.path.join(REPO, 'packs', pid)
    vdir = os.path.join(pack, 'v%d' % V)

    # guard: refuse before creating anything if MZK_REPO is not a full checkout
    if not os.path.isfile(os.path.join(REPO, 'packs/index.json')) or not os.path.isdir(os.path.join(pack, 'data')):
        sys.exit('MZK_REPO must point at a full checkout: %s has no packs/index.json or no packs/%s/data' % (REPO, pid))

    mroot = read_json(a.manifest_root)
    mv = read_json(a.manifest_v)
    vers = read_json(a.versions)
    assert mroot['id'] == pid and mv['id'] == pid, 'manifest id mismatch'
    assert int(mroot['version']) == V and int(mv['version']) == V, 'manifest version mismatch'
    assert [v['version'] for v in vers['versions']][-1] == V, 'versions.json does not end at this version'

    # 1. the data file must match what the manifests declare
    dsha, dsize = sha(a.data), os.path.getsize(a.data)
    declared = {f['path']: f for f in mv['files']}
    key = 'data/%s.js' % pid
    assert key in declared, 'manifest does not list %s' % key
    assert declared[key]['bytes'] == dsize and declared[key]['sha256'] == dsha, \
        'data file does not match manifest: %s bytes %s' % (dsize, dsha)

    print('data %s: %d bytes %s (matches both manifests)' % (key, dsize, dsha[:16]))

    if a.dry_run:
        print('dry run: nothing written'); return

    # 2. pack version dir: data, audio map and oggs (audio reused from the pack root)
    os.makedirs(os.path.join(vdir, 'data'), exist_ok=True)
    shutil.copy2(a.data, os.path.join(pack, 'data', '%s.js' % pid))
    shutil.copy2(a.data, os.path.join(vdir, 'data', '%s.js' % pid))
    amap = os.path.join(pack, 'data', '%s-audio.js' % pid)
    if os.path.exists(amap):
        shutil.copy2(amap, os.path.join(vdir, 'data', '%s-audio.js' % pid))
    adir = os.path.join(pack, 'audio')
    if os.path.isdir(adir) and os.listdir(adir):
        os.makedirs(os.path.join(vdir, 'audio'), exist_ok=True)
        for f in os.listdir(adir):
            if f.endswith('.ogg'):
                shutil.copy2(os.path.join(adir, f), os.path.join(vdir, 'audio', f))

    # 3. manifests + versions
    shutil.copy2(a.manifest_v, os.path.join(vdir, 'manifest.json'))
    shutil.copy2(a.manifest_root, os.path.join(pack, 'manifest.json'))
    shutil.copy2(a.versions, os.path.join(pack, 'versions.json'))

    # 4. verify the whole version dir against its manifest
    bad = 0
    for f in mv['files']:
        p = os.path.join(vdir, f['path'])
        if not os.path.exists(p) or os.path.getsize(p) != f['bytes'] or sha(p) != f['sha256']:
            print('  MISMATCH', f['path']); bad += 1
    if bad:
        sys.exit('%d files in %s do not match its manifest' % (bad, vdir))
    print('version dir verified: %d files, %d bytes total' % (len(mv['files']), sum(f['bytes'] for f in mv['files'])))

    # 5. site root data file (the shell loads this with a script tag)
    if not a.skip_root:
        shutil.copy2(a.data, os.path.join(REPO, 'data', '%s.js' % pid))
        if os.path.exists(amap):
            shutil.copy2(amap, os.path.join(REPO, 'data', '%s-audio.js' % pid))
        print('root data/%s.js -> %s' % (pid, sha(os.path.join(REPO, 'data', '%s.js' % pid))[:16]))

        # the site root audio map points at audio/<file>.ogg, so the oggs must be there too
        if os.path.isdir(adir):
            os.makedirs(os.path.join(REPO, 'audio'), exist_ok=True)
            for f in os.listdir(adir):
                if f.endswith('.ogg'):
                    shutil.copy2(os.path.join(adir, f), os.path.join(REPO, 'audio', f))
            print('root audio/*.ogg synced from packs/%s/audio' % pid)

    # 6. catalog
    catp = os.path.join(REPO, 'packs/index.json')
    cat = read_json(catp)
    hit = False
    for p in cat['packs']:
        if p['id'] == pid:
            p['version'] = V
            p['bytes'] = mroot['bytes']
            p['counts'] = mroot['counts']
            p['desc'] = mroot.get('desc', p.get('desc'))
            p['versions'] = vers['versions']
            hit = True
    if not hit:
        sys.exit('pack %s is not in the catalog' % pid)
    json.dump(cat, open(catp, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)

    # 7. both packs-index.js copies
    body = json.dumps(cat, ensure_ascii=False, indent=1)
    for p in (os.path.join(REPO, 'assets/packs-index.js'), os.path.join(BUNDLE_FILES, 'assets/packs-index.js')):
        open(p, 'w', encoding='utf-8').write(IDX_HEADER + 'window.PACKS_INDEX = ' + body + ';\n')
    print('catalog + both packs-index.js regenerated')

    # 8. bundle version, meta, cache name
    bp = os.path.join(REPO, 'apk/p1/bundle.json')
    b = read_json(bp)
    nb = int(b['version']) + 1
    for ip in (os.path.join(REPO, 'index.html'), os.path.join(BUNDLE_FILES, 'index.html')):
        s = open(ip, encoding='utf-8').read()
        s2 = re.sub(r'<meta name="mzk-bundle" content="\d+">', '<meta name="mzk-bundle" content="%d">' % nb, s)
        if s2 == s:
            sys.exit('mzk-bundle meta not found in %s' % ip)
        open(ip, 'w', encoding='utf-8').write(s2)
    # each service worker is bumped from ITS OWN current cache name: the site worker and the
    # bundle worker are separate files on separate counters, so one must never be stamped with
    # the other's number (that silently pushed the bundle worker backwards once).
    bumped = {}
    for f in (os.path.join(REPO, 'sw.js'), os.path.join(BUNDLE_FILES, 'sw.js')):
        t = open(f, encoding='utf-8').read()
        m = re.search(r"var V = 'mzk-v(\d+)'", t)
        if not m:
            sys.exit('no cache name found in %s' % f)
        nv = int(m.group(1)) + 1
        open(f, 'w', encoding='utf-8').write(re.sub(r"var V = 'mzk-v\d+'", "var V = 'mzk-v%d'" % nv, t))
        bumped[f] = nv
    print('bundle %d, meta %d, site cache mzk-v%d, bundle cache mzk-v%d'
          % (nb, nb, bumped[os.path.join(REPO, 'sw.js')], bumped[os.path.join(BUNDLE_FILES, 'sw.js')]))

    # 9. bundle.json
    files = []
    for dp, dn, fn in os.walk(BUNDLE_FILES):
        for f in fn:
            p = os.path.join(dp, f)
            rel = os.path.relpath(p, BUNDLE_FILES).replace(os.sep, '/')
            files.append({'path': rel, 'bytes': os.path.getsize(p), 'sha256': sha(p)})
    files.sort(key=lambda x: x['path'])
    b['files'] = files
    b['version'] = nb
    if a.notes_file:
        n = read_json(a.notes_file)
        notes = [x for x in b['notes'] if x['versionCode'] != nb]
        notes.insert(0, {'versionCode': nb, 'versionName': 'bundle-%d' % nb,
                         'date': __import__('datetime').date.today().isoformat(),
                         'title': n['title'], 'items': n['items']})
        b['notes'] = notes
    json.dump(b, open(bp, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print('bundle.json %d, %d files' % (nb, len(files)))
    print('\nnext: git add -A ... && commit payloads, push, verify sw sha on the plain URL,')
    print('      then commit apk/p1/bundle.json and push (pointer).')

if __name__ == '__main__':
    main()
