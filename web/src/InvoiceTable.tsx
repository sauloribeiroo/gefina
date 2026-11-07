import { Invoice } from './invoiceType.ts'
import InvoiceRow from './InvoiceRow.tsx';

interface InvoiceTableProps {
    datas: Invoice[];
}

export default function InvoiceTable(props) {
    return <table>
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
            {props.datas.map(invoice => <InvoiceRow key={invoice.id} data={invoice} />)}
        </tbody>
        <InvoiceRow data={props.datas[0]} />
        <InvoiceRow data={props.datas[1]} />
        <InvoiceRow data={props.datas[2]} />
    </table>
}