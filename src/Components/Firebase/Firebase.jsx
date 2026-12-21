import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signOut } from "firebase/auth";
import { getStorage } from "firebase/storage";
import { collection, getDocs, getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyDkCkAub7oANIXa9HhLiTS_x3cIyS9TFS4",
    authDomain: "olx-clone-7e77c.firebaseapp.com",
    projectId: "olx-clone-7e77c",
    storageBucket: "olx-clone-7e77c.firebasestorage.app",
    messagingSenderId: "530787846384",
    appId: "1:530787846384:web:121d8e1f385cbdf6561a35"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();
const storage = getStorage(app);
const fireStore = getFirestore(app);



const fetchFromFireStore = async () => {
    try {
        const productCollection = collection(fireStore, 'Products');
        const productSnapShot = await getDocs(productCollection);
        const productList = productSnapShot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));
        // console.log('Fetched products from FireStore', productList);
        return productList;
    } catch (error) {
        console.error('Error fetching products from Firestore: ', error);
        // throw error;
        return []
    }
};

const logout = () => {
    signOut(auth)
}

export {
    auth,
    provider,
    storage,
    fireStore,
    fetchFromFireStore,
    logout
};