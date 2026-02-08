import  { useState } from "react";
import { updateValueByPercentage, updateValueDirectly } from "../utils";

const TableRow = ({ row, level, updateRows, rows }) => {
  const [input, setInput] = useState("");

  const handlePercentageChange = () => {
    const updatedRows = updateValueByPercentage(rows, row.id, parseFloat(input));
    updateRows(updatedRows);
  };

  const handleValChange = () => {
    const updatedRows = updateValueDirectly(rows, row.id, parseFloat(input));
    updateRows(updatedRows);
  };

  const variance = ((row.value - row.originalValue) / row.originalValue) * 100;  
  const isDisabled = input === "" || isNaN(Number(input));


  return (
    <>
      <tr>
        <td style={{ padding: 10 }}>{ level === 1 ? `-- ${row.label}`: row.label}</td>
        <td>{row.value.toFixed(2)}</td>
        <td>
          <input
            type="number"
            value={input}
            onChange={(e) => setInput(e.target.value)}
           placeholder={row.value.toFixed(2)} 
          />
        </td>
        <td>
          <button disabled={isDisabled} onClick={handlePercentageChange}>%</button>
        </td>
        <td>
          <button disabled={isDisabled} onClick={handleValChange}>Val</button>
        </td>
        <td>{isNaN(variance) ? "0%" : `${variance.toFixed(2)}%`}</td>
      </tr>
      {row.children &&
        row.children.map((child) => (
          <TableRow
            key={child.id}
            row={child}
            level={level + 1}
            updateRows={updateRows}
            rows={rows}
          />
        ))}
    </>
  );
};

export default TableRow;
