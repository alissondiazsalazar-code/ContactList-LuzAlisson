import { useEffect } from "react";
import useGlobalReducer from "../hooks/useGlobalReducer";
import { ContactCard } from "../components/ContactCard";
import { Link } from "react-router-dom";


export const Contacts = () => {

    const { store, actions } =
        useGlobalReducer();



    useEffect(() => {

        actions.loadContacts();

    }, []);



    return (

        <div className="container mt-5">

            
            <div className="d-flex justify-content-center gap-3 mb-4">
        <h1 className="m-0">Contact List 🗒️</h1>
        <Link to="/add-contact" className="btn btn-success">
            +
        </Link>
    </div>
            


            {

                store.contacts.map(

                    (contact) => (


                        <ContactCard

                            key={contact.id}

                            contact={contact}

                        />


                    )

                )

            }

        </div>

    );

};