"""Readable terminal formatting for the practice autotester."""
import difflib
import os
import re
import signal
import sys

class Report:
    def __init__(self, mode='auto', verbose=False):
        self.colour = mode == 'always' or (mode == 'auto' and sys.stdout.isatty() and 'NO_COLOR' not in os.environ and os.environ.get('TERM') != 'dumb')
        self.verbose = verbose

    def paint(self, text, code):
        return f'\033[{code}m{text}\033[0m' if self.colour else str(text)

    def result(self, passed, number, label):
        state = self.paint('PASS', '32') if passed else self.paint('FAIL', '1;31')
        print(f'  {state} {number}: {label}', flush=True)

    def pair(self, actual, expected):
        actual, expected = str(actual), str(expected)
        if self.colour:
            def tokenise(value):
                return re.findall(r'\s+|->|--|-?\d+|\w+|[^\w\s]', value)

            a, e = tokenise(actual), tokenise(expected)
            left, right = [], []
            for kind, i, j, k, l in difflib.SequenceMatcher(a=a, b=e, autojunk=False).get_opcodes():
                left.append(''.join(a[i:j]) if kind == 'equal' else self.paint(''.join(a[i:j]), '1;31'))
                right.append(''.join(e[k:l]) if kind == 'equal' else self.paint(''.join(e[k:l]), '1;32'))
            actual, expected = ''.join(left), ''.join(right)
        print('    '+self.paint('- Actual:   ', '31')+actual)
        print('    '+self.paint('+ Expected: ', '32')+expected)

    def details(self, case, actual, output='', message=''):
        first, _, rest = case['input'].partition('\n')
        print('    Input:      ' + first)
        for line in rest.splitlines():
            print('                ' + line)
        self.pair(actual, case['expected'])
        if message:
            print('    ' + message)
        if output.strip():
            if self.verbose:
                print('    Program output / diagnostic details:')
                for line in output.strip().splitlines()[:150]:
                    print('      ' + line)
            else:
                print('    Use --verbose to see program output and diagnostic details.')
        print(flush=True)

    def exit_failure(self, case, returncode, output):
        if returncode < 0:
            name = signal.Signals(-returncode).name
            actual = '<program crashed before returning a result>'
            message = f'Terminated by {name}. Try --sanitize for memory-error details.'
        else:
            actual = '<program exited without a readable result>'
            message = f'Program exited with status {returncode}.'
            for line in output.splitlines():
                if 'ERROR: AddressSanitizer:' in line or 'runtime error:' in line:
                    actual = '<memory error>'
                    message = line
                    break
        self.details(case, actual, output, message)
