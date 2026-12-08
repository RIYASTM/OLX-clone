
import React, { createContext, useContext, useEffect, useState } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { fireStore } from '../Firebase/Firebase';

const Context = createContext(null);

export const ItemsContext = () => useContext(Context);

export const ItemsContextProvider = ({ children }) => {
    const [items, setItems] = useState([]);

    useEffect(() => {
        const fetchItemsFromFireStore = async () => {
            try {
                const productsCollection = collection(fireStore, 'Products');
                const productsSnapshot = await getDocs(productsCollection);

                const productsList = productsSnapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data()
                }));

                setItems(productsList);

            } catch (error) {
                console.log(error, 'error fetching products');
            }
        };

        fetchItemsFromFireStore();
    }, []);

    return (
        <Context.Provider value={{ items, setItems }}>
            {children}
        </Context.Provider>
    );
};
