export const NEWS_STATUSES = ["draft", "published"];
export const assignStatus = ["available", "assigned", "resting"];
export const zones = ["North", "South"];


export const announcements = [
    {id: "A1", label: "N1", status: "published", title: "NwSSU Acheived a Gold in the Olympics", date: "2028-02-06"},
    {id: "A2", label: "N2", status: "published", title: "Congratulations Student A for passing the Board Exam", date: "2027-06-15"},
    {id: "A3", label: "N3", status: "draft", title: "The Courier's courage for freedom supports the UEP Protests", date: "2026-10-20"}
];

// so this a variance of data is called a model... or something. based on the exercise, "model an announcement"
export const varData = [
    { id: "p1", label: "N1", zone: "North", status: "available", note: "prep ready" },
    { id: "p2", label: "N2", zone: "North", status: "assigned", note: "making preparations" },
    { id: "p3", label: "S1", zone: "South", status: "resting", note: "dishes cleaned"}
];