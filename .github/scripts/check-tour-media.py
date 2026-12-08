"""Check that every catalog lesson has a streamable, mobile-compatible MP4."""
import json
import subprocess
from fractions import Fraction
from pathlib import Path


def check(path):
    probe = subprocess.check_output([
        'ffprobe', '-v', 'error', '-show_streams', '-of', 'json', str(path)
    ])
    streams = json.loads(probe)['streams']
    video = next(s for s in streams if s['codec_type'] == 'video')
    audio = next(s for s in streams if s['codec_type'] == 'audio')
    if (video['codec_name'] != 'h264' or video['pix_fmt'] != 'yuv420p'
            or video['profile'] not in ('Constrained Baseline', 'Baseline', 'Main', 'High')
            or not 0 < video['level'] <= 41):
        raise ValueError('Expected 8-bit H.264 at Level 4.1 or below')
    rate = Fraction(video['avg_frame_rate'])
    if not 12 <= rate <= 30 or abs(rate - Fraction(video['r_frame_rate'])) > 0.1:
        raise ValueError('Expected regular video frames at 12–30 fps')
    if audio['codec_name'] != 'aac' or audio['profile'] != 'LC':
        raise ValueError('Expected AAC-LC narration')
    # Only inspect top-level MP4 boxes. Fast start requires moov before mdat.
    with path.open('rb') as media:
        while header := media.read(8):
            size = int.from_bytes(header[:4], 'big')
            tag = header[4:]
            if tag == b'moov':
                return
            if tag == b'mdat' or len(header) != 8 or size < 8:
                break
            media.seek(size - 8, 1)
    raise ValueError('Missing fast-start metadata')


root = Path(__file__).resolve().parents[2]
catalog = subprocess.check_output([
    'node', '-p', "JSON.stringify(require('./catalog.js').chapters.flatMap(c => c.features.map(f => f.id)))"
], cwd=root)
lessons = json.loads(catalog)
for lesson in lessons:
    try:
        check(root / 'media' / (lesson + '.mp4'))
    except Exception as error:
        raise SystemExit(f'{lesson}: {error}') from error
print(f'Checked {len(lessons)} tour lessons.')
