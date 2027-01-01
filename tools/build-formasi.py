#!/usr/bin/env python3
"""Bangun formasi-data.js dari API daftar formasi SSCASN.

Pakai:
  curl -sL --compressed -A Mozilla/5.0 --max-time 900 \
    https://api-rekrutmen.bkn.go.id/portal/api/spf/01a1f6d0-b9de-7098-8ffc-ea929f5ad285 \
    -o /tmp/formasi-latest.json
  python3 tools/build-formasi.py /tmp/formasi-latest.json YYYY-MM-DD

Statistik pelamar per instansi memakai rekap BKN terbaru (PELAMAR di bawah);
BKN tidak merilis angka per formasi selama pendaftaran.
"""
import collections
import html
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'formasi-data.js'

# Token pendidikan harus persis seperti di API SSCASN.
MAJORS = [
    'S-1 INFORMATIKA',
    'S-1 BAHASA ARAB',
    'S-1 STATISTIKA',
    'S-1 TEKNIK SIPIL',
    'S-1 TEKNIK PERKAPALAN',
]
USER_AGE = 23

# Pendaftaran diperpanjang dari 21 Desember (Surat BKN 9002/B-KS.04.01/SD/K/2026).
TUTUP = '2026-12-27'

# Rincian per instansi terakhir dari BKN: 27 Desember 2026, 08.30 WIB. Setelah pendaftaran
# ditutup BKN hanya merilis totalnya (28 Desember: 3.900.143 pelamar, 3.635.414 submit).
PELAMAR_DIAMBIL = '27 Desember 2026, 08.30 WIB'
PELAMAR_SUMBER = 'Rilis BKN 27 Des 2026 (dikutip ASN Institute dan Formasiku)'
PELAMAR = {
    'Kementerian Kehutanan': (611568, 541925),
    'Kementerian Imigrasi dan Pemasyarakatan': (494221, 439648),
    'Badan Pusat Statistik': (347048, 327008),
    'Kementerian Hukum': (345298, 314580),
    'Kementerian Hak Asasi Manusia': (249817, 221104),
    'Kementerian Pertanian': (230939, 210810),
    'Kementerian Pendidikan Dasar dan Menengah': (176069, 150828),
    'Kementerian Pendidikan Tinggi, Sains, dan Teknologi': (174976, 163890),
    'Badan Pengawasan Keuangan dan Pembangunan': (157120, 143279),
    'Badan Gizi Nasional': (156150, 138700),
    'Mahkamah Agung RI': (119651, 102020),
    'Kementerian Koperasi': (115081, 103909),
    'Kementerian Kelautan dan Perikanan': (114794, 106172),
    'Kementerian Keuangan': (89534, 80801),
    'Kementerian Kesehatan': (88812, 79782),
    'Badan Pemeriksa Keuangan': (86218, 74765),
    'Kementerian Agama': (57526, 55290),
    'Kementerian Kependudukan Dan Pembangunan Keluarga/Badan Kependudukan Dan Keluarga Berencana Nasional': (44883, 40699),
    'Badan Siber dan Sandi Negara': (28522, 14829),
    'Kepolisian Negara': (26192, 21062),
    'Kejaksaan Republik Indonesia': (16230, 14631),
    'Kementerian Luar Negeri': (14974, 13118),
    'Badan Intelijen Negara': (10614, 6320),
}
PELAMAR_TOTAL = (3756237, 3365170)


def toks(f):
    return [t.strip().upper() for t in (f.get('nama_pendidikan') or '').split('|') if t.strip()]


def clean(s):
    s = re.sub(r'<[^>]+>', '', s or '')
    s = html.unescape(s)
    return re.sub(r'\s+', ' ', s).strip()


def titlecase_id(s):
    small = {'DAN', 'DI', 'KE', 'DARI', 'PADA', 'UNTUK', 'DENGAN', 'ATAU', 'SERTA', 'BAGI', 'OLEH', 'YANG'}
    words = []
    for w in s.split():
        if w.upper() in small and words:
            words.append(w.lower())
        else:
            words.append('/'.join(part.capitalize() for part in w.split('/')))
    return ' '.join(words)


def bidang(j):
    j = j.upper()
    if any(k in j for k in ['STATISTISI', 'STATISTIK']): return 'Statistika & Data'
    if any(k in j for k in ['PRANATA KOMPUTER', 'PENATA KELOLA SISTEM DAN TEKNOLOGI INFORMASI', 'SANDIMAN', 'MANGGALA INFORMATIKA']): return 'TI & Siber'
    if any(k in j for k in ['ANALIS KEKAYAAN INTELEKTUAL', 'PEMERIKSA PATEN']): return 'Hukum & KI'
    if any(k in j for k in ['AUDITOR', 'ANALIS KEUANGAN', 'PEMERIKSA AHLI']): return 'Audit & Keuangan'
    if 'PRANATA HUBUNGAN MASYARAKAT' in j: return 'Komunikasi & Humas'
    if any(k in j for k in ['DIPLOMAT', 'PENERJEMAH']): return 'Diplomasi & Bahasa'
    if 'SUMBER DAYA MANUSIA' in j: return 'SDM & Organisasi'
    if any(k in j for k in ['PRASARANA', 'SUMBER DAYA AIR']): return 'Prasarana & SDA'
    if 'KELAUTAN DAN PERIKANAN' in j: return 'Kelautan & Perikanan'
    if 'PENGADAAN BARANG' in j: return 'Pengadaan'
    if any(k in j for k in ['PERENCANA', 'ANALIS KEBIJAKAN', 'PENELAAH TEKNIS', 'PENATA KELOLA INTELIJEN', 'ANALIS STANDARDISASI']): return 'Perencanaan & Kebijakan'
    if 'ANALIS KERJA SAMA' in j: return 'Kerja Sama'
    if 'PENATA PERIZINAN' in j: return 'Perizinan'
    if any(k in j for k in ['ARSIPARIS', 'PRANATA LABORATORIUM']): return 'Arsip & Laboratorium'
    return 'Lainnya'


def kategori(f):
    names = [clean(p['nama']) for p in f.get('persyaratan', []) if p.get('mandatory')]
    extra = [n for n in names if not n.startswith('Transkrip nilai asli') and not n.startswith('Scan berwarna Surat Lamaran')]
    s = ' '.join(extra).lower()
    tags = []
    if 'toefl' in s or 'ielts' in s or 'bahasa inggris' in s or 'english proficien' in s: tags.append('Inggris')
    if 'dokter' in s: tags.append('Dokter')
    if 'kesediaan penempatan' in s: tags.append('Penempatan')
    if 'belum pernah menikah' in s: tags.append('Khusus BIN')
    if 'skck' in s or 'catatan kepolisian' in s: tags.append('SKCK')
    if 'daftar riwayat hidup' in s: tags.append('DRH')
    tagset = set(tags)
    if tagset == {'Inggris', 'Dokter'}: label = 'Inggris + dokter'
    elif tags == ['Dokter']: label = 'Dokter + IMT'
    elif tags == ['Inggris']: label = 'Sertifikat Inggris'
    elif tags == ['Penempatan']: label = 'Surat penempatan'
    elif tags == ['SKCK']: label = 'SKCK'
    elif tagset == {'Inggris', 'DRH'}: label = 'Inggris + DRH'
    elif tags == ['Khusus BIN']: label = 'Khusus BIN'
    elif tags: label = ' + '.join(tags)
    elif extra: label = 'Dokumen khusus'
    else: label = 'Standar'
    return label, extra


def region(f):
    loc = (f['lokasi_formasi'] or '').upper()
    inst = f['instansi']
    if any(k in loc for k in ['JAWA TIMUR', 'POLDA JATIM', 'BBGTK PROVINSI JAWA TIMUR', 'KPPG KELAS I JAWA TIMUR', 'WILAYAH JAWA']): return 'Jawa Timur'
    if any(k in loc for k in ['YOGYAKARTA', 'POLDA DIY']): return 'DI Yogyakarta'
    if any(k in loc for k in ['JAWA TENGAH', 'POLDA JATENG', 'KARIMUNJAWA', 'CILACAP']): return 'Jawa Tengah'
    if any(k in loc for k in ['JAWA BARAT', 'POLDA JABAR', 'SINGAPERBANGSA', 'KARAWANG']): return 'Jawa Barat'
    if any(k in loc for k in ['POLDA METRO JAYA', 'STAMAOPS POLRI', 'MABES POLRI']): return 'Jakarta / Pusat'
    if any(k in loc for k in ['JAKARTA', 'BPS PUSAT', 'PSTI - MAHKAMAH AGUNG', 'UNIT UTAMA', 'UNIT PUSAT', 'KANTOR WILAYAH', 'BPKP', 'PUSAT DATA', 'SEKRETARIAT', 'BADAN INTELIJEN NEGARA', 'KEMENTERIAN HAK ASASI MANUSIA']): return 'Jakarta / Pusat'
    if inst == 'Badan Pengawasan Keuangan dan Pembangunan': return 'Jakarta / Pusat'
    if any(k in loc for k in ['KEMENTERIAN KELAUTAN DAN PERIKANAN | DIREKTORAT', 'SEKRETARIAT JENDERAL', 'DIREKTORAT JENDERAL SAINS', 'DIREKTORAT JENDERAL RISET', 'INSPEKTORAT JENDERAL', 'POLITEKNIK NEGERI JAKARTA', 'UPN "VETERAN" JAKARTA', 'LLDIKTI WILAYAH XVII', 'KEMENTERIAN LUAR NEGERI']): return 'Jakarta / Pusat'
    if 'BADAN GIZI NASIONAL' in loc and 'KPPG' not in loc: return 'Jakarta / Pusat'
    if 'POLDA ' in loc: return 'Luar Jawa'
    provs = ['ACEH', 'SUMATERA', 'RIAU', 'JAMBI', 'BENGKULU', 'LAMPUNG', 'BANGKA BELITUNG', 'KEPULAUAN RIAU', 'BANTEN', 'BALI', 'NUSA TENGGARA', 'KALIMANTAN', 'SULAWESI', 'GORONTALO', 'MALUKU', 'PAPUA']
    if any(p in loc for p in provs): return 'Luar Jawa'
    if any(k in loc for k in ['SYIAH KUALA', 'BENGKULU', 'TANJUNGPURA', 'MULAWARMAN', 'TADULAKO', 'MAKASSAR', 'KUPANG', 'PADANG', 'SORONG', 'PONTIANAK', 'BOALEMO', 'BULELENG', 'SERANG', 'REJANG LEBONG', 'MEDAN', 'BANJARBARU', 'GOWA', 'AMBON', 'MANOKWARI']): return 'Luar Jawa'
    return 'Tidak dirinci'


def load_previous_meta():
    text = OUT.read_text(encoding='utf-8')
    prefix = 'window.CPNS_DATA = '
    return json.loads(text[len(prefix):].rstrip().rstrip(';'))['meta']


def main(src, diambil):
    d = json.load(open(src, encoding='utf-8'))['data']
    prev = load_previous_meta()
    rows = [
        f for f in d
        if any(m in toks(f) for m in MAJORS)
        and 'S-1/Sarjana' in (f.get('group_pendidikan') or '')
        and f['usia_min'] <= USER_AGE <= f['usia_max']
        and f['jenis_formasi'] == 'UMUM'
    ]

    kursi = collections.Counter()
    for f in d:
        kursi[f['instansi']] += f['jumlah']
    if set(kursi) != set(PELAMAR):
        sys.exit(f'Nama instansi tidak cocok: {sorted(set(kursi) ^ set(PELAMAR))}')
    totals = tuple(sum(v[i] for v in PELAMAR.values()) for i in (0, 1))
    if totals != PELAMAR_TOTAL:
        sys.exit(f'Total pelamar/submit {totals} != rilis {PELAMAR_TOTAL}')
    stats = {
        name: {'pelamar': PELAMAR[name][0], 'submit': PELAMAR[name][1], 'kursi': seats}
        for name, seats in kursi.items()
    }

    pend_list, pend_idx, job_list, job_idx, extra_list, extra_idx = [], {}, [], {}, [], {}
    out_rows = []
    for i, f in enumerate(rows):
        kat, extra = kategori(f)
        pend = [t.strip() for t in (f.get('nama_pendidikan') or '').split('|') if t.strip()]
        pk = json.dumps(pend, ensure_ascii=False)
        if pk not in pend_idx:
            pend_idx[pk] = len(pend_list)
            pend_list.append(pend)
        jd = clean(f.get('jobdesc') or '')
        if jd not in job_idx:
            job_idx[jd] = len(job_list)
            job_list.append(jd)
        ex_ids = []
        for e in extra:
            if e not in extra_idx:
                extra_idx[e] = len(extra_list)
                extra_list.append(e)
            ex_ids.append(extra_idx[e])
        t = toks(f)
        out_rows.append({
            'id': i + 1,
            'instansi': f['instansi'],
            'jabatan': titlecase_id(f['nama_jabatan']),
            'jumlah': f['jumlah'],
            'lokasi': clean(f['lokasi_formasi']),
            'bidang': bidang(f['nama_jabatan']),
            'syarat': kat,
            'extra': ex_ids,
            'job': job_idx[jd],
            'pend': pend_idx[pk],
            'gajiMin': f.get('penghasilan_min'),
            'gajiMax': f.get('penghasilan_max'),
            'usiaMin': f['usia_min'],
            'usiaMax': f['usia_max'],
            'wilayah': region(f),
            'j': [MAJORS.index(m) for m in MAJORS if m in t],
        })

    meta = {
        **prev,
        'diambil': diambil,
        'tutup': TUTUP,
        'jurusanList': MAJORS,
        'pelamarDiambil': PELAMAR_DIAMBIL,
        'pelamarSumber': PELAMAR_SUMBER,
        'pelamarTotal': PELAMAR_TOTAL[0],
        'submitTotal': PELAMAR_TOTAL[1],
        'instansiStats': stats,
        'totalFormasi': len(d),
    }
    payload = {'meta': meta, 'pendidikan': pend_list, 'jobdesc': job_list, 'extraReqs': extra_list, 'rows': out_rows}
    js = 'window.CPNS_DATA = ' + json.dumps(payload, ensure_ascii=False, separators=(',', ':')) + ';\n'
    OUT.write_text(js, encoding='utf-8')

    def seats(pred):
        return sum(r['jumlah'] for r in out_rows if pred(r))
    print(f'{OUT.name}: {len(js.encode()):,} B · {len(out_rows)} formasi · {seats(lambda r: True):,} kursi')
    for idx, m in enumerate(MAJORS):
        sub = [r for r in out_rows if idx in r['j']]
        print(f'  {m}: {len(sub)} formasi · {sum(r["jumlah"] for r in sub):,} kursi')
    for key in ('bidang', 'wilayah'):
        c = collections.Counter()
        for r in out_rows:
            c[r[key]] += r['jumlah']
        print(f'  {key}:', dict(c.most_common()))


if __name__ == '__main__':
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    main(sys.argv[1], sys.argv[2])
