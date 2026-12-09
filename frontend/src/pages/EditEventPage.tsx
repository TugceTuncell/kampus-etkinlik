import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { getEventById } from "../api/event-service";
import { getErrorMessage } from "../api/client";
import { useAuth } from "../context/AuthContext";
import { useEvents } from "../context/EventsContext";
import type { CampusEvent } from "../types/campus-event";
import { apiDateToInputDate } from "../utils/format-date";
import EventForm from "../components/forms/EventForm";

function EditEventPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const { updateEvent } = useEvents();
  const navigate = useNavigate();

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
        <p><Link className="btn-git" to="/admin">← Yönetime dön</Link></p>
      </>
    );
  }

  if (!user || event.owner !== user._id) {
    return (
      <>
        <p className="mesaj mesaj-hata" role="alert">Bu etkinliği düzenleme yetkiniz yok.</p>
        <p><Link className="btn-git" to="/admin">← Yönetime dön</Link></p>
      </>
    );
  }

  return (
    <>
      <h2 className="bolum-baslik">Etkinlik Güncelle</h2>
      <EventForm
        key={event._id}
        initialData={{
          title: event.title,
          category: event.category,
          date: apiDateToInputDate(event.date),
          time: event.time || "",
          location: event.location || "",
          capacity: String(event.capacity),
          description: event.description || "",
        }}
        submitText="Güncelle"
        onSubmit={async (data) => {
          try {
            await updateEvent(event._id, data);
            navigate("/admin");
          } catch (err) {
            if (axios.isAxiosError(err) && err.response?.status === 403) {
              throw new Error("Bu etkinlik size ait değil.");
            }
            throw new Error(getErrorMessage(err));
          }
        }}
      />
    </>
  );
}

export default EditEventPage;