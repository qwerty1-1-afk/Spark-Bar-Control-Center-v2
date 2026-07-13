const {contextBridge,ipcRenderer}=require("electron");

contextBridge.exposeInMainWorld(

"performance",

{

get:()=>ipcRenderer.invoke("performance:get")

}

);
