import React, { useEffect, useState } from 'react';
import Navbar from '../Navbar/Navbar';
import Login from '../Modal/Login';
import Sell from '../Modal/Sell';
import Card from '../Cards/Card';
import { ItemsContext } from '../Context/Item';
import { fetchFromFireStore } from '../Firebase/Firebase';

const Home = () => {

  const [openModal, setModal] = useState(false);
  const toggleModal = () => setModal(!openModal);

  const [openModalSell, setModalSell] = useState(false);
  // const toggleModalSell = () => setModalSell(!openModalSell);
  const toggleModalSell = () => {
    setModalSell(prev => !prev);
  };

  const itemsCtx = ItemsContext();

  useEffect(() => {
    const getItems = async () => {
      const datas = await fetchFromFireStore();
      itemsCtx?.setItems(datas);
    };

    getItems();
  }, []);

  useEffect(() => {
    console.log('Updated Items : ', itemsCtx.items);
  }, [itemsCtx.items]);

  return (
    <div>
      <Navbar toggleModal={toggleModal} toggleModalSell={toggleModalSell} />
      <Login toggleModal={toggleModal} status={openModal} />
      <Sell toggleModalSell={toggleModalSell} setItems={(itemsCtx).setItems} status={openModalSell} />
      <Card items={(itemsCtx).items || []} />
    </div>
  );
};

export default Home;
