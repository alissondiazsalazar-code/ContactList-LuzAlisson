import { useEffect } from "react";
import useGlobalReducer from "../hooks/useGlobalReducer";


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

                        <div

                            key={contact.id}

                            className="border p-3 mb-2"

                        >

                            <h5>

                                {contact.name}

                            </h5>


                            <p>

                                {contact.phone}

                            </p>


                            <p>

                                {contact.email}

                            </p>


                        </div>

                    )

                )

            }

        </div>

    );

};