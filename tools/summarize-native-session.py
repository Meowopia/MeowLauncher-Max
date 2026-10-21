"""Summarize existing native receipts; never read credentials or packet payloads."""
from pathlib import Path
import argparse, json, re


def summarize(data, instance):
    data, instance = Path(data), Path(instance)
    if instance.resolve().parent != (data / 'instances').resolve():
        raise ValueError('Instance must be an immediate child of this data/instances')
    def text(path):
        return path.read_text(encoding='utf-8', errors='replace') if path.is_file() else ''
    def receipt(name, fields):
        raw = json.loads(text(instance / name) or '{}')
        return {k: raw[k] for k in fields if k in raw}
    client = text(instance / 'client.log')
    ready = None
    for line in client.splitlines():
        if 'CLIENTHOST_READY_V1 ' in line:
            raw = json.loads(line.split('CLIENTHOST_READY_V1 ', 1)[1])
            ready = {k: raw.get(k) for k in ('hostPid', 'clientPid', 'isolated', 'networkSelfTest', 'jobAssigned', 'resumed')}
    native = receipt('native-exit.json', ('pid', 'exitCodeUnsigned', 'exitCodeHex', 'launcherCancelRequested', 'verifiedImageSha256', 'werStatus', 'recordedAtUnixSeconds'))
    host = receipt('host-exit.json', ('hostExitCode', 'launcherCancelRequested', 'waitFailed', 'recordedAtUnixSeconds'))
    # Global bridge logs can include several sessions. Attribute only observations
    # within this client's verified lifetime; do not assume the latest log is ours.
    started_match = re.search(r'instance-\d+-(\d+)$', instance.name)
    start_ms = int(started_match[1]) // 1_000_000 if started_match else None
    end_ms = int(native['recordedAtUnixSeconds']) * 1000 + 999 if 'recordedAtUnixSeconds' in native else None
    flows = []
    for line in text(data / 'bridge-flow-events.log').splitlines():
        fields = dict(re.findall(r'(\w+)=(\S+)', line))
        try:
            utc = int(fields['utc_ms'])
            if start_ms is None or utc < start_ms or (end_ms is not None and utc > end_ms):
                continue
            row = {k: int(fields[k]) for k in ('utc_ms', 'connection', 'elapsed_ms', 'local', 'upstream', 'read_bytes', 'written_bytes')}
            row.update({k: fields[k] for k in ('directory', 'side', 'event', 'category')})
            flows.append(row)
        except (KeyError, ValueError):
            continue
    traffic = [f for f in flows if f['directory'] == 'false' and f['read_bytes'] > 0 and f['written_bytes'] > 0]
    strict_ready = bool(ready and all(ready.get(k) is True for k in ('isolated', 'networkSelfTest', 'jobAssigned', 'resumed')))
    stage = 'native-game-traffic-observed' if strict_ready and traffic else 'native-client-ready' if strict_ready else 'native-readiness-not-proven'
    return dict(schema=1, instance=instance.name, stage=stage, strictReady=ready,
                nativeExit=native, hostExit=host, flowObservations=flows,
                gameTrafficObserved=bool(traffic), noPayloadOrCredentialsRead=True,
                gameplayAcceptanceProven=False,
                interpretation=[
                    'Directory upstream EOF followed by local reset alone does not identify a game failure.',
                    'Native exit code zero and no WER match do not establish successful gameplay or a crash cause.',
                    'Game traffic after strict readiness rules out a claim that no client was started.',
                ])


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('data', type=Path)
    parser.add_argument('instance', type=Path)
    parser.add_argument('output', type=Path)
    args = parser.parse_args()
    report = summarize(args.data, args.instance)
    args.output.write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding='utf-8')
    print(json.dumps({'stage': report['stage'], 'gameTrafficObserved': report['gameTrafficObserved'], 'gameplayAcceptanceProven': False, 'output': str(args.output)}))
