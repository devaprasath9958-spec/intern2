import React from 'react';

export default function DataTable({
  columns,
  rows,
  emptyText = 'No records found.',
  renderMobileCard,
}) {
  return (
    <>
      <div className={`${renderMobileCard ? 'd-none d-md-block ' : ''}ta-table-wrap ta-scrollbar`}>
        <table className="table ta-table">
          <thead>
            <tr>
              {columns.map((col) => (
                <th key={col.key} className={col.headerClassName || ''}>
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="text-center text-muted py-4">
                  {emptyText}
                </td>
              </tr>
            ) : (
              rows.map((row, idx) => (
                <tr key={row.id || idx}>
                  {columns.map((col) => (
                    <td key={col.key} className={col.cellClassName || ''}>
                      {col.render ? col.render(row) : row[col.key]}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {renderMobileCard && (
        <div className="d-md-none d-flex flex-column gap-3">
          {rows.length === 0 ? (
            <div className="text-center text-muted py-4 small">{emptyText}</div>
          ) : (
            rows.map((row, idx) => (
              <React.Fragment key={row.id || idx}>{renderMobileCard(row)}</React.Fragment>
            ))
          )}
        </div>
      )}
    </>
  );
}
