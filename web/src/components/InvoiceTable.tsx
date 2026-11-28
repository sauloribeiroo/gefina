import { Invoice } from "../types/invoiceType.ts";
import InvoiceRow from "./InvoiceRow.tsx";

interface InvoiceTableProps {
    datas: Invoice[];
}

export default function InvoiceTable({ datas }: InvoiceTableProps) {
    return (
        <table>
            <thead>
                <tr>
                    <th>Cliente</th>
                    <th>Valor</th>
                    <th>Emissão</th>
                    <th>Vencimento</th>
                    <th>Status</th>
                </tr>
            </thead>
            <tbody>
                {Array.isArray(datas) &&
                    datas.map((invoice) => (
                        <InvoiceRow key={invoice.id} data={invoice} />
                    ))}
            </tbody>
        </table>
    );
}