"""Vertont die eigenen Wörter in der privaten Ablage. Aufruf: python3 werkzeug/nachts.py /pfad/zu/sprachen-daten
Liest sprachen.json (Timo, amerikanisches Englisch) und anja.json (Anja, britisches Englisch), schreibt nach ton/ in der Ablage.
Gibt es nichts Neues, wird auch nichts heruntergeladen. Gemeldet werden nur Anzahlen, nie die Wörter selbst."""
import sys, os, json, subprocess
W = os.path.dirname(os.path.abspath(__file__)); A = os.path.abspath(sys.argv[1]); S = os.environ.get('STIMMEN', '/tmp/stimmen'); GRENZE = 400
JS = """const K=require(process.argv[1]+'/../kern.js'),fs=require('fs');const [,,A]=process.argv,da=JSON.parse(fs.readFileSync(process.argv[1]+'/../ton/liste.js','utf8').replace(/^window.TON = |;\\s*$/g,'')),r={};
for(const [f,en] of [['sprachen.json','en-US'],['anja.json','en-GB']]){let d;try{d=JSON.parse(fs.readFileSync(A+'/'+f,'utf8'))}catch(e){continue}if(!d||d.app!=='sprachen')continue;
for(const w of Object.values(d.w||{})){if(!w||w.del||!['es','fr','en'].includes(w.l))continue;const o=w.l==='en'?((d.s||{})['st-en']||en):w.l;if(!/^(es|fr|en-US|en-GB)$/.test(o))continue;const hat=new Set((da[o]||'').match(/.{8}/g));
for(const t of [w.f,w.x]){if(typeof t!=='string')continue;const s=K.tonText(t);if(!/\\p{L}/u.test(s)||s.length>300)continue;const n=K.tonName(t);if(!hat.has(n))(r[o]=r[o]||{})[n]=s}}}
console.log(JSON.stringify(r))"""
soll = json.loads(subprocess.run(['node', '-e', JS.replace('process.argv[1]', json.dumps(W)).replace('[,,A]=process.argv', '[,A]=process.argv'), A], capture_output=True, text=True, check=True).stdout)
offen = [(o, n, t) for o in soll for n, t in soll[o].items() if not os.path.exists(f'{A}/ton/{o}/{n}.mp3')]
print('Eigene Texte:', sum(map(len, soll.values())), '| neu zu vertonen:', len(offen))
if offen:
    lauf = lambda *c: subprocess.run(c, check=True, stdout=subprocess.DEVNULL)
    G = 'https://github.com/'
    try: import onnxruntime, misaki, spacy, en_core_web_sm, numpy, phonemizer, espeakng_loader, num2words, addict, regex  # noqa
    except ImportError:
        P = [sys.executable, '-m', 'pip', 'install', '-q', '--root-user-action', 'ignore', '--break-system-packages']
        lauf(*P, '--only-binary', ':all:', 'numpy', 'spacy', 'onnxruntime', 'espeakng-loader', 'phonemizer-fork', 'addict', 'regex'); lauf(*P, 'num2words')
        lauf(*P, '--no-deps', '--ignore-requires-python', 'misaki==0.9.4'); lauf(*P, '--no-deps', G + 'explosion/spacy-models/releases/download/en_core_web_sm-3.8.0/en_core_web_sm-3.8.0-py3-none-any.whl')
    K = 'kokoro-multi-lang-v1_0'
    if not os.path.exists(f'{S}/{K}/{K}/model.onnx'):
        os.makedirs(f'{S}/{K}', exist_ok=True); lauf('curl', '-sfL', '--retry', '3', '-o', f'{S}/k.tar.bz2', f'{G}k2-fsa/sherpa-onnx/releases/download/tts-models/{K}.tar.bz2'); lauf('tar', 'xjf', f'{S}/k.tar.bz2', '-C', f'{S}/{K}'); os.remove(f'{S}/k.tar.bz2')
    if subprocess.run(['which', 'ffmpeg'], capture_output=True).returncode: lauf('sh', '-c', 'apt-get update -qq && apt-get install -y -qq ffmpeg')
    # in einem neuen Prozess, damit frisch installierte Pakete gefunden werden
    code = f"import sys,json; sys.argv=['x',{S!r}]; sys.path.insert(0,{W!r}); import vertonen as v\nzu={{}}\nfehler=0\nfor o,n,t in json.load(sys.stdin):\n    try:\n        if o not in zu: zu[o]=v.kokoro(o)\n        if not v.schreibe(zu[o],t,{A!r}+f'/ton/{{o}}/{{n}}.mp3'): fehler+=1\n    except Exception as e: fehler+=1; print('Fehler:',type(e).__name__)\nprint('Nicht vertont:',fehler)"
    subprocess.run([sys.executable, '-W', 'ignore', '-c', code], input=json.dumps(offen[:GRENZE]), text=True, check=True)
liste = {o: sorted(f[:-4] for f in os.listdir(f'{A}/ton/{o}') if f.endswith('.mp3')) for o in ('es', 'fr', 'en-US', 'en-GB') if os.path.isdir(f'{A}/ton/{o}')}
if liste: json.dump(liste, open(f'{A}/ton/liste.json', 'w'))
print('Aufnahmen in der Ablage:', sum(map(len, liste.values())))
