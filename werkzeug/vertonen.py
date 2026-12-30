"""Vertont alle Texte aus werkzeug/texte.json und legt sie in ton/ ab. Bestehende Aufnahmen bleiben.
Ablauf: node werkzeug/texte.js && python3 werkzeug/vertonen.py /ordner/mit/stimmen [en-GB en-US es fr]
Braucht: ffmpeg, pip install onnxruntime sherpa-onnx==1.12.40 misaki spacy num2words addict regex phonemizer-fork espeakng-loader,
das spaCy-Modell en_core_web_sm und von github.com/k2-fsa/sherpa-onnx (Release tts-models) die Stimmen
kokoro-multi-lang-v1_0 (Englisch, Französisch) und vits-piper-es_MX-claude-high (Spanisch), je in einem eigenen Ordner."""
import sys, os, re, json, glob, subprocess, numpy as np
W = os.path.dirname(os.path.abspath(__file__)); D = sys.argv[1] if len(sys.argv) > 1 else '.'; TON = os.path.join(W, '..', 'ton'); TH = int(os.environ.get('TH', 1))
# Wo die Aussprache-Regeln danebenliegen: (Muster, Laute britisch, Laute amerikanisch)
LAUT = [(r'\bIT\b', 'ˌItˈiː', 'ˌItˈi'), (r'(?<=[Gg]et )used(?= to)|(?<=getting )used(?= to)', 'jˈuːst', 'jˈust'), (r'\bVAT\b', 'vˌiːˌAtˈiː', 'vˌiˌAtˈi'), (r'(?<=shops )close\b', 'klˈQz', 'klˈOz'), (r'(?<=I )read(?= to\b)', 'ɹˈiːd', 'ɹˈid')]
def spanisch():
    import sherpa_onnx as s
    p = glob.glob(D + '/vits-piper-es_MX-claude-high/*')[0] + '/'
    m = s.OfflineTtsModelConfig(vits=s.OfflineTtsVitsModelConfig(model=glob.glob(p + '*.onnx')[0], tokens=p + 'tokens.txt', data_dir=p + 'espeak-ng-data'), num_threads=TH); t = s.OfflineTts(s.OfflineTtsConfig(model=m))
    def sag(x): g = t.generate(x.replace(' – ', ' '), sid=0, speed=.95); return np.array(g.samples, 'f'), g.sample_rate
    return sag
def kokoro(o):
    import onnxruntime as ort; from misaki import en, espeak
    k = glob.glob(D + '/kokoro*/kokoro*')[0] + '/'; op = ort.SessionOptions(); op.intra_op_num_threads = TH; op.inter_op_num_threads = 1
    m = ort.InferenceSession(k + 'model.onnx', op); namen = [i.name for i in m.get_inputs()]
    v = np.fromfile(k + 'voices.bin', 'f').reshape(-1, 510, 1, 256)[{'fr': 30, 'en-GB': 21, 'en-US': 3}[o]]
    z = {}
    for l in open(k + 'tokens.txt', encoding='utf8'): a, b = l.rstrip('\n').rsplit(' ', 1); z[a or ' '] = int(b)
    gb = o == 'en-GB'; g = espeak.EspeakG2P(language='fr-fr') if o == 'fr' else en.G2P(trf=False, british=gb, fallback=espeak.EspeakFallback(british=gb))
    def laute(x):
        x = x.replace('’', "'")
        if o != 'fr':
            for a, b, c in LAUT: x = re.sub(a, lambda w: f'[{w[0]}](/{b if gb else c}/)', x)
        return g(x)[0]
    def sag(x):
        l = laute(x).strip(); l += '' if l[-1:] in '.?!…' else '.'  # mit Punkt klingen Einzelwörter ruhiger
        p = [z[c] for c in l if c in z]
        if not 0 < len(p) <= 505: raise ValueError(f'{len(p)} Laute: {x}')
        return m.run(None, dict(zip(namen, [np.array([[0, *p, 0]], 'int64'), v[len(p)], np.array([.95], 'f')])))[0].flatten(), 24000
    sag.laute = laute; return sag
def main():
    alle = json.load(open(W + '/texte.json'))
    for o in sys.argv[2:] or list(alle):
        os.makedirs(f'{TON}/{o}', exist_ok=True); sag = spanisch() if o == 'es' else kokoro(o); neu = 0
        for n, t in alle[o].items():
            z = f'{TON}/{o}/{n}.mp3'
            if os.path.exists(z): continue
            a, r = sag(t)
            if len(a) < 2000: print('LEER', o, t, flush=True); continue
            laut = np.where(abs(a) > .012)[0]; a = a[max(0, laut[0] - r // 25):laut[-1] + r // 8]; a = a / max(abs(a).max(), .05) * .85
            a = np.concatenate([np.zeros(r // 12, 'f'), a, np.zeros(r // 10, 'f')])
            subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'f32le', '-ar', str(r), '-ac', '1', '-i', '-', '-b:a', '40k', '-write_xing', '0', '-map_metadata', '-1', z], input=a.tobytes(), check=True); neu += 1
            if neu % 200 == 0: print(o, neu, flush=True)
        print('FERTIG', o, neu, flush=True)
    # Verzeichnis für die Seite: was vertont ist, wird abgespielt, der Rest vom Gerät vorgelesen
    da = {o: ''.join(sorted(f[:-4] for f in os.listdir(f'{TON}/{o}') if f.endswith('.mp3') and f[:-4] in alle[o])) for o in alle if os.path.isdir(f'{TON}/{o}')}
    open(TON + '/liste.js', 'w').write('window.TON = ' + json.dumps(da) + ';\n')
if __name__ == '__main__': main()
