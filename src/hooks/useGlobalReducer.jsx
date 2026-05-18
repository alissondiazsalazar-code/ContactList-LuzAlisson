import { useContext, useReducer, createContext } from "react";
import storeReducer, { initialStore } from "../store";

import {
    getContacts,
    addContact,
    deleteContact,
    updateContact
}
from "../services/api";


const StoreContext = createContext();


export function StoreProvider({ children }) {

    const [store, dispatch] =
        useReducer(
            storeReducer,
            initialStore()
        );


    const actions = {

        loadContacts: async () => {

            let data =
                await getContacts();


            dispatch({

                type:
                    "set_contacts",

                payload:
                    data

            });

        },


        createContact: async(contact)=>{

            await addContact(contact);

            actions.loadContacts();

        },


        removeContact: async(id)=>{

            await deleteContact(id);

            actions.loadContacts();

        },


        editContact: async(id, contact)=>{

            await updateContact(
                id,
                contact
            );

            actions.loadContacts();

        }

    };



    return (

        <StoreContext.Provider

            value={{

                store,

                actions

            }}

        >

            {children}

        </StoreContext.Provider>

    );

}



export default function useGlobalReducer() {

    return useContext(StoreContext);

}