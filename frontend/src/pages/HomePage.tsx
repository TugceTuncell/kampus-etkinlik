import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getUpcomingEvents } from "../api/event-service";
import { getErrorMessage } from "../api/client";
import type { CampusEvent } from "../types/campus-event";
import EventList from "../components/events/EventList";

function HomePage() {
  const [upcoming, setUpcoming] = useState<CampusEvent[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");

    getUpcomingEvents()
      .then((data) => { if (active) setUpcoming(data); })
      .catch((err) => { if (active) setError(getErrorMessage(err)); })
      .finally(() => { if (active) setLoading(false); });

    return () => { active = false; };
  }, []);

  return (
    <>
      <h2 className="bolum-baslik">Yaklaşan Etkinlikler</h2>
      {loading && <p className="sonuc-sayisi">Yükleniyor...</p>}
      {!loading && error && <p className="mesaj mesaj-hata" role="alert">{error}</p>}
      {!loading && !error && <EventList events={upcoming} emptyText="Henüz etkinlik yok." />}
      <p><Link className="btn-git" to="/events">Tüm etkinlikleri gör</Link></p>
    </>
  );
}

export default HomePage;