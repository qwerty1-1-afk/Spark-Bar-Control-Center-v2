import { useEffect, useState } from "react";

const emptyItem = {
    name: "",
    category: "",
    stock: "",
    unit: ""
};

export default function InventoryDialog({

    open,
    item,
    onSave,
    onClose

}) {

    const [form, setForm] = useState(emptyItem);

    useEffect(() => {

        if (item) {

            setForm(item);

        } else {

            setForm(emptyItem);

        }

    }, [item]);

    if (!open) {

        return null;

    }

    function update(field, value) {

        setForm(current => ({
            ...current,
            [field]: value
        }));

    }

    function submit() {

        if (
            !form.name.trim() ||
            !form.category.trim() ||
            !form.unit.trim()
        ) {

            alert("Please complete all fields.");

            return;

        }

        onSave({

            ...form,

            stock: Number(form.stock)

        });

    }

    return (

        <div className="dialog-overlay">

            <div className="dialog">

                <h2>

                    {item ? "Edit Item" : "Add Item"}

                </h2>

                <input
                    className="inventory-search"
                    placeholder="Item Name"
                    value={form.name}
                    onChange={e => update("name", e.target.value)}
                />

                <input
                    className="inventory-search"
                    placeholder="Category"
                    value={form.category}
                    onChange={e => update("category", e.target.value)}
                />

                <input
                    className="inventory-search"
                    placeholder="Stock"
                    type="number"
                    value={form.stock}
                    onChange={e => update("stock", e.target.value)}
                />

                <input
                    className="inventory-search"
                    placeholder="Unit"
                    value={form.unit}
                    onChange={e => update("unit", e.target.value)}
                />

                <div
                    style={{
                        display: "flex",
                        gap: "12px",
                        marginTop: "20px"
                    }}
                >

                    <button
                        className="primary-btn"
                        onClick={submit}
                    >

                        Save

                    </button>

                    <button
                        className="logout"
                        onClick={onClose}
                    >

                        Cancel

                    </button>

                </div>

            </div>

        </div>

    );

}
