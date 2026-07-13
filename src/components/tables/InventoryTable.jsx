import { Pencil, Trash2 } from "lucide-react";

function getStatus(stock) {

    if (stock <= 0)
        return { label: "Out of Stock", className: "stock-out" };

    if (stock <= 10)
        return { label: "Low Stock", className: "stock-low" };

    return { label: "In Stock", className: "stock-good" };

}

export default function InventoryTable({

    items,
    onEdit,
    onDelete

}) {

    return (

        <table className="inventory-table">

            <thead>

                <tr>

                    <th>Item</th>
                    <th>Category</th>
                    <th>Stock</th>
                    <th>Unit</th>
                    <th>Status</th>
                    <th>Actions</th>

                </tr>

            </thead>

            <tbody>

                {

                    items.map(item => {

                        const status = getStatus(item.stock);

                        return (

                            <tr key={item.id}>

                                <td>{item.name}</td>

                                <td>{item.category}</td>

                                <td>{item.stock}</td>

                                <td>{item.unit}</td>

                                <td>

                                    <span className={status.className}>

                                        {status.label}

                                    </span>

                                </td>

                                <td className="inventory-actions">

                                    <button
                                        className="table-action edit-action"
                                        onClick={() => onEdit(item)}
                                    >

                                        <Pencil size={16} />

                                    </button>

                                    <button
                                        className="table-action delete-action"
                                        onClick={() => onDelete(item)}
                                    >

                                        <Trash2 size={16} />

                                    </button>

                                </td>

                            </tr>

                        );

                    })

                }

            </tbody>

        </table>

    );

}
