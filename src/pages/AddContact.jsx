import { useState } from "react";
import useGlobalReducer from "../hooks/useGlobalReducer";


export const AddContact = () => {


    const { actions } = useGlobalReducer();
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


            await actions.createContact(

                contact

            );


            setContact({

                name: "",

                phone: "",

                email: "",

                address: ""

            });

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

                    Save

                </button>



            </form>

        </div>

    );

};