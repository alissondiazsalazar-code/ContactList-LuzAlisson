import { useEffect } from "react";
import useGlobalReducer from "../hooks/useGlobalReducer";
import { ContactCard } from "../components/ContactCard";


export const Contacts = () => {

    const { store, actions } =
        useGlobalReducer();



    useEffect(() => {

        actions.loadContacts();

    }, []);



    return (

        <div className="container mt-5">

            <h1>

                Contact List

            </h1>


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