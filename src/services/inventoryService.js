let inventory = [
    {
        id: 1,
        name: "Coca-Cola",
        category: "Drinks",
        stock: 48,
        unit: "Bottles"
    },
    {
        id: 2,
        name: "Jack Daniels",
        category: "Alcohol",
        stock: 8,
        unit: "Bottles"
    },
    {
        id: 3,
        name: "Burger Bun",
        category: "Kitchen",
        stock: 120,
        unit: "Pieces"
    },
    {
        id: 4,
        name: "French Fries",
        category: "Kitchen",
        stock: 18,
        unit: "Bags"
    },
    {
        id: 5,
        name: "Ice Cubes",
        category: "Bar",
        stock: 2,
        unit: "Boxes"
    }
];

export async function getInventory() {
    return [...inventory];
}

export async function addInventoryItem(item) {

    item.id = Date.now();

    inventory.push(item);

    return item;

}

export async function updateInventoryItem(id, updates) {

    inventory = inventory.map(item =>
        item.id === id
            ? { ...item, ...updates }
            : item
    );

}

export async function deleteInventoryItem(id) {

    inventory = inventory.filter(item => item.id !== id);

}

export async function getInventoryCategories() {

    return [...new Set(inventory.map(item => item.category))];

}
