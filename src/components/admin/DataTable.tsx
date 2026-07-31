import type { ReactNode } from 'react';
import { ArrowUp, ArrowDown } from 'lucide-react';

interface Column<T> {
  key: string;
  label: string;
  render: (row: T) => ReactNode;
  className?: string;
}

interface DataTableProps<T> {
  columns: Column<T>[];
  rows: T[];
  getId: (row: T) => string;
  getOrder: (row: T) => number;
  onMove: (id: string, direction: 'up' | 'down') => void;
  actions: (row: T) => ReactNode;
}

export function DataTable<T>({
  columns,
  rows,
  getId,
  getOrder,
  onMove,
  actions,
}: DataTableProps<T>) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-card">
      <div className="overflow-x-auto">
        <table className="w-full text-start text-sm">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50/60 text-xs font-semibold uppercase tracking-wider text-slate-400">
              <th className="w-20 px-4 py-3 text-start">Order</th>
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={`px-4 py-3 text-start ${col.className ?? ''}`}
                >
                  {col.label}
                </th>
              ))}
              <th className="w-32 px-4 py-3 text-end">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {rows.map((row, i) => {
              const id = getId(row);
              const isFirst = i === 0;
              const isLast = i === rows.length - 1;
              return (
                <tr key={id} className="transition-colors hover:bg-slate-50/50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-100 text-xs font-bold text-slate-500">
                        {getOrder(row)}
                      </span>
                      <div className="flex flex-col">
                        <button
                          onClick={() => onMove(id, 'up')}
                          disabled={isFirst}
                          className="text-slate-400 transition-colors hover:text-brand-blue disabled:opacity-30"
                          aria-label="Move up"
                        >
                          <ArrowUp className="h-3.5 w-3.5" />
                        </button>
                        <button
                          onClick={() => onMove(id, 'down')}
                          disabled={isLast}
                          className="text-slate-400 transition-colors hover:text-brand-blue disabled:opacity-30"
                          aria-label="Move down"
                        >
                          <ArrowDown className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </td>
                  {columns.map((col) => (
                    <td key={col.key} className={`px-4 py-3 ${col.className ?? ''}`}>
                      {col.render(row)}
                    </td>
                  ))}
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1.5">
                      {actions(row)}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function RowActions({
  onEdit,
  onDelete,
}: {
  onEdit: () => void;
  onDelete: () => void;
}) {
  return (
    <>
      <button
        onClick={onEdit}
        className="rounded-lg px-3 py-1.5 text-xs font-semibold text-brand-blue transition-colors hover:bg-brand-blue/10"
      >
        Edit
      </button>
      <button
        onClick={onDelete}
        className="rounded-lg px-3 py-1.5 text-xs font-semibold text-red-500 transition-colors hover:bg-red-50"
      >
        Delete
      </button>
    </>
  );
}
