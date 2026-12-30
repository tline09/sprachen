"""Vertont alle Texte aus werkzeug/texte.json und legt sie in ton/ ab. Bestehende Aufnahmen bleiben.
Ablauf: node werkzeug/texte.js && python3 werkzeug/vertonen.py /ordner/mit/stimmen [en-GB en-US es fr]
Braucht: ffmpeg, pip install onnxruntime misaki spacy num2words addict regex phonemizer-fork espeakng-loader,
das spaCy-Modell en_core_web_sm und von github.com/k2-fsa/sherpa-onnx (Release tts-models) die Stimmen
kokoro-multi-lang-v1_0 in einem eigenen Ordner. Spanisch läuft mit lateinamerikanischer Aussprache (es-419)."""
import sys, os, re, json, glob, subprocess, numpy as np
W = os.path.dirname(os.path.abspath(__file__)); D = sys.argv[1] if len(sys.argv) > 1 else '.'; TON = os.path.join(W, '..', 'ton'); TH = int(os.environ.get('TH', 1))
# Wo die Aussprache-Regeln danebenliegen: (Muster, Laute britisch, Laute amerikanisch)
LAUT = [(r'\bIT\b', 'ˌItˈiː', 'ˌItˈi'), (r'(?<=[Gg]et )used(?= to)|(?<=getting )used(?= to)', 'jˈuːst', 'jˈust'), (r'\bVAT\b', 'vˌiːˌAtˈiː', 'vˌiˌAtˈi'), (r'(?<=shops )close\b', 'klˈQz', 'klˈOz'), (r'(?<=I )read(?= to\b)', 'ɹˈiːd', 'ɹˈid')]
def kokoro(o):
    import onnxruntime as ort; from misaki import en, espeak
    k = glob.glob(D + '/kokoro*/kokoro*')[0] + '/'; op = ort.SessionOptions(); op.intra_op_num_threads = TH; op.inter_op_num_threads = 1
    m = ort.InferenceSession(k + 'model.onnx', op); namen = [i.name for i in m.get_inputs()]
    v = np.fromfile(k + 'voices.bin', 'f').reshape(-1, 510, 1, 256)[{'es': 28, 'fr': 30, 'en-GB': 21, 'en-GB-m': 26, 'en-GB-w2': 22, 'en-GB-m2': 27, 'en-US': 3}[o]]
    z = {}
    for l in open(k + 'tokens.txt', encoding='utf8'): a, b = l.rstrip('\n').rsplit(' ', 1); z[a or ' '] = int(b)
    gb = o.startswith('en-GB'); g = espeak.EspeakG2P(language={'fr': 'fr-fr', 'es': 'es-419'}[o]) if o in ('fr', 'es') else en.G2P(trf=False, british=gb, fallback=espeak.EspeakFallback(british=gb))
    def laute(x):
        x = x.replace('’', "'")
        if o.startswith('en'):
            for a, b, c in LAUT: x = re.sub(a, lambda w: f'[{w[0]}](/{b if gb else c}/)', x)
        return g(x)[0]
    def sag(x):
        p = [z[c] for c in laute(x).strip() if c in z]  # keinen Punkt anhängen: Einzelwörter bekommen sonst einen Nachklang
        if not 0 < len(p) <= 505: raise ValueError(f'{len(p)} Laute: {x}')
        return m.run(None, dict(zip(namen, [np.array([[0, *p, 0]], 'int64'), v[len(p)], np.array([.92 if o == 'es' else .95], 'f')])))[0].flatten(), 24000
    sag.laute = laute; return sag
def schreibe(sag, t, z):
    a, r = sag(t)
    if len(a) < 2000: return False
    laut = np.where(abs(a) > .012)[0]
    if not len(laut): return False
    a = a[max(0, laut[0] - r // 25):laut[-1] + r // 8]; a = a / max(abs(a).max(), .05) * .85
    a = np.concatenate([np.zeros(r // 12, 'f'), a, np.zeros(r // 10, 'f')]); os.makedirs(os.path.dirname(z), exist_ok=True)
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'f32le', '-ar', str(r), '-ac', '1', '-i', '-', '-b:a', '40k', '-write_xing', '0', '-map_metadata', '-1', z], input=a.tobytes(), check=True); return True
def main():
    alle = json.load(open(W + '/texte.json'))
    for o in sys.argv[2:] or list(alle):
        offen = [(n, t) for n, t in alle[o].items() if not os.path.exists(f'{TON}/{o}/{n}.mp3')]; sag = kokoro(o) if offen else None
        for i, (n, t) in enumerate(offen):
            if not schreibe(sag, t, f'{TON}/{o}/{n}.mp3'): print('LEER', o, t, flush=True)
            if i % 200 == 199: print(o, i + 1, flush=True)
        print('FERTIG', o, len(offen), flush=True)
    # Verzeichnis für die Seite: was vertont ist, wird abgespielt, der Rest vom Gerät vorgelesen
    da = {o: ''.join(sorted(f[:-4] for f in os.listdir(f'{TON}/{o}') if f.endswith('.mp3') and f[:-4] in alle[o])) for o in alle if os.path.isdir(f'{TON}/{o}')}
    open(TON + '/liste.js', 'w').write('window.TON = ' + json.dumps(da) + ';\n')
if __name__ == '__main__': main()
