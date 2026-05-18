const BASE_URL =
    "https://playground.4geeks.com/contact";

const AGENDA =
    "luzalisson_contact_list";



export const getContacts =
    async () => {

        let response =
            await fetch(

                `${BASE_URL}/agendas/${AGENDA}/contacts`

            );

        let data =
            await response.json();

        return data.contacts;

    };



export const addContact =
    async (contact) => {

        await fetch(

            `${BASE_URL}/agendas/${AGENDA}/contacts`,

            {

                method: "POST",

                headers: {

                    "Content-Type":
                        "application/json"

                },

                body:
                    JSON.stringify(contact)

            }

        );

    };



export const deleteContact =
    async (id) => {

        await fetch(

            `${BASE_URL}/agendas/${AGENDA}/contacts/${id}`,

            {

                method: "DELETE"

            }

        );

    };



export const updateContact =
    async (id, contact) => {

        await fetch(

            `${BASE_URL}/agendas/${AGENDA}/contacts/${id}`,

            {

                method: "PUT",

                headers: {

                    "Content-Type":
                        "application/json"

                },

                body:
                    JSON.stringify(contact)

            }

        );

    };