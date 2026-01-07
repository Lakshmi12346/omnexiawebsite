export default function DataTable({ columns, data }) {
  return (
    <table className="w-full text-sm">
      <thead className="bg-gray-100 border-b">
        <tr>
          <th className="px-2">
            <input type="checkbox" />
          </th>
          {columns.map((col) => (
            <th key={col} className="px-3 py-2 text-left">
              {col}
            </th>
          ))}
        </tr>
      </thead>

      <tbody>
        {data.map((row) => (
          <tr key={row.id} className="border-b hover:bg-gray-50">
            <td className="px-2">
              <input type="checkbox" />
            </td>
            {columns.map((col) => (
              <td key={col} className="px-3 py-2">
                {row[col]}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
