export async function getDashboardData(){

    const status=await window.spark.getStatus();

    const performance=await window.spark.getPerformance();

    return{

        status,

        performance

    };

}
