"""Build iPhone-compatible HLS for the current tour catalog. Requires FFmpeg and Node."""
import argparse
from concurrent.futures import ThreadPoolExecutor
import hashlib
import json
import os
from pathlib import Path
import re
import subprocess
from tempfile import TemporaryDirectory


root = Path(__file__).resolve().parents[2]
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--ffmpeg', default='ffmpeg')
args = parser.parse_args()
revision_file = (root / 'media-revisions.js').read_text(encoding='utf-8')
revisions = json.loads(revision_file.partition('=')[2].strip().removesuffix(';'))
catalog = json.loads(subprocess.check_output([
    'node', '-p', "JSON.stringify(require('./catalog.js').chapters.flatMap(c => c.features.map(f => f.id)))"
], cwd=root))


def make_direct_video(directory):
    direct = directory / 'mobile.mp4'
    if direct.exists():
        return
    with TemporaryDirectory(dir=directory) as temporary:
        output = Path(temporary) / 'mobile.mp4'
        subprocess.run([args.ffmpeg, '-hide_banner', '-loglevel', 'error', '-xerror',
                        '-i', str(directory / 'lesson.m3u8'), '-map', '0:v:0', '-map', '0:a:0',
                        '-c', 'copy', '-movflags', '+faststart', str(output)], check=True)
        os.replace(output, direct)


def build(lesson):
    revision = revisions[lesson]
    if not re.fullmatch(r'[a-z0-9-]+', lesson) or not re.fullmatch(r'[0-9a-f]{16}', revision):
        raise ValueError('Invalid lesson or revision')
    source = root / 'media' / (lesson + '.mp4')
    dest = root / 'streams' / lesson / revision
    digest = hashlib.sha256(source.read_bytes()).hexdigest()
    if dest.exists():
        if (dest / 'source.sha256').read_text().strip() != digest:
            raise ValueError(f'{lesson}: update the media revision before rebuilding')
        make_direct_video(dest)
        return
    dest.parent.mkdir(parents=True, exist_ok=True)
    with TemporaryDirectory(dir=dest.parent) as temporary:
        staging = Path(temporary) / 'stream'
        staging.mkdir()
        # Separate segments can be fetched with ordinary GETs, without byte-range support.
        subprocess.run([
            args.ffmpeg, '-hide_banner', '-loglevel', 'error', '-xerror', '-threads', '1', '-i', str(source),
            '-map', '0:v:0', '-map', '0:a:0', '-filter_threads', '1',
            '-vf', 'scale=960:720:force_original_aspect_ratio=decrease:force_divisible_by=2,setsar=1',
            '-c:v', 'libx264', '-threads:v', '2', '-profile:v', 'baseline', '-level:v', '3.1',
            '-pix_fmt', 'yuv420p', '-preset', 'veryfast', '-crf', '19', '-maxrate', '1800k',
            '-bufsize', '2400k', '-force_key_frames', 'expr:gte(t,n_forced*6)', '-c:a', 'copy',
            '-f', 'hls', '-hls_time', '6', '-hls_playlist_type', 'vod', '-hls_flags', 'independent_segments',
            '-hls_segment_type', 'fmp4', '-hls_fmp4_init_filename', 'init.mp4',
            '-hls_segment_filename', 'part-%03d.mp4', 'lesson.m3u8'
        ], cwd=staging, check=True)
        playlist = (staging / 'lesson.m3u8').read_text()
        assert '#EXT-X-ENDLIST' in playlist and '#EXT-X-BYTERANGE' not in playlist
        children = [line for line in playlist.splitlines() if line and not line.startswith('#')]
        assert children and all((staging / name).is_file() for name in ['init.mp4', *children])
        (staging / 'source.sha256').write_text(digest + '\n', encoding='ascii')
        make_direct_video(staging)
        os.replace(staging, dest)


with ThreadPoolExecutor(max_workers=4) as pool:
    for n, _ in enumerate(pool.map(build, catalog), 1):
        if n % 40 == 0 or n == len(catalog):
            print(f'Mobile streams ready: {n}/{len(catalog)}', flush=True)
