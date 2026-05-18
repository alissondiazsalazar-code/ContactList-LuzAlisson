import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";
import { Link } from "react-router-dom";


export const AddContact = () => {


    const { store, actions } = useGlobalReducer();
    const { id } = useParams();
    const navigate = useNavigate();
    useEffect(() => {

        if (id) {

            let currentContact = store.contacts.find(contact =>

                contact.id == id

            );

            if (currentContact) {

                setContact({

                    name:
                        currentContact.name,

                    phone:
                        currentContact.phone,

                    email:
                        currentContact.email,

                    address:
                        currentContact.address

                });

            }

        }


    },

        [id, store.contacts]

    );

    const [contact, setContact] =

        useState({

            name: "",

            phone: "",

            email: "",

            address: ""

        });





    const handleChange = (e) => {

        setContact({

            ...contact,

            [e.target.name]:

                e.target.value

        });

    };



    const handleSubmit =

        async (e) => {
            e.preventDefault();

            if (id) {

                await actions.editContact(id, contact);

            }

            else {

                await actions.createContact(contact);

            }



            navigate("/contacts");

        };

    return (

        <div className="container mt-5">


            <h1>

                Add Contact

            </h1>



            <form

                onSubmit=

                {handleSubmit}

            >


                <input

                    className="form-control mb-3"

                    name="name"

                    placeholder="name"

                    value={contact.name}

                    onChange={handleChange}

                />



                <input

                    className="form-control mb-3"

                    name="phone"

                    placeholder="phone"

                    value={contact.phone}

                    onChange={handleChange}

                />



                <input

                    className="form-control mb-3"

                    name="email"

                    placeholder="email"

                    value={contact.email}

                    onChange={handleChange}

                />



                <input

                    className="form-control mb-3"

                    name="address"

                    placeholder="address"

                    value={contact.address}

                    onChange={handleChange}

                />



                <button

                    className="btn btn-primary"

                >

                    {

                        id

                            ?

                            "Update Contact"

                            :

                            "Save Contact"

                    }

                </button>

                <Link

                    to="/contacts"

                    className="btn btn-secondary ms-3"

                >

                    Back to contacts

                </Link>



            </form>

        </div>

    );

};