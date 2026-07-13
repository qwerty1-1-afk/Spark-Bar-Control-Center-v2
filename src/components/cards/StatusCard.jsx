export default function StatusCard({

    title,

    value

}){

    return(

        <div className="status-card">

            <span>

                {title}

            </span>

            <h2>

                {value}

            </h2>

        </div>

    );

}