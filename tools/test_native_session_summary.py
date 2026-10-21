import importlib.util, json, tempfile, unittest
from pathlib import Path

spec = importlib.util.spec_from_file_location('summary', Path(__file__).with_name('summarize-native-session.py'))
summary = importlib.util.module_from_spec(spec)
spec.loader.exec_module(summary)


class SummaryTests(unittest.TestCase):
    def test_no_readiness_or_directory_eof_is_not_game_success(self):
        with tempfile.TemporaryDirectory() as tmp:
            data = Path(tmp); instance = data/'instances/instance-7-1000000000000'; instance.mkdir(parents=True)
            (data/'bridge-flow-events.log').write_text('utc_ms=1001000 connection=1 elapsed_ms=80 local=7002 upstream=27001 directory=true side=Upstream event=ReadEof category=eof read_bytes=3602 written_bytes=65\n')
            result = summary.summarize(data, instance)
            self.assertEqual(result['stage'], 'native-readiness-not-proven')
            self.assertFalse(result['gameTrafficObserved'])
            self.assertFalse(result['gameplayAcceptanceProven'])

    def test_actual_traffic_zero_exit_and_other_session_are_distinguished(self):
        with tempfile.TemporaryDirectory() as tmp:
            data = Path(tmp); instance = data/'instances/instance-7-1000000000000'; instance.mkdir(parents=True)
            ready = dict(hostPid=7, clientPid=8, isolated=True, networkSelfTest=True, jobAssigned=True, resumed=True)
            (instance/'client.log').write_text('CLIENTHOST_READY_V1 '+json.dumps(ready))
            (instance/'native-exit.json').write_text(json.dumps(dict(exitCodeUnsigned=0, recordedAtUnixSeconds=1100)))
            line = 'connection=2 elapsed_ms=100 local=27004 upstream=27004 directory=false side=Local event=ReadError category=reset read_bytes=40 written_bytes=70\n'
            (data/'bridge-flow-events.log').write_text('utc_ms=1001000 '+line+'utc_ms=2001000 '+line)
            result = summary.summarize(data, instance)
            self.assertEqual(result['stage'], 'native-game-traffic-observed')
            self.assertEqual(len(result['flowObservations']), 1)
            self.assertEqual(result['nativeExit']['exitCodeUnsigned'], 0)
            self.assertFalse(result['gameplayAcceptanceProven'])


if __name__ == '__main__': unittest.main()
