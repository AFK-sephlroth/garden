import { assignStatus, zones } from "./data.js";
import { useState } from "react";

function Dashboard({ varData }){
    const [zone, setZone] = useState("All");
    const visible = zone === "All" ? varData : varData.filter((p) => p.zone === zone);

    return(
        <>
        <select value={zone} onChange={(e) => setZone(e.target.value)}>
            
            <option>All</option>
            {zones.map((z) => <option key={z}>{z}</option>)}
    
            <ul>
            {assignStatus.map((status) => (
                <li key={status}>
                    {status}: {varData.filter((plot) => plot.status == status).length}
                </li>
            ))}
            </ul>
        </select>
        </>
    );
}

export default Dashboard;