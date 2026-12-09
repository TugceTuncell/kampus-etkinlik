import { useNavigate } from "react-router-dom";
import { useEvents } from "../context/EventsContext";
import { getErrorMessage } from "../api/client";
import type { EventFormData } from "../types/campus-event";
import EventForm from "../components/forms/EventForm";

const emptyForm: EventFormData = {
  title: "", category: "", date: "", time: "",
  location: "", capacity: "", description: "",
};

function AddEventPage() {
  const { addEvent } = useEvents();
  const navigate = useNavigate();

  return (
    <>
      <h2 className="bolum-baslik">Etkinlik Ekle</h2>
      <EventForm initialData={emptyForm} submitText="Kaydet" onSubmit={async (data) => {
        try {
          await addEvent(data);
          navigate("/admin");
        } catch (err) {
          throw new Error(getErrorMessage(err));
        }
      }} />
    </>
  );
}

export default AddEventPage;