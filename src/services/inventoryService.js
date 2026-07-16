import { Gateway } from "./ControlCenterGateway";

export async function getInventory(){

    const response=await Gateway.inventory();

    return response.inventory ??

           response.rows ??

           response.data ??

           [];

}

export async function getInventoryCategories(){

    return [

        "Inventory"

    ];

}
