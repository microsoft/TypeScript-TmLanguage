import fs = require('fs');
import path = require('path');
import assert = require('assert');
import { describe, it, before, after } from 'node:test';
import { parseRawGrammar } from 'vscode-textmate';
import build = require('./build');

const generatedFolder = path.join(__dirname, 'generated');
const baselineFolder = path.join(__dirname, 'baselines');
const casesFolder = path.join(__dirname, 'cases');

function ensureCleanGeneratedFolder() {
    if (fs.existsSync(generatedFolder)) {
        for (const fileName of fs.readdirSync(generatedFolder)) {
            fs.unlinkSync(path.join(generatedFolder, fileName));
        }
        fs.rmdirSync(generatedFolder);
    }
    fs.mkdirSync(generatedFolder);
}

// Ensure generated folder
ensureCleanGeneratedFolder();

// The declaration start requires a binding on the same line, so the scope
// baselines alone cannot exercise the end rule immediately after the keyword.
it('keeps the end of a using keyword distinct from the end of a property name', async () => {
    const onig = await build.vscodeOnigurumaLib;
    for (const file of ['TypeScript.tmLanguage', 'TypeScriptReact.tmLanguage']) {
        const grammar = parseRawGrammar(fs.readFileSync(path.join(__dirname, '..', file), 'utf8'), file);
        const declaration = grammar.repository['var-expr'].patterns?.find(rule => rule.begin?.includes('using'));
        assert.ok(declaration?.end, file);
        const scanner = onig.createOnigScanner([declaration.end]);
        try {
            const atEnd = (line: string) => scanner.findNextMatchSync(line, line.length, 0);
            for (const line of ['using', 'await using', 'await\tusing']) {
                assert.strictEqual(atEnd(line), null, line);
            }
            assert.ok(atEnd('obj.using'));
        } finally {
            scanner.dispose?.();
        }
    }
});

// Generate the new baselines
for (const fileName of fs.readdirSync(casesFolder)) {
    describe("Generating baseline for " + fileName, () => {
        let wholeBaseline: string;
        let parsedFileName: path.ParsedPath;

        before(async () => {
            const text = fs.readFileSync(path.join(casesFolder, fileName), 'utf8');
            parsedFileName  = path.parse(fileName);
            wholeBaseline = await build.generateScopes(text, parsedFileName);
        });
        after(() => {
            wholeBaseline = undefined!;
            parsedFileName = undefined!;
        });

        it('Comparing baseline', () => {
            assertBaselinesMatch(parsedFileName.name + '.baseline.txt', wholeBaseline);
        });
    });
}

function assertBaselinesMatch(file: string, generatedText: string) {
    const generatedFileName = path.join(generatedFolder, file);
    fs.writeFileSync(generatedFileName, generatedText);

    const baselineFile = path.join(baselineFolder, file);
    if (fs.existsSync(baselineFile)) {
        assert.equal(generatedText, fs.readFileSync(baselineFile, 'utf8'), "Expected baselines to match: " + file);
    } else {
        assert.fail("New generated baseline");
    }
}
