import type { ReactNode } from 'react';

function inline(text: string): ReactNode[] {
  const tokenPattern = /(\[[^\]]+\]\(https?:\/\/[^)]+\)|https?:\/\/\S+|\*\*[^*]+\*\*|`[^`]+`)/g;
  return text.split(tokenPattern).filter(Boolean).map((part, index) => {
    const link = part.match(/^\[([^\]]+)\]\((https?:\/\/[^)]+)\)$/);
    if (link) return <a className="textlink" href={link[2]} target="_blank" rel="noreferrer" key={index}>{link[1]}</a>;
    if (/^https?:\/\//.test(part)) return <a className="textlink" href={part} target="_blank" rel="noreferrer" key={index}>{part}</a>;
    if (part.startsWith('**') && part.endsWith('**')) return <strong key={index}>{part.slice(2, -2)}</strong>;
    if (part.startsWith('`') && part.endsWith('`')) return <code key={index}>{part.slice(1, -1)}</code>;
    return <span key={index}>{part}</span>;
  });
}

export default function DraftMarkdown({ source }: { source: string }) {
  const lines = source.split(/\r?\n/);
  const blocks: ReactNode[] = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i].trim();
    if (!line) { i++; continue; }
    if (/^\|?\s*:?-{3,}/.test(line)) { i++; continue; }
    if (line.startsWith('|')) {
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        const row = lines[i].trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map(cell => cell.trim());
        if (!row.every(cell => /^:?-{3,}:?$/.test(cell))) rows.push(row);
        i++;
      }
      if (rows.length) blocks.push(<div className="table-scroll" key={blocks.length}><table className="draft-table"><tbody>{rows.map((row, ri)=><tr key={ri}>{row.map((cell, ci)=>ri===0?<th key={ci}>{inline(cell)}</th>:<td key={ci}>{inline(cell)}</td>)}</tr>)}</tbody></table></div>);
      continue;
    }
    if (line.startsWith('# ')) { blocks.push(<h1 key={blocks.length}>{inline(line.slice(2))}</h1>); i++; continue; }
    if (line.startsWith('## ')) { blocks.push(<h2 key={blocks.length}>{inline(line.slice(3))}</h2>); i++; continue; }
    if (line.startsWith('### ')) { blocks.push(<h3 key={blocks.length}>{inline(line.slice(4))}</h3>); i++; continue; }
    if (line.startsWith('> ')) { blocks.push(<blockquote key={blocks.length}>{inline(line.slice(2))}</blockquote>); i++; continue; }
    if (/^- /.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*- /.test(lines[i])) { items.push(lines[i].trim().slice(2)); i++; }
      blocks.push(<ul key={blocks.length}>{items.map((item, index)=><li key={index}>{inline(item)}</li>)}</ul>);
      continue;
    }
    if (/^\d+\. /.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*\d+\. /.test(lines[i])) { items.push(lines[i].trim().replace(/^\d+\. /,'')); i++; }
      blocks.push(<ol key={blocks.length}>{items.map((item,index)=><li key={index}>{inline(item)}</li>)}</ol>);
      continue;
    }
    const paragraph = [line];
    i++;
    while (i < lines.length && lines[i].trim() && !/^(#{1,3} |>|- |\d+\. |\|)/.test(lines[i].trim())) { paragraph.push(lines[i].trim()); i++; }
    blocks.push(<p key={blocks.length}>{inline(paragraph.join(' '))}</p>);
  }
  return <div className="draft-markdown">{blocks}</div>;
}
