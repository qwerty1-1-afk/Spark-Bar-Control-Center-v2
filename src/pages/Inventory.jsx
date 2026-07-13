import { useEffect, useMemo, useState } from "react";

import InventoryTable from "../components/tables/InventoryTable";
import InventoryToolbar from "../components/ui/InventoryToolbar";
import InventoryStats from "../components/cards/InventoryStats";
import InventoryDialog from "../components/dialogs/InventoryDialog";

import {
    loadInventory,
    createInventoryItem,
    editInventoryItem
} from "../controllers/inventoryController";

import { useInventoryStore } from "../store/inventoryStore";

export default function Inventory() {

    const items = useInventoryStore(state => state.items);
    const setItems = useInventoryStore(state => state.setItems);
    const addItem = useInventoryStore(state => state.addItem);
    const updateItem = useInventoryStore(state => state.updateItem);

    const [categories, setCategories] = useState([]);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");

    const [dialogOpen, setDialogOpen] = useState(false);
    const [selectedItem, setSelectedItem] = useState(null);

    useEffect(() => {

        loadInventory(
            setItems,
            setCategories
        );

    }, [setItems]);

    const filtered = useMemo(() => {

        return items.filter(item => {

            const searchMatch =
                item.name.toLowerCase().includes(search.toLowerCase()) ||
                item.category.toLowerCase().includes(search.toLowerCase());

            const categoryMatch =
                category === "All" ||
                item.category === category;

            return searchMatch && categoryMatch;

        });

    }, [items, search, category]);

    function handleAdd() {

        setSelectedItem(null);
        setDialogOpen(true);

    }

    function handleEdit(item) {

        setSelectedItem(item);
        setDialogOpen(true);

    }

    function handleDelete(item) {

        console.log("Delete", item);

    }

    async function handleSave(item) {

        if (selectedItem) {

            await editInventoryItem(
                updateItem,
                selectedItem,
                item
            );

        } else {

            await createInventoryItem(
                addItem,
                item
            );

        }

        setDialogOpen(false);

    }

    return (

        <>

            <div className="page-title">

                <div>

                    <h2>Inventory Manager</h2>

                    <p>

                        Manage inventory and monitor stock.

                    </p>

                </div>

            </div>

            <InventoryStats items={filtered} />

            <div className="dashboard-panel">

                <InventoryToolbar
                    search={search}
                    onSearchChange={setSearch}
                    category={category}
                    onCategoryChange={setCategory}
                    categories={categories}
                    onAdd={handleAdd}
                />

                <InventoryTable
                    items={filtered}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                />

            </div>

            <InventoryDialog
                open={dialogOpen}
                item={selectedItem}
                onSave={handleSave}
                onClose={() => setDialogOpen(false)}
            />

        </>

    );

}
