export default function StatusCard({

    title,

    value,

    status,

    icon

}){

    return(

        <div className="status-card">

            <div
                style={{
                    display:"flex",
                    justifyContent:"space-between",
                    alignItems:"center"
                }}
            >

                <span>

                    {title}

                </span>

                {icon}

            </div>

            <h2>

                {value}

            </h2>

            <div
                style={{
                    marginTop:15,
                    display:"flex",
                    alignItems:"center",
                    gap:8
                }}
            >

                <div
                    style={{
                        width:10,
                        height:10,
                        borderRadius:"50%",
                        background:
                            status==="online"
                            ? "#22c55e"
                            : "#ef4444"
                    }}
                />

                <small>

                    {status==="online"
                        ?"ONLINE"
                        :"OFFLINE"}

                </small>

            </div>

        </div>

    );

}