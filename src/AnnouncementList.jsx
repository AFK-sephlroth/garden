
function AnnouncementList({ announcements }){
    
    //the ".map(...)" enters a new line of data per new array that it is given in a bulleted "<ul>" list
    return (
        <ul>
            {announcements.map((know) => (
                <li key={know.id}>{know.title}: {know.date}</li>
            ))}
        </ul>
    );
}

export default AnnouncementList