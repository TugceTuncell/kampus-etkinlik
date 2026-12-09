import { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import { useEvents } from "../context/EventsContext";
import { getErrorMessage } from "../api/client";
import { formatDate } from "../utils/format-date";

function AdminPage() {
  const { user } = useAuth();
  const { events, loading, error, deleteEvent } = useEvents();
  const [actionError, setActionError] = useState("");

  async function handleDelete(id: string, title: string) {
    if (!window.confirm(`"${title}" silinsin mi?`)) return;
    setActionError("");
    try {
      await deleteEvent(id);
    } catch (err) {
      if (axios.isAxiosError(err) && err.response?.status === 403) {
        setActionError("Bu etkinlik size ait değil.");
      } else {
        setActionError(getErrorMessage(err));
      }
    }
  }

  return (
    <>
      <h2 className="bolum-baslik">Etkinlik Yönetimi</h2>
      <p><Link className="btn-git" to="/admin/new">+ Yeni etkinlik</Link></p>
      {actionError && <p className="mesaj mesaj-hata" role="alert">{actionError}</p>}
      {loading && <p className="sonuc-sayisi">Yükleniyor...</p>}
      {!loading && error && <p className="mesaj mesaj-hata" role="alert">{error}</p>}
      {!loading && !error && events.length === 0 && <p>Henüz etkinlik yok.</p>}
      {!loading && !error && events.length > 0 && (
        <table className="tablo">
          <thead><tr><th>Etkinlik</th><th>Tarih</th><th>Kategori</th><th>İşlemler</th></tr></thead>
          <tbody>
            {events.map((event) => {
              const isOwner = Boolean(user && event.owner === user._id);
              return (
                <tr key={event._id}>
                  <td data-baslik="Etkinlik">{event.title}</td>
                  <td data-baslik="Tarih">{formatDate(event.date)}</td>
                  <td data-baslik="Kategori">{event.category}</td>
                  <td className="islemler">
                    {isOwner ? (
                      <>
                        <Link className="buton" to={`/admin/${event._id}/edit`}>Düzenle</Link>
                        <button className="buton buton-sil" type="button"
                          onClick={() => handleDelete(event._id, event.title)}>Sil</button>
                      </>
                    ) : (
                      <span className="baskasina-ait">Başkasına ait</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </>
  );
}

export default AdminPage;