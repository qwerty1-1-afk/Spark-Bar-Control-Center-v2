import {
    Play,
    Square,
    RotateCw,
    LoaderCircle
} from "lucide-react";

import {
    useEffect,
    useState
} from "react";

export default function QuickActions() {

    const [status, setStatus] = useState({

        running: false,

        managed: false,

        state: "STOPPED"

    });

    async function refresh() {

        try {

            const s = await window.spark.getServerStatus();

            setStatus(s);

        } catch (err) {

            console.error(err);

        }

    }

    useEffect(() => {

        refresh();

        const timer = setInterval(refresh, 2000);

        return () => clearInterval(timer);

    }, []);

    async function start() {

        await window.spark.startServer();

        refresh();

    }

    async function stop() {

        await window.spark.stopServer();

        refresh();

    }

    async function restart() {

        await window.spark.restartServer();

        refresh();

    }

    const starting = status.state === "STARTING";
    const stopping = status.state === "STOPPING";

    return (

        <div className="quick-grid">

            <button
                className="quick-action"
                onClick={start}
                disabled={status.running || starting}
            >

                {

                    starting

                        ? <LoaderCircle size={30} className="spin" />

                        : <Play size={30} />

                }

                <span>

                    {

                        starting

                            ? "Starting..."

                            : "Start Server"

                    }

                </span>

            </button>

            <button
                className="quick-action"
                onClick={stop}
                disabled={!status.running || stopping}
            >

                <Square size={30} />

                <span>

                    {

                        stopping

                            ? "Stopping..."

                            : "Stop Server"

                    }

                </span>

            </button>

            <button
                className="quick-action"
                onClick={restart}
                disabled={!status.running || starting || stopping}
            >

                <RotateCw size={30} />

                <span>

                    Restart Server

                </span>

            </button>

        </div>

    );

}