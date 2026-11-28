import { Invoice } from "../types/invoiceType.ts";

interface InvoiceRowProps {
    data?: Invoice;
}

export default function InvoiceRow({ data }: InvoiceRowProps) {
    if (!data) {
        return null;
    }

    return (
        <tr>
            <td>{data.customer?.name ?? "Sem cliente"}</td>
            <td>{data.amount}</td>
            <td>{data.issueDate}</td>
            <td>{data.dueDate}</td>
            <td>{data.status === "paid" ? "Paga" : "Pendente"}</td>
        </tr>
    );
}