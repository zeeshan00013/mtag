import Link from "next/link";
import Image from "next/image";
import { Fragment } from "react";

/*
  Tiny markdown renderer for page content (server-side, no dependencies).

  Blocks (separated by a blank line):
    ### Heading        -> <h3>
    - item            -> <ul>
    1. item           -> <ol>
    | a | b |         -> <table> (first row = header, then a |---| row)
    > text            -> highlighted note
    ![alt](/src.webp) -> responsive image (1200x630)
    {{name}}          -> component from the `components` prop
    anything else     -> <p>
  Inline: **bold**, [text](/internal) or [text](https://external)
*/

export function slugify(s) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function Inline({ text }) {
  const parts = [];
  const re = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0;
  let m;
  let k = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    if (m[1] !== undefined) {
      parts.push(<strong key={k++}>{m[1]}</strong>);
    } else {
      const href = m[3];
      const label = m[2];
      if (/^https?:\/\//.test(href)) {
        parts.push(
          <a key={k++} href={href} target="_blank" rel="noopener noreferrer" className="link">
            {label}
          </a>
        );
      } else if (href.startsWith("mailto:") || href.startsWith("tel:")) {
        parts.push(
          <a key={k++} href={href} className="link">
            {label}
          </a>
        );
      } else {
        parts.push(
          <Link key={k++} href={href} className="link">
            {label}
          </Link>
        );
      }
    }
    last = re.lastIndex;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

function splitRow(line) {
  return line
    .trim()
    .replace(/^\||\|$/g, "")
    .split("|")
    .map((c) => c.trim());
}

export default function Markdown({ source, components = {} }) {
  if (!source) return null;
  const blocks = source
    .trim()
    .split(/\n\s*\n/)
    .map((b) => b.split("\n").map((l) => l.trimEnd()).filter((l) => l.trim() !== ""));

  return (
    <>
      {blocks.map((lines, i) => {
        const first = lines[0].trim();

        const comp = first.match(/^\{\{(\w+)\}\}$/);
        if (comp) {
          const C = components[comp[1]];
          return C ? <Fragment key={i}>{C}</Fragment> : null;
        }

        if (first.startsWith("### ")) {
          const t = first.slice(4);
          return (
            <Fragment key={i}>
              <h3 id={slugify(t)}>
                <Inline text={t} />
              </h3>
              {lines.length > 1 && (
                <Markdown source={lines.slice(1).join("\n")} components={components} />
              )}
            </Fragment>
          );
        }

        const img = first.match(/^!\[(.+)\]\((.+)\)$/);
        if (img) {
          return (
            <figure key={i} className="my-6">
              <Image
                src={img[2]}
                alt={img[1]}
                width={1200}
                height={630}
                sizes="(max-width: 768px) 100vw, 768px"
                className="rounded-xl border border-green-100 w-full h-auto"
              />
            </figure>
          );
        }

        if (lines.every((l) => /^\s*- /.test(l))) {
          return (
            <ul key={i}>
              {lines.map((l, j) => (
                <li key={j}>
                  <Inline text={l.replace(/^\s*- /, "")} />
                </li>
              ))}
            </ul>
          );
        }

        if (lines.every((l) => /^\s*\d+\. /.test(l))) {
          return (
            <ol key={i}>
              {lines.map((l, j) => (
                <li key={j}>
                  <Inline text={l.replace(/^\s*\d+\. /, "")} />
                </li>
              ))}
            </ol>
          );
        }

        if (first.startsWith("|")) {
          const head = splitRow(lines[0]);
          const body = lines.slice(2).map(splitRow);
          return (
            <div key={i} className="table-wrap">
              <table>
                <thead>
                  <tr>
                    {head.map((h, j) => (
                      <th key={j} scope="col">
                        <Inline text={h} />
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {body.map((r, j) => (
                    <tr key={j}>
                      {r.map((c, n) => (
                        <td key={n}>
                          <Inline text={c} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }

        if (first.startsWith("> ")) {
          return (
            <div key={i} className="note">
              <Inline text={lines.map((l) => l.replace(/^> ?/, "")).join(" ")} />
            </div>
          );
        }

        return (
          <p key={i}>
            <Inline text={lines.join(" ")} />
          </p>
        );
      })}
    </>
  );
}
