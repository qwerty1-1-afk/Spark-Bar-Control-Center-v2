const Logger=require("./Logger");

Logger.info("Spark Control Center Started");

module.exports={

boot(){

Logger.info("Boot Successful");

},

shutdown(){

Logger.warn("Application Closed");

}

};
