"use client";

import { useState, type ReactNode } from "react";

type Entry = { path: string; roles: string[]; card: ReactNode };
type Props = { entries: Entry[]; options: string[] };

export default function DirectoryFilter({ entries, options }: Props) {
  const [selected, setSelected] = useState("");
  const visible = selected ? entries.filter(entry => entry.roles.includes(selected)) : entries;
  return <>
    <div className="directory-filter">
      <label htmlFor="directory-specialty">Специальность</label>
      <select id="directory-specialty" value={selected} onChange={event => setSelected(event.target.value)}>
        <option value="">Все специальности</option>
        {options.map(role => <option key={role} value={role}>{role[0].toLocaleUpperCase("ru") + role.slice(1)}</option>)}
      </select>
      <span role="status">Специалистов: {visible.length}</span>
    </div>
    <div className="a26-docs-grid specialist-directory">{visible.map(entry => entry.card)}</div>
  </>;
}
