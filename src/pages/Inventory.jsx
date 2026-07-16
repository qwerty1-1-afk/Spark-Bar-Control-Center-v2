import { useEffect,useMemo,useState } from "react";

import InventoryTable from "../components/tables/InventoryTable";
import InventoryToolbar from "../components/ui/InventoryToolbar";
import InventoryStats from "../components/cards/InventoryStats";

import { loadInventory } from "../controllers/inventoryController";
import { useInventoryStore } from "../store/inventoryStore";

export default function Inventory(){

    const items=useInventoryStore(state=>state.items);
    const setItems=useInventoryStore(state=>state.setItems);

    const [categories,setCategories]=useState([]);
    const [search,setSearch]=useState("");
    const [category,setCategory]=useState("All");

    useEffect(()=>{

        loadInventory(

            setItems,

            setCategories

        );

    },[setItems]);

    const filtered=useMemo(()=>{

        return items.filter(item=>{

            const text=(item.name||"").toLowerCase();

            const searchMatch=text.includes(

                search.toLowerCase()

            );

            return searchMatch;

        });

    },[items,search]);

    return(

        <>

            <div className="page-title">

                <div>

                    <h2>Inventory Monitor</h2>

                    <p>

                        Live inventory from Spark Bar System

                    </p>

                </div>

            </div>

            <InventoryStats items={filtered}/>

            <div className="dashboard-panel">

                <InventoryToolbar

                    search={search}

                    onSearchChange={setSearch}

                    category={category}

                    onCategoryChange={setCategory}

                    categories={categories}

                    onAdd={()=>{}}

                />

                <InventoryTable

                    items={filtered}

                    onEdit={()=>{}}

                    onDelete={()=>{}}

                />

            </div>

        </>

    );

}
