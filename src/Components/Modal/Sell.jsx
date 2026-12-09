import { Modal, ModalBody } from 'flowbite-react';
import React, { useState } from 'react';
import Input from '../Input/Input';
import { userAuth } from '../Context/Auth';
import { addDoc, collection } from 'firebase/firestore';
import { fetchFromFireStore, fireStore } from '../Firebase/Firebase';

import fileUpload from '../../assets/fileUpload.svg';
import loading from '../../assets/loading.gif';
import close from '../../assets/close.svg';

const Sell = ({ toggleModalSell, status, setItems }) => {

    const [title, setTitle] = useState('');
    const [category, setCategory] = useState('');
    const [price, setPrice] = useState(0);
    const [description, setDescription] = useState('');
    const [image, setImage] = useState(null);

    const [submitting, setSubmitting] = useState(false);

    const auth = userAuth();

    const handleImageUpload = (e) => {
        if (e.target.files) setImage(e.target.files[0]);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!auth.user) {
            alert('Please login to continue');
            return;
        }

        if (!title.trim() || !category.trim() || !price || !description.trim()) {
            alert('All fields are required');
            setSubmitting(false);
            return;
        }

        if (Number(price) <= 0 || !Number.isFinite(Number(price))) {
            alert('Please enter a valid price');
            setSubmitting(false);
            return;
        }

        console.log(auth.user);

        setSubmitting(true);

        const readImageAsDataUrl = file => {
            return new Promise((resolve, reject) => {
                const reader = new FileReader();
                // reader.onload = () => {
                //     const imageUrl = reader.result;
                //     localStorage.setItem(`image_${file.name}`, imageUrl);
                //     resolve(imageUrl);
                // };

                reader.onload = () => resolve(reader.result);
                reader.onerror = () => reject(reader.error);

                reader.readAsDataURL(file);
            });
        };

        let imageUrl = '';

        if (image) {
            try {
                imageUrl = await readImageAsDataUrl(image);
            } catch (error) {
                console.log(error);
                alert('Failed to read image');
                return;
            }
        }



        try {
            await addDoc(collection(fireStore, 'Products'), {
                title: title.trim(),
                category: category.trim(),
                price: Number(price),
                description: description.trim(),
                imageUrl,
                userId: auth.user.uid,
                userName: auth.user.displayName || 'Anonymous',
                createAt: new Date().toDateString()
            });

            setImage(null);
            const datas = await fetchFromFireStore();
            console.log('Fetched data: ', datas);
            setItems(datas);
            console.log('Items Updated');
            toggleModalSell();
        } catch (error) {
            console.log(error);
            alert('Failed to add items to the firestore');
        } finally {
            setSubmitting(false);
        }

    };

    return (
        <div>
            <Modal
                theme={{
                    'content': {
                        'base': 'relative w-full p-4 md:h-auto',
                        'inner': 'relative flex max-h-[90dvh] flex-col rounded-lg bg-white shadow dark:bg-gray-700'
                    }
                }}
                onClick={toggleModalSell}
                show={status}
                className='bg-black'
                position={'center'}
                size='md'
                popup={true}
            >
                <ModalBody className='bg-white h-96 p-0 rounded-md' onClick={e => e.stopPropagation()}>
                    <img
                        src={close}
                        alt=""
                        className='w-6 absolute z-10 top-6 right-8 cursor-pointer'
                        onClick={() => {
                            toggleModalSell();
                            setImage(null);
                            setSubmitting(false);
                        }}
                    />
                    <div className='p-6 pl-8 pr-8 pb-8'>
                        <p className='font-bold text-lg md-3'>Sell Item</p>

                        <form onSubmit={handleSubmit}>
                            <Input setInput={setTitle} placeHolder={'Title'} />
                            <Input setInput={setCategory} placeHolder={'Category'} />
                            <Input setInput={setPrice} placeHolder={'Price'} />
                            {/* <Input setInput={setDescription} placeHolder={'Description'} /> */}
                            <div className='pt-2 w-full relative'>
                                <textarea
                                    className='w-full border-2 border-black rounded-md p-3 pt-4 pb-2 focus:outline-none peer'
                                    // value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    rows={2}
                                />
                                <label
                                    htmlFor="title"
                                    className='absolute pl-1 pr-1 left-2.5 top-0 bg-white text-sm peer-focus:text-sm transition-all duration-200 peer-placeholder-shown:text-base peer-placeholder-shown:top-5'>
                                    Description
                                </label>
                            </div>

                            <div className='pt-2 w-full relative'>
                                {image ? (
                                    <div className='relative h-40 sm:h-60 w-full flex justify-center border-2 border-black brder-solid rounded-md overflow-hidden'>
                                        <img
                                            className='object-contain'
                                            src={URL.createObjectURL(image)} alt=""
                                        />

                                    </div>
                                ) : (
                                    <div className='relative h-40 sm:h-60 w-full border-2 border-black border-solid rounded-md'>
                                        <input
                                            onChange={handleImageUpload}
                                            type="file"
                                            className='absolute insert-10 h-full opacity-0 cursor-pointer z-30'
                                            required
                                        />

                                        <div className='absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] flex flex-col items-center'>
                                            <img className='w-12' src={fileUpload} alt="" />
                                            <p className='text-center text-sm pt-2'>Click to upload image</p>
                                            <p className='text-center text-sm pt-2'>SVG, PNG, JPG</p>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {submitting ? (
                                <div className='w-full flex h-14 justify-center pt-4 pb-2'>
                                    <img className='w-32 object-cover' src={loading} alt="" />
                                </div>
                            ) : (
                                <div className='w-full pt-2'>
                                    <button
                                        className='w-full p-3 rounded-lg text-white'
                                        style={{ backgroundColor: '#002f34' }}
                                    >
                                        Sell Item
                                    </button>
                                </div>
                            )}
                        </form>
                    </div>
                </ModalBody>

            </Modal>
        </div>
    );
};

export default Sell;
