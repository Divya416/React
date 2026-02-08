import TableRow from "./TableRow";
import { calculateGrandTotal } from "../utils";
import './Table.css'

const Table = ({ rows, setRows }) => {
    const grandTotal = calculateGrandTotal(rows);

    return (
        <div className="table-container">
            <table className="table-body">
                <thead>
                    <tr>
                        <th>Label</th>
                        <th>Value</th>
                        <th>Input</th>
                        <th>Allocation %</th>
                        <th>Allocation Val</th>
                        <th>Variance %</th>
                    </tr>
                </thead>
                <tbody>
                    {rows.map((row) => (
                        <TableRow
                            key={row.id}
                            row={row}
                            level={0}
                            updateRows={setRows}
                            rows={rows}
                        />
                    ))}
                    <tr style={{ fontWeight: "bold" }}>
                        <td>Grand Total</td>
                        <td>{grandTotal.toFixed(2)}</td>
                        <td colSpan="4" />
                    </tr>
                </tbody>
            </table>
        </div>
    );
};

export default Table;
