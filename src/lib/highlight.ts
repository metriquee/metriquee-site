/**
 * Lightweight code highlighter — ported 1:1 from Metriquee Site.dc.html `hi()`.
 * Returns an HTML string of <span> tokens, rendered via dangerouslySetInnerHTML.
 * Input is always locally-authored sample code (never user input).
 */
export function hi(code: string, lang: string): string {
  const C = {
    comment: '#5a616e',
    str: '#3fc7cb',
    num: '#e0b15a',
    kw: '#b083e8',
    fn: '#4a97ff',
    cmd: '#3fc7cb',
    plain: '#c9ccd2',
  };
  const keywords = new Set([
    'const', 'let', 'var', 'new', 'return', 'import', 'from', 'package', 'public', 'private',
    'protected', 'void', 'using', 'await', 'async', 'class', 'func', 'def', 'val', 'fun',
    'require', 'if', 'else', 'int', 'string', 'implementation', 'type', 'interface',
    'sealed', 'true', 'false', 'null',
  ]);
  const cmds = new Set([
    'docker', 'dotnet', 'npm', 'pip', 'pip3', 'go', 'curl', 'export', 'mvn', 'gradle',
    'yarn', 'npx', 'pnpm', 'cd', 'cp', 'irm', 'iex',
  ]);
  const hashComment =
    lang === 'bash' || lang === 'python' || lang === 'ruby' || lang === 'powershell';
  const re = /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)|(\/\/[^\n]*)|(\d[\d.]+|\d)|([A-Za-z_$@][\w$]*)/g;
  const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  return String(code)
    .split('\n')
    .map((line) => {
      let html = '';
      const push = (t: string | null, color: string) => {
        if (t != null && t !== '') html += `<span style="color:${color}">${esc(t)}</span>`;
      };
      let work = line;
      let commentTail = '';
      if (hashComment) {
        let hidx = -1;
        for (let k = 0; k < line.length; k++) {
          if (line[k] === '#' && (k === 0 || /\s/.test(line[k - 1]))) {
            hidx = k;
            break;
          }
        }
        if (hidx >= 0) {
          work = line.slice(0, hidx);
          commentTail = line.slice(hidx);
        }
      }
      re.lastIndex = 0;
      let m: RegExpExecArray | null;
      let lastIdx = 0;
      while ((m = re.exec(work)) !== null) {
        if (m.index > lastIdx) push(work.slice(lastIdx, m.index), C.plain);
        const strT = m[1];
        const comT = m[2];
        const numT = m[3];
        const wordT = m[4];
        if (strT != null) push(strT, C.str);
        else if (comT != null) push(comT, C.comment);
        else if (numT != null) push(numT, C.num);
        else if (wordT != null) {
          const before = work.slice(0, m.index);
          const after = work.slice(m.index + wordT.length);
          if (keywords.has(wordT)) push(wordT, C.kw);
          else if (lang === 'bash' && cmds.has(wordT) && before.trim() === '') push(wordT, C.cmd);
          else if (/^\s*\(/.test(after)) push(wordT, C.fn);
          else push(wordT, C.plain);
        }
        lastIdx = m.index + m[0].length;
      }
      if (lastIdx < work.length) push(work.slice(lastIdx), C.plain);
      if (commentTail) push(commentTail, C.comment);
      return html;
    })
    .join('\n');
}
