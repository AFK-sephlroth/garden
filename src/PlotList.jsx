function PlotList({ varData }) {
    return (
        <ul>
            {varData.map((plot) => (
                <li key={plot.id}>{plot.label}: {plot.status}</li>
            ))}
        </ul>
    );
};

export default PlotList;