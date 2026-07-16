import {

    getInventory,

    getInventoryCategories

} from "../services/inventoryService";

export async function loadInventory(

    setItems,

    setCategories

){

    const items=await getInventory();

    const categories=await getInventoryCategories();

    setItems(items);

    setCategories(categories);

}

export async function createInventoryItem(){

    return false;

}

export async function editInventoryItem(){

    return false;

}

export async function removeInventoryItem(){

    return false;

}
