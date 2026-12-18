import ast
import contextlib
import io
import runpy
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
trace = runpy.run_path(str(ROOT / 'curriculum/build.py'))['trace']


class FixedExamples(unittest.TestCase):
    def test_examples(self):
        import json
        examples = json.loads((ROOT / 'dist/compiled.js').read_text().removeprefix('export default '))['examples']
        sources = ['print("Hello World")', 'price = 7\nprint(price * 5)', 'def double(x):\n    return 2 * x\nprint(double(6))']
        self.assertEqual([e['source'] for e in examples], sources)
        for code, result, record in zip(sources, ['Hello World', '35', '12'], examples):
            self.assertEqual(trace(code), record)
            with contextlib.redirect_stdout(io.StringIO()) as out:
                exec(compile(ast.parse(code), '<test>', 'exec'), {})
            self.assertEqual(out.getvalue().strip(), result)

    def test_invalid_source(self):
        with self.assertRaises(SyntaxError):
            trace('if True print(4)')


if __name__ == '__main__':
    unittest.main()
