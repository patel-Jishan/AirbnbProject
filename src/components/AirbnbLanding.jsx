import React, { useState, useEffect } from 'react';
import Header from './Header';
import ListingCard from './ListingCard';
import SearchModal from './SearchModal';
import BookingModal from './BookingModal';
import PaymentModal from './PaymentModal';
import Footer from './Footer';




export default function AirbnbLanding() {
  const [scrolled, setScrolled] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');
  const [currentImageIndex, setCurrentImageIndex] = useState({});
  const [favorites, setFavorites] = useState(new Set());
  const [showSearchModal, setShowSearchModal] = useState(false);
  const [searchData, setSearchData] = useState({ location: '', checkIn: '', checkOut: '', guests: 1 });
  const [filteredListings, setFilteredListings] = useState([]);
  const [showMenu, setShowMenu] = useState(false);
  const [booking, setBooking] = useState({ show: false, listing: null });
  const [payment, setPayment] = useState({ show: false, listing: null, totalAmount: 0 });

  const categories = [
    { id: 'all', name: 'All', icon: '🏠', type: 'all' },
    { id: 'beach', name: 'Beachfront', icon: '🏖', type: 'beach' },
    { id: 'cabin', name: 'Cabins', icon: '🏔', type: 'cabin' },
    { id: 'trending', name: 'Trending', icon: '🔥', type: 'trending' },
    { id: 'pool', name: 'Amazing pools', icon: '🏊', type: 'pool' },
    { id: 'luxury', name: 'Luxe', icon: '💎', type: 'luxury' },
    { id: 'city', name: 'Cities', icon: '🌃', type: 'city' },
    { id: 'country', name: 'Countryside', icon: '🌾', type: 'country' },
  ];

  const allListings = [
    {
      id: 1,
      images: ['https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&h=600&fit=crop', 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop'],
      location: 'Goa, India',
      distance: '450 kilometers away',
      dates: 'Nov 10-15',
      price: 12500,
      rating: 4.95,
      reviews: 127,
      type: 'beach'
    },
    {
      id: 2,
      images: ['https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&h=600&fit=crop', 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&h=600&fit=crop'],
      location: 'Manali, India',
      distance: '800 kilometers away',
      dates: 'Dec 1-6',
      price: 8900,
      rating: 4.88,
      reviews: 89,
      type: 'mountain'
    },
    {
      id: 3,
      images: ['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop', 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop'],
      location: 'Udaipur, India',
      distance: '320 kilometers away',
      dates: 'Nov 20-25',
      price: 15200,
      rating: 4.92,
      reviews: 156,
      type: 'luxury'
    },
    {
      id: 4,
      images: ['https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&h=600&fit=crop', 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&h=600&fit=crop'],
      location: 'Kerala, India',
      distance: '1200 kilometers away',
      dates: 'Nov 15-20',
      price: 11000,
      rating: 4.97,
      reviews: 203,
      type: 'country'
    },

     {
      id: 5,
      images: ['https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&h=600&fit=crop', 'https://images.unsplash.com/photo-1600573472592-401b489a3cdc?w=800&h=600&fit=crop'],
      location: 'Jaipur, India',
      distance: '280 kilometers away',
      dates: 'Dec 10-15',
      price: 9500,
      rating: 4.85,
      reviews: 94,
      type: 'city'
    },
    {
      id: 6,
      images: ['https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=800&h=600&fit=crop', 'https://images.unsplash.com/photo-1600047509358-9dc75507daeb?w=800&h=600&fit=crop'],
      location: 'Rishikesh, India',
      distance: '650 kilometers away',
      dates: 'Nov 25-30',
      price: 7800,
      rating: 4.90,
      reviews: 112,
      type: 'country'
    },
    {
      id: 7,
      images: ['https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=800&h=600&fit=crop', 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&h=600&fit=crop'],
      location: 'Mumbai, India',
      distance: '180 kilometers away',
      dates: 'Nov 18-22',
      price: 18500,
      rating: 4.93,
      reviews: 245,
      type: 'city'
    },
    {
      id: 8,
      images: ['https://images.unsplash.com/photo-1605146769289-440113cc3d00?w=800&h=600&fit=crop', 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=600&fit=crop'],
      location: 'Coorg, India',
      distance: '550 kilometers away',
      dates: 'Dec 5-10',
      price: 10200,
      rating: 4.89,
      reviews: 178,
      type: 'country'
    },
    // --- START: 20 NEW LISTINGS ---
    {
      id: 9,
      images: ['https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&h=600&fit=crop', 'https://images.unsplash.com/photo-1519046716942-054238e55e04?w=800&h=600&fit=crop'],
      location: 'Varkala, India',
      distance: '1300 kilometers away',
      dates: 'Jan 5-10',
      price: 8500,
      rating: 4.75,
      reviews: 150,
      type: 'beach'
    },
    {
      id: 10,
      images: ['https://a0.muscache.com/im/pictures/miso/Hosting-845379956622605540/original/001ea9d4-1c23-4049-8e4a-fe8b550c0731.jpeg?im_w=1440', 'https://a0.muscache.com/im/pictures/miso/Hosting-845379956622605540/original/ff400ff9-256b-47fd-84c6-a8edb2eacd65.jpeg?im_w=1200'],
      location: 'Shimla, India',
      distance: '750 kilometers away',
      dates: 'Dec 15-20',
      price: 6500,
      rating: 4.65,
      reviews: 90,
      type: 'mountain'
    },
    {
      id: 11,
      images: ['https://a0.muscache.com/im/pictures/miso/Hosting-880073727173089189/original/ef2dd8c3-c2b0-4a6f-bc51-4bace5683ab2.jpeg?im_w=1200', 'https://a0.muscache.com/im/pictures/miso/Hosting-880073727173089189/original/19c98205-3b71-44cf-aebc-982d626ba67c.jpeg?im_w=1200'],
      location: 'Alibaug, India',
      distance: '100 kilometers away',
      dates: 'Nov 5-8',
      price: 14000,
      rating: 4.90,
      reviews: 210,
      type: 'pool'
    },
    {
      id: 12,
      images: ['https://a0.muscache.com/im/pictures/hosting/Hosting-1246012063607459056/original/a178d202-4152-49e9-ac58-3d54585e4815.jpeg?im_w=1440', 'https://a0.muscache.com/im/pictures/hosting/Hosting-1246012063607459056/original/fea6df4a-fdf4-4aaa-a0f3-7e00cd541a0a.jpeg?im_w=1440'],
      location: 'Chennai, India',
      distance: '1500 kilometers away',
      dates: 'Dec 25-30',
      price: 19500,
      rating: 4.98,
      reviews: 305,
      type: 'luxury'
    },
    {
      id: 13,
      images: ['https://a0.muscache.com/im/pictures/hosting/Hosting-36252197/original/a1515a06-4c8a-411b-a29b-834a931469aa.jpeg?im_w=1200', 'https://a0.muscache.com/im/pictures/hosting/Hosting-36252197/original/60d9826e-cbf9-4190-83d5-e527701c4559.jpeg?im_w=1440'],
      location: 'Darjeeling, India',
      distance: '1800 kilometers away',
      dates: 'Nov 12-17',
      price: 5900,
      rating: 4.70,
      reviews: 65,
      type: 'country'
    },
    {
      id: 14,
      images: ['https://a0.muscache.com/im/pictures/hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6Njk4MzQ2NjQyMzQ4MDMxNjE5/original/e386d474-9a5f-4e9e-a9bd-c15dcd48263b.jpeg?im_w=1200', 'https://a0.muscache.com/im/pictures/hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6Njk4MzQ2NjQyMzQ4MDMxNjE5/original/61db546c-68ba-4d1e-9bf1-a23d0aa2463e.jpeg?im_w=1440'],
      location: 'Bangalore, India',
      distance: '1100 kilometers away',
      dates: 'Jan 1-5',
      price: 13500,
      rating: 4.91,
      reviews: 280,
      type: 'city'
    },
    {
      id: 15,
      images: ['https://a0.muscache.com/im/pictures/hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6NzQ1NDc0NzEzMTMyNTY4NTY4/original/0531d666-ddde-4846-9760-e384fcdada54.png?im_w=1200', 'https://a0.muscache.com/im/pictures/hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6NzQ1NDc0NzEzMTMyNTY4NTY4/original/6a144177-9199-4c12-948e-ea6f6c240ea6.jpeg?im_w=1200'],
      location: 'Andaman Islands, India',
      distance: '2500 kilometers away',
      dates: 'Feb 1-7',
      price: 22000,
      rating: 5.0,
      reviews: 401,
      type: 'beach'
    },
    {
      id: 16,
      images: ['https://a0.muscache.com/im/pictures/prohost-api/Hosting-1454978508014101181/original/543616c3-3904-4871-b619-e5f4c24276cd.jpeg?im_w=720', 'https://a0.muscache.com/im/pictures/prohost-api/Hosting-1454978508014101181/original/0917c85b-16e4-485a-8234-f652d0ae83d1.jpeg?im_w=1200'],
      location: 'Ooty, India',
      distance: '1050 kilometers away',
      dates: 'Dec 8-12',
      price: 7200,
      rating: 4.80,
      reviews: 115,
      type: 'mountain'
    },
    {
      id: 17,
      images: ['https://a0.muscache.com/im/pictures/418a1106-4d18-472d-b80a-b293c95e1782.jpg?im_w=720', 'https://a0.muscache.com/im/pictures/ed7311bc-a341-4359-9bc4-497d3067312d.jpg?im_w=720'],
      location: 'Pushkar, India',
      distance: '350 kilometers away',
      dates: 'Nov 2-7',
      price: 9800,
      rating: 4.77,
      reviews: 130,
      type: 'trending'
    },
    {
      id: 18,
      images: ['https://a0.muscache.com/im/pictures/hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6MTIwODMxNTI0ODc4NTE3NzI3NQ%3D%3D/original/8a6f9d18-ae8b-4ffc-a404-8f445aa78eef.jpeg?im_w=1200', 'https://a0.muscache.com/im/pictures/hosting/Hosting-1208315248785177275/original/4737b096-fca0-4c98-9ea8-77bebd698889.jpeg?im_w=720'],
      location: 'Pondicherry, India',
      distance: '1600 kilometers away',
      dates: 'Nov 28-Dec 3',
      price: 10500,
      rating: 4.85,
      reviews: 185,
      type: 'country'
    },
    {
      id: 19,
      images: ['https://a0.muscache.com/im/pictures/hosting/Hosting-1343294163259307781/original/5ce7bd81-f3da-483b-b856-cb0bc3529dbb.jpeg?im_w=1200', 'https://a0.muscache.com/im/pictures/hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6MTM1MjY0Njg4MzAxNzY2OTMxMg==/original/8c24ee90-332c-440d-9620-aed37c38c99c.jpeg?im_w=1200'],
      location: 'Hyderabad, India',
      distance: '850 kilometers away',
      dates: 'Dec 18-23',
      price: 16000,
      rating: 4.94,
      reviews: 350,
      type: 'city'
    },
    {
      id: 20,
      images: ['https://a0.muscache.com/im/pictures/11d290f5-5f07-4bd2-9f2c-88d48d1e7161.jpg?im_w=1200', 'https://a0.muscache.com/im/pictures/a5db7949-f4e8-418b-a5ea-40b241b2d104.jpg?im_w=720'],
      location: 'Leh-Ladakh, India',
      distance: '1500 kilometers away',
      dates: 'June 1-7',
      price: 11500,
      rating: 4.96,
      reviews: 220,
      type: 'mountain'
    },
    {
      id: 21,
      images: ['https://a0.muscache.com/im/pictures/hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6NzI4NzI2MDcwNDI2NTk1NTg5/original/78d9033f-20d8-40f1-a828-1dc08262c5d0.jpeg?im_w=1200', 'https://a0.muscache.com/im/pictures/aa4e5d01-8a1b-40a2-abd8-2819ad581d07.jpg?im_w=1200'],
      location: 'Auli, India',
      distance: '700 kilometers away',
      dates: 'Jan 15-20',
      price: 9200,
      rating: 4.82,
      reviews: 75,
      type: 'cabin'
    },
    {
      id: 22,
      images: ['https://a0.muscache.com/im/pictures/miso/Hosting-1295421162052249115/original/bfe2554c-bd99-4a08-accf-736819098c9b.jpeg?im_w=1200', 'https://a0.muscache.com/im/pictures/miso/Hosting-1295421162052249115/original/0eda814c-d91b-4448-9966-bee8cf802436.jpeg?im_w=720'],
      location: 'Jaisalmer, India',
      distance: '400 kilometers away',
      dates: 'Dec 22-27',
      price: 8000,
      rating: 4.79,
      reviews: 105,
      type: 'trending'
    },
    {
      id: 23,
      images: ['https://a0.muscache.com/im/pictures/prohost-api/Hosting-1507174985618409151/original/2e97f355-1727-428d-baf7-f1e45af3db51.jpeg?im_w=1200', 'https://a0.muscache.com/im/pictures/prohost-api/Hosting-1507174985618409151/original/a599ab65-bde5-4bd2-8e19-eee3995c991e.jpeg?im_w=1200'],
      location: 'Agra, India',
      distance: '150 kilometers away',
      dates: 'Nov 30-Dec 4',
      price: 6800,
      rating: 4.60,
      reviews: 140,
      type: 'city'
    },
    {
      id: 24,
      images: ['https://a0.muscache.com/im/pictures/prohost-api/Hosting-1511444337849502536/original/6f849f4d-fd5a-41df-8a81-9c95b1fb1e56.jpeg?im_w=1200', 'https://a0.muscache.com/im/pictures/prohost-api/Hosting-1511444337849502536/original/d773ac39-2b7d-4f4b-a4c3-ade9788c5a5d.jpeg?im_w=1200'],
      location: 'Diu, India',
      distance: '500 kilometers away',
      dates: 'Jan 25-30',
      price: 7500,
      rating: 4.88,
      reviews: 99,
      type: 'beach'
    },
    {
      id: 25,
      images: ['https://a0.muscache.com/im/pictures/miso/Hosting-7699650/original/5099e568-e188-4c83-9680-212b9700745f.jpeg?im_w=720', 'https://a0.muscache.com/im/pictures/67a663d6-b6a9-4e8f-86f7-4712d3a71b86.jpg?im_w=1200'],
      location: 'Kasauli, India',
      distance: '680 kilometers away',
      dates: 'Dec 1-5',
      price: 8800,
      rating: 4.91,
      reviews: 160,
      type: 'mountain'
    },
    {
      id: 26,
      images: ['https://a0.muscache.com/im/pictures/miso/Hosting-890139330243149455/original/93db8bbb-eb9b-427d-97e9-21f6bb01f69a.jpeg?im_w=1200', 'https://a0.muscache.com/im/pictures/miso/Hosting-890139330243149455/original/467941f2-76fe-429e-96ab-f97ca03ff75f.jpeg?im_w=1440'],
      location: 'Mahabaleshwar, India',
      distance: '250 kilometers away',
      dates: 'Nov 14-19',
      price: 13000,
      rating: 4.87,
      reviews: 190,
      type: 'pool'
    },
    {
      id: 27,
      images: ['https://a0.muscache.com/im/pictures/hosting/Hosting-1367256445739882446/original/7f985274-5bb3-491b-8cae-3dc71b0df9b2.jpeg?im_w=1200', 'https://a0.muscache.com/im/pictures/hosting/Hosting-1367256445739882446/original/641896b0-324f-42a0-bc70-07fda7105d8a.jpeg?im_w=1200'],
      location: 'Kashmir, India',
      distance: '2000 kilometers away',
      dates: 'Feb 10-15',
      price: 16500,
      rating: 4.99,
      reviews: 500,
      type: 'luxury'
    },
    {
      id: 28,
      images: ['https://a0.muscache.com/im/pictures/hosting/Hosting-1341792086586111431/original/8ff1a902-ed8b-40f5-9cee-65b38024f47d.jpeg?im_w=1200', 'https://a0.muscache.com/im/pictures/hosting/Hosting-1341792086586111431/original/c416fe49-82cd-4f30-ab8a-bab6d4456720.jpeg?im_w=720'],
      location: 'Gokarna, India',
      distance: '1000 kilometers away',
      dates: 'Nov 21-26',
      price: 9000,
      rating: 4.84,
      reviews: 170,
      type: 'beach'
    },
    {
      id: 29,
      images: ['https://a0.muscache.com/im/pictures/hosting/Hosting-1178698099844872130/original/f6475c73-aacc-4f25-a488-481dad0fc994.jpeg?im_w=1200', 'https://a0.muscache.com/im/pictures/hosting/Hosting-1178698099844872130/original/f0b6ee4f-edbe-4cb7-b3b7-a47b5bd39747.jpeg?im_w=1200'],
      location: 'McLeod Ganj, India',
      distance: '900 kilometers away',
      dates: 'Oct 25-30',
      price: 7000,
      rating: 4.72,
      reviews: 100,
      type: 'mountain'
    },
    {
      id: 30,
      images: ['https://a0.muscache.com/im/pictures/hosting/Hosting-1354272157837989272/original/8d02c2ac-b535-4623-a871-3c2d58390ac0.jpeg?im_w=1200', 'https://a0.muscache.com/im/pictures/hosting/Hosting-1354272157837989272/original/e2c32b6a-09a4-42ec-8611-936abf0bdbdc.jpeg?im_w=720'],
      location: 'Varanasi, India',
      distance: '950 kilometers away',
      dates: 'Dec 12-17',
      price: 5500,
      rating: 4.55,
      reviews: 80,
      type: 'city'
    },
    {
      id: 31,
      images: ['https://a0.muscache.com/im/pictures/miso/Hosting-781509560919357613/original/c38bbec9-f14f-4fd6-a210-c00da86d9c3d.jpeg?im_w=1200', 'https://a0.muscache.com/im/pictures/miso/Hosting-781509560919357613/original/c1db74bd-6388-42fe-84fe-1f1a9e3bbeee.jpeg?im_w=720'],
      location: 'Kutch, India',
      distance: '480 kilometers away',
      dates: 'Jan 8-13',
      price: 10000,
      rating: 4.83,
      reviews: 135,
      type: 'country'
    },
    {
      id: 32,
      images: ['https://a0.muscache.com/im/pictures/b6664948-c77a-4a13-90a5-3a6f1d3cbf29.jpg?im_w=1200', 'https://a0.muscache.com/im/pictures/156bccd4-b11a-41f5-a457-5a4cd4d8b974.jpg?im_w=1200'],
      location: 'Nainital, India',
      distance: '580 kilometers away',
      dates: 'Nov 4-9',
      price: 7900,
      rating: 4.78,
      reviews: 120,
      type: 'cabin'
    },
    {
      id: 33,
      images: ['https://a0.muscache.com/im/pictures/hosting/Hosting-1304346665518904568/original/3eed0ec6-e810-465e-b091-60a2ea472a36.jpeg?im_w=1200', 'https://a0.muscache.com/im/pictures/hosting/Hosting-1309398666604724669/original/cd86b44d-3bf1-44b2-9873-49bced822e27.jpeg?im_w=720'],
      location: 'Amritsar, India',
      distance: '300 kilometers away',
      dates: 'Dec 28-Jan 2',
      price: 6200,
      rating: 4.68,
      reviews: 95,
      type: 'city'
    },
    {
      id: 34,
      images: ['https://a0.muscache.com/im/pictures/miso/Hosting-1184873002678535706/original/968202f4-4b22-4201-bf6e-29956e45d76a.jpeg?im_w=1200', 'https://a0.muscache.com/im/pictures/miso/Hosting-1184873002678535706/original/093aa5f4-cb7b-4f53-9526-0facd2424107.jpeg?im_w=720'],
      location: 'Pahalgam, India',
      distance: '2100 kilometers away',
      dates: 'Mar 1-5',
      price: 12800,
      rating: 4.97,
      reviews: 188,
      type: 'luxury'
    },
    {
      id: 35,
      images: ['https://a0.muscache.com/im/pictures/4e499487-2213-4bec-8402-d481f3a1894c.jpg?im_w=1200', 'https://a0.muscache.com/im/pictures/a263c8f9-70b5-4935-82f3-db54f328670b.jpg?im_w=1200'],
      location: 'Hampi, India',
      distance: '980 kilometers away',
      dates: 'Nov 19-24',
      price: 6900,
      rating: 4.70,
      reviews: 110,
      type: 'trending including Horse Riding'
    },
    {
      id: 36,
      images: ['https://a0.muscache.com/im/pictures/miso/Hosting-596907587974128216/original/c033a150-2b19-40e0-ae13-5b20870d4dac.jpeg?im_w=1200', 'https://a0.muscache.com/im/pictures/4a0acc6a-cb5a-4aaf-8c88-9fb192bfbad1.jpg?im_w=1200'],
      location: 'Lonavala, India',
      distance: '50 kilometers away',
      dates: 'Dec 6-9',
      price: 11000,
      rating: 4.89,
      reviews: 215,
      type: 'pool'
    },
    {
      id: 37,
      images: ['https://a0.muscache.com/im/pictures/hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6OTg1NDc1MTg1ODEwNjQ2OTYw/original/c8727d9c-b5c6-4858-94bb-8a0f44f6bf7f.jpeg?im_w=1200', 'https://a0.muscache.com/im/pictures/hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6OTg1NDc1MTg1ODEwNjQ2OTYw/original/2d50d244-33c2-4927-af4a-96591340b44a.jpeg?im_w=720'],
      location: 'Dharamshala, India',
      distance: '820 kilometers away',
      dates: 'Jan 22-27',
      price: 7300,
      rating: 4.75,
      reviews: 125,
      type: 'mountain'
    },
    {
      id: 38,
      images: ['https://a0.muscache.com/im/pictures/hosting/Hosting-1473041531115841590/original/07e77474-e97e-401a-9c7b-ee4a231c5b72.jpeg?im_w=1200', 'https://a0.muscache.com/im/pictures/hosting/Hosting-1473041531115841590/original/2f351921-2936-4111-bcb5-475f29feb543.jpeg?im_w=720'],
      location: 'Thekkady, India',
      distance: '1350 kilometers away',
      dates: 'Feb 18-23',
      price: 9700,
      rating: 4.86,
      reviews: 145,
      type: 'country'
    },

    {
      id: 39,
      images: ['https://a0.muscache.com/im/pictures/f6e73e93-8aa7-4c0c-957a-486cdbf1dc07.jpg?im_w=1200', 'https://a0.muscache.com/im/pictures/6f42797d-421f-4f99-8876-97fbc2b8b367.jpg?im_w=720'],
      location: 'Daman, India',
      distance: '48 kilometers away Sea View',
      dates: 'Jan 8-13',
      price: 39000,
      rating: 4.83,
      reviews: 135,
      type: 'country'
    },
    {
      id: 40,
      images: ['https://a0.muscache.com/im/pictures/6083b05a-7cd2-4f61-bbc1-8ea934021e9a.jpg?im_w=1200', 'https://a0.muscache.com/im/pictures/0ffcc9a3-6093-4cfa-a4e8-01f63fcfee4b.jpg?im_w=1440'],
      location: 'GirForest, India',
      distance: '580 kilometers away',
      dates: 'Nov 4-9',
      price: 7900,
      rating: 4.78,
      reviews: 120,
      type: 'cabin'
    },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    filterListings();
  }, [activeCategory, searchData]);

  const filterListings = () => {
    let filtered = allListings;
    if (activeCategory !== 'all') {
      const selectedCategory = categories.find(c => c.id === activeCategory);
      if (selectedCategory && selectedCategory.type !== 'all') {
        filtered = filtered.filter(l => l.type === selectedCategory.type);
      }
    }
    if (searchData.location) {
      filtered = filtered.filter(l => l.location.toLowerCase().includes(searchData.location.toLowerCase()));
    }
    setFilteredListings(filtered);
  };

  const handleImageNav = (listingId, direction, e) => {
    e.stopPropagation();
    setCurrentImageIndex(prev => {
      const current = prev[listingId] || 0;
      const listing = allListings.find(l => l.id === listingId);
      if (!listing) return prev;
      const maxIndex = listing.images.length - 1;
      return {
        ...prev,
        [listingId]: direction === 'next' ? (current >= maxIndex ? 0 : current + 1) : (current <= 0 ? maxIndex : current - 1),
      };
    });
  };

  const toggleFavorite = (listingId, e) => {
    e.stopPropagation();
    setFavorites(prev => {
      const newFav = new Set(prev);
      newFav.has(listingId) ? newFav.delete(listingId) : newFav.add(listingId);
      return newFav;
    });
  };

  const displayedListings = filteredListings.length > 0 ? filteredListings : allListings;

  return (
  <div className="min-h-screen bg-gray-50">
    <Header
        scrolled={scrolled}
        searchData={searchData}
        setShowSearchModal={setShowSearchModal}
        showMenu={showMenu}
        setShowMenu={setShowMenu}
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
        categories={categories}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-40 pb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {displayedListings.map(listing => (
            <ListingCard
              key={listing.id}
              listing={listing}
              currentImageIndex={currentImageIndex}
              handleImageNav={handleImageNav}
              favorites={favorites}
              toggleFavorite={toggleFavorite}
              setBooking={setBooking}
            />
          ))}
        </div>

        {displayedListings.length === 0 && (
          <div className="text-center py-20">
            <h3 className="text-2xl font-semibold text-gray-900 mb-2">No exact matches</h3>
            <p className="text-gray-600">Try adjusting your search or filters</p>
            <button
              onClick={() => {
                setActiveCategory('all');
                setSearchData({ location: '', checkIn: '', checkOut: '', guests: 1 });
              }}
              className="mt-6 px-6 py-3 border-2 border-gray-900 rounded-lg font-semibold hover:bg-gray-50 transition"
            >
              Clear all filters
            </button>
          </div>
        )}
      </main>
      
       
      <SearchModal
        showSearchModal={showSearchModal}
        setShowSearchModal={setShowSearchModal}
        searchData={searchData}
        setSearchData={setSearchData}
        setActiveCategory={setActiveCategory}
        filterListings={filterListings}
      />

      <BookingModal
        booking={booking}
        setBooking={setBooking}
        searchData={searchData}
        setSearchData={setSearchData}
        setPayment={setPayment}
      />

      <PaymentModal
        payment={payment}
        setPayment={setPayment}
        searchData={searchData}
      />

      <Footer />
    </div>
  );
}

