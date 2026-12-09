import { useEffect, useState } from "react";
import { getEvents } from "../api/event-service";
import { getErrorMessage } from "../api/client";
import type { CampusEvent, Category } from "../types/campus-event";
import EventFilter from "../components/events/EventFilter";
import EventList from "../components/events/EventList";

const ALL_CATEGORIES: Category[] = ["Seminer", "Atölye", "Söyleşi", "Yarışma"];

function EventsPage() {
  const [events, setEvents] = useState<CampusEvent[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");
  const [searchText, setSearchText] = useState("");
  const [category, setCategory] = useState<Category | "">("");

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");

    getEvents({ search: searchText, category })
      .then((data) => { if (active) setEvents(data); })
      .catch((err) => { if (active) setError(getErrorMessage(err)); })
      .finally(() => { if (active) setLoading(false); });

    return () => { active = false; };
  }, [searchText, category]);

  const hasFilter = Boolean(searchText.trim() || category);

  return (
    <>
      <h2 className="bolum-baslik">Etkinlikler</h2>
      <EventFilter searchText={searchText} category={category} categories={ALL_CATEGORIES}
        onSearchChange={setSearchText} onCategoryChange={setCategory} />
      {loading && <p className="sonuc-sayisi">Yükleniyor...</p>}
      {!loading && error && <p className="mesaj mesaj-hata" role="alert">{error}</p>}
      {!loading && !error && (
        <>
          {events.length > 0 && <p className="sonuc-sayisi">{events.length} etkinlik listeleniyor.</p>}
          <EventList events={events} emptyText={hasFilter ? "Aramanıza uygun etkinlik bulunamadı." : "Henüz etkinlik yok."} />
        </>
      )}
    </>
  );
}

export default EventsPage;