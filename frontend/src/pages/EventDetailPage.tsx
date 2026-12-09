import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getEventById } from "../api/event-service";
import { getErrorMessage } from "../api/client";
import type { CampusEvent } from "../types/campus-event";
import EventDetail from "../components/events/EventDetail";

function EventDetailPage() {
  const { id } = useParams();
  const [event, setEvent] = useState<CampusEvent | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    if (!id) {
      setError("Kayıt bulunamadı.");
      setLoading(false);
      return;
    }

    let active = true;
    setLoading(true);
    setError("");

    getEventById(id)
      .then((data) => { if (active) setEvent(data); })
      .catch((err) => { if (active) setError(getErrorMessage(err)); })
      .finally(() => { if (active) setLoading(false); });

    return () => { active = false; };
  }, [id]);

  if (loading) return <p className="sonuc-sayisi">Yükleniyor...</p>;

  if (error || !event) {
    return (
      <>
        <p className="mesaj mesaj-hata" role="alert">{error || "Kayıt bulunamadı."}</p>
        <p><Link className="btn-git" to="/events">← Listeye dön</Link></p>
      </>
    );
  }

  return (
    <>
      <h2 className="bolum-baslik">{event.title}</h2>
      <EventDetail event={event} />
    </>
  );
}

export default EventDetailPage;