const {contextBridge,ipcRenderer}=require("electron");

contextBridge.exposeInMainWorld(

"machine",

{

info:()=>ipcRenderer.invoke("machine:info")

}

);
