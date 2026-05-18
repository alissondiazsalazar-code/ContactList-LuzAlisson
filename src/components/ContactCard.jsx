import useGlobalReducer from "../hooks/useGlobalReducer";
import { useNavigate } from "react-router-dom";

export const ContactCard = ({ contact }) => {
    const { actions } = useGlobalReducer();
    const navigate = useNavigate();

    return (
        <div className="card mb-3">
            <div className="card-body">
                <h4>{contact.name}</h4>
                <p>🏠 {contact.address}</p>
                <p>📱 {contact.phone}</p>
                <p>📧 {contact.email}</p>
                <button

                    className= "btn btn-warning me-2"


                    onClick={() =>

                        navigate(`/add-contact/${contact.id}`)

                    }

                >

                    Edit

                </button>
                <button className="btn btn-danger" onClick={() => actions.removeContact(contact.id)}>
                    Delete
                </button>
            </div>
        </div>
    );
};