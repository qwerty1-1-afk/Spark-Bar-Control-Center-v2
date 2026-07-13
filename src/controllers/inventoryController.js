import {
    getInventory,
    addInventoryItem,
    updateInventoryItem,
    deleteInventoryItem,
    getInventoryCategories
} from "../services/inventoryService";

export async function loadInventory(setItems, setCategories) {

    const items = await getInventory();
    const categories = await getInventoryCategories();

    setItems(items);
    setCategories(categories);

}

export async function createInventoryItem(addItem, item) {

    const created = await addInventoryItem(item);

    addItem(created);

}

export async function editInventoryItem(updateItem, selectedItem, updates) {

    await updateInventoryItem(selectedItem.id, updates);

    updateItem({

        ...selectedItem,

        ...updates

    });

}

export async function removeInventoryItem(removeItem, item) {

    await deleteInventoryItem(item.id);

    removeItem(item.id);

}
