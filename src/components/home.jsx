import React from 'react'
import HomeImage from '../assets/homeImage.png'
import Star from '../assets/star.svg'
import homeImage2 from '../assets/2ndSectionImage.png'
import Villa from '../assets/house.svg'
import Money from '../assets/money.svg'
import Arrow from '../assets/arrow.png'
import LearnMore from '../assets/learnMoreBtn.svg'
import Trophy from '../assets/trophy.svg'
import DownArrow from '../assets/arrow-down.svg'
import Search from '../assets/search.svg'
import BuyHouse from '../assets/buyHouse.svg'
import SaleHouse from '../assets/saleHouse.svg'
import RentHouse from '../assets/rentHouse.svg'
import FindHome from '../assets/FindHome.png'
import Excavator from '../assets/excavator.svg'
import Office from '../assets/office.svg'
import InteriorDesign from '../assets/interiorDesign.svg'
import Map from '../assets/map.svg'
import SecGuy1 from '../assets/5thSecGuy1.png'
import SecGuy2 from '../assets/5thSecGuy2.png'
import SecGuy3 from '../assets/5thSecGuy3.png'
import SecGuy4 from '../assets/5thSecGuy4.png'
import People from '../assets/fluentPeople.svg'
import Bed1 from '../assets/bed1.png'
import Bed2 from '../assets/bed2.png'
import Bed3 from '../assets/bed3.png'
import Bed4 from '../assets/bed4.png'
import Bed5 from '../assets/bed5.png'
import Bed6 from '../assets/bed6.png'
import Avatar1 from '../assets/Avatar1.png'
import Avatar2 from '../assets/Avatar2.png'
import Avatar3 from '../assets/Avatar3.png'
import QuoteUp from '../assets/quote-Up1.png'
import QuoteDown from '../assets/quote-Down1.png'
import PopBed1 from '../assets/popBed1.png'
import PopBed2 from '../assets/popBed2.png'
import PopBed3 from '../assets/popBed3.png'
import TechLogo from '../assets/TechLogo.png'
import HexaLogo from '../assets/HexaLogo.png'
import RealEstateLogo from '../assets/RealEstateLogo.png'
import RealEstateLogo2 from '../assets/RealEstateLogo2.png'
import RealEstateLogo3 from '../assets/RealEstateLogo3.png'
import Video from '../assets/videoImage.png'
import NewsFeed1 from '../assets/newsFeed1.png'
import NewsFeed2 from '../assets/newsFeed2.png'
import NewsFeed3 from '../assets/newsFeed3.png'
import NewsFeed4 from '../assets/newsFeed4.png'
import NewsFeed5 from '../assets/newsFeed5.png'
import NewsFeed6 from '../assets/newsFeed6.png'





const home = () => {
  return (
    <div  >
        {/* HERO SECTION */}
        <section className='h-[650px]  w-full bg-[#F4F9FF] flex items-center justify-center gap-8 pb-15 ' >
            <div className='h-[382px] w-[450px] ml-[12px] flex flex-col items-start justify-center gap-6' >
                <h1 className='font-bold text-[52px]' >Discover A Place You'll Love To Live</h1>

                <div>
                <p className="text-[10px]" >Homie is a real estate soluation that gives you the local scoop about homes.</p>
                <p className="text-[10px]" >Search confidently with your trusted source of homes for sale or rent.</p>
                </div>

                <button className='h-[35px] w-[134px] bg-[#0061E0] text-white text-[16px]' >Make an Enquiry</button>
            </div>

            <div className='relative h-[412px] w-[377px] ml-[35px] flex flex-col items-center ' >
                <img src={HomeImage} alt="Home" className="h-full w-full object-cover" />

                <div className="absolute bottom-[-42px] left-1/2 -translate-x-1/2 bg-[#FFF] h-[110px] w-[155px] rounded-[3px] flex flex-col items-center justify-center gap-1 p-4 shadow-lg" >
                    <p className="text-[10px] text-[#7C8893]">Buy Your Dream Home</p>
                    <p className="text-[24px] text-[#0061E0] font-bold  ">80+</p>
                    <p className="text-[10px] text-[#7C8893] font-bold">Home Available</p>
                    <button className='h-[15px] w-[70px] rounded-[3px] bg-[#0061E0] text-white text-[9px]' >view details</button>
                </div>

                <div className="absolute bottom-[290px] left-2/2 -translate-x-[54%] bg-[#fff] h-fit w-[183px] flex px-3 py-2 rounded-[3px] shadow-lg" >
                    <p className='text-[14px] text-[#787878]' >Customer Rating</p>
                    <p className='font-bold text-[14px] ml-2' >4.9</p>
                    <img src={Star} alt="Star" className="h-[16px] w-[16px] pl-[2px] pt-[4px] " />
                </div>
            </div>
        </section>

        {/* 2ND SECTION */}
        <section className=" relative h-[620px] w-full bg-[#fff] flex items-center justify-center flex-col  " >

            <div className='absolute top-[-40px]  h-[101px] w-[910px] bg-white shadow-lg flex items-center justify-center gap-6 ' >

                <div className='flex items-center justify-between w-[195px]  px-4  py-2 border-1 border-[#7C8893] ' >
                    <p className='text-[#7C8893] text-[14px] ' >Choice Location</p>
                    <img src={DownArrow} alt="" />
                </div>
                <div className='flex items-center justify-between w-[195px]  px-4  py-2 border-1 border-[#7C8893] ' >
                    <p className='text-[#7C8893] text-[14px] ' >Bedroom</p>
                    <img src={DownArrow} alt="" />
                </div>
                <div className='flex items-center justify-between w-[195px]  px-4  py-2 border-1 border-[#7C8893] ' >
                    <p className='text-[#7C8893] text-[14px] ' >For Rent</p>
                    <img src={DownArrow} alt="" />
                </div>

                <div className='flex items-center justify-center gap-3 w-[110px] h-[41px] bg-[#0061E0]  px-4  py-2' >
                    <img src={Search} alt="" className='h-[17px] w-[17px] ' />
                    <p className='text-[13px] text-[#fff] ' >Search</p>
                </div>
            </div>

            <div className='h-[550px] w-[910px] flex items-start justify-between mt-35 ' >

                <div className='flex flex-col relative' >
                    <img src={homeImage2} alt="Home" className="h-[420px] w-[300px] object-cover ml-10 z-0" />

                <div className="absolute bottom-[-42px] left-22.5 -translate-x-1/2 bg-white rounded-md   h-fit w-[183px] flex flex-col items-start justify-center gap-1 py-4 ml-0 pl-6 shadow-lg z-10" >

                    <img src={Trophy} alt="Trophy" className="h-[60px] w-[60px] " />

                    <p className='font-medium w-[100px] ' >National
                       Real Estate
                       Awards
                    </p>

                    <p className='text-[#7C8893] text-[15px]' >Analysis</p>

                </div>

                </div>

                <div className="h-[300px] w-[503px] pt-[15px] flex flex-col gap-0  " >

                    <p className='text-[#0061E0] font-medium text-[13px] ' >ABOUT US</p>

                    <div className=' w-full h-fit flex flex-col gap-6 ' >
                        <h1 className='font-medium text-[36px]' >We're On A Mission To Change
                            View Of RealEstate Field.
                        </h1>
                        <p className='text-[13px]' >Lorem ipsum dolor sit amet consectetur adipisicing elit ux sed eiusmod tempor
                        incididunt ut labore et dolore.enim admix minim veniam quis nostrud.
                        </p>
                    </div>

                    <div className="flex justify-start gap-9 mt-5 ml-4 " >

                        <div className='w-[200px] flex flex-col gap-1 ' >
                            <img src={Villa} alt="Villa" className=" h-[67px] w-[67px] " />
                            <h2 className='font-medium' >Modern Villas</h2>
                            <p className='text-[13px]' >When unknown printer took galley
                                of type and scrambled.</p>
                        </div>

                        <div className='w-[200px] flex flex-col gap-1 ' >
                            <img src={Money} alt="Money" className=" h-[67px] w-[67px] " />
                            <h2 className='font-medium' >Affordable Prices</h2>
                            <p className='text-[13px]' >When unknown printer took galley
                                of type and scrambled.</p>
                        </div>

                    </div>

                    <div className='h-fit w-fit' >
                        <img src={LearnMore} alt="" className='h-[80px] w-[80px]' />
                    </div>

                </div>

            </div>

        </section>

        {/* 3RD SECTION */}
        <section className='h-[530px]  w-full  flex items-center justify-start pt-7 gap-3 flex-col' >
            <p className='text-[#0061E0] font-medium text-[14px] ' >OUR SERVICES</p>
            <h2 className='text-[36px] font-medium' >OUR MAIN FOCUS</h2>

            <div className='h-[300px] w-[910px] flex items-center justify-between mt-10 gap-4 ' >

                {/* CARDS */}
                <div className='bg-white h-[300px] w-[300px] shadow-lg flex flex-col items-center justify-center gap-4 rounded-md' >

                    <div className='rounded-full shadow-lg bg-white h-[60px] w-[60px] flex items-center justify-center mx-auto mt-4 ' >
                        <img src={BuyHouse} alt="" className='h-[40px] w-[40px] ' />
                    </div>

                    <h2 className=' font-medium text-[25px]' >Buy a Home</h2>

                    <p className='text-[#7C8893] text-[12px] text-center w-[250px] ' >over 1 million+ homes for sale available on the
                        website, we can match you with a house you will
                        want to call home.
                    </p>

                    <button className='text-[#7C8893] text-[16px] ' >Learn More</button>
                </div>

                <div className='bg-white h-[300px] w-[300px] shadow-lg flex flex-col items-center justify-center gap-4 rounded-md' >

                    <div className='rounded-full shadow-lg bg-white h-[60px] w-[60px] flex items-center justify-center mx-auto mt-4 ' >
                        <img src={BuyHouse} alt="" className='h-[40px] w-[40px] ' />
                    </div>

                    <h2 className=' font-medium text-[25px]' >Rent a Home</h2>

                    <p className='text-[#7C8893] text-[12px] text-center w-[250px] ' >over 1 million+ homes for sale available on the
                        website, we can match you with a house you will
                        want to call home.
                    </p>

                    <button className='text-[#7C8893] text-[16px] ' >Learn More</button>
                </div>

                <div className='bg-white h-[300px] w-[300px] shadow-lg flex flex-col items-center justify-center gap-4 rounded-md' >

                    <div className='rounded-full shadow-lg bg-white h-[60px] w-[60px] flex items-center justify-center mx-auto mt-4 ' >
                        <img src={BuyHouse} alt="" className='h-[40px] w-[40px] ' />
                    </div>

                    <h2 className=' font-medium text-[25px]' >Sale a Home</h2>

                    <p className='text-[#7C8893] text-[12px] text-center w-[250px] ' >over 1 million+ homes for sale available on the
                        website, we can match you with a house you will
                        want to call home.
                    </p>

                    <button className='text-[#7C8893] text-[16px] ' >Learn More</button>
                </div>

            </div>

        </section>

        {/* 4TH SECTION */}
        <section className='h-[230px] w-full bg-[#E2EFFF] flex items-center justify-center' >

            <div className='flex items-center justify-center gap-40' >

                <div className='flex flex-col items-center justify-center gap-1' >
                    <img src={Excavator} alt="" className='h-[70px] w-[70px] ' />
                    <h2 className='text-[27px] font-bold' >260+</h2>
                    <p className='text-[#7C8893] text-[13px] ' >Total Construction</p>
                </div>

                <div className='flex flex-col items-center justify-center gap-1' >
                    <img src={InteriorDesign} alt="" className='h-[70px] w-[70px] ' />
                    <h2 className='text-[27px] font-bold' >110+</h2>
                    <p className='text-[#7C8893] text-[13px] ' >Apartio Rooms</p>
                </div>

                <div className='flex flex-col items-center justify-center gap-1' >
                    <img src={Office} alt="" className='h-[70px] w-[70px] ' />
                    <h2 className='text-[27px] font-bold' >190+</h2>
                    <p className='text-[#7C8893] text-[13px] ' >Appartments Sold</p>
                </div>

                <div className='flex flex-col items-center justify-center gap-1' >
                    <img src={Map} alt="" className='h-[70px] w-[70px] ' />
                    <h2 className='text-[27px] font-bold' >560+</h2>
                    <p className='text-[#7C8893] text-[13px] ' >Total Area sq</p>
                </div>

            </div>
        </section>

        {/* 5TH SECTION */}
        <section className="py-20 px-6 bg-white">

            {/* Agents Header */}
            <div className="text-center mb-12">
                <p className="text-[#0061E0] text-xs font-semibold uppercase tracking-widest mb-2">
                Expertise Is Here
                </p>
                <h2 className="text-3xl font-medium text-gray-900">Our Growing Agents</h2>
            </div>

            {/* Agent Cards Grid */}
            <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
                {[
                { name: "David Wing", company: "Eco Builders", exp: "3 Years Experience", expColor: "bg-blue-500", img: SecGuy1 },
                { name: "Mike Hue", company: "Architect Design", exp: "4 Years Experience", expColor: "bg-blue-600", img: SecGuy2 },
                { name: "Ela Steven", company: "Interior Design", exp: "3 Years Experience", expColor: "bg-blue-500", img: SecGuy3 },
                { name: "Billi Butcher", company: "Sweet Home", exp: "5 Years Experience", expColor: "bg-yellow-500", img: SecGuy4 },
                ].map((agent, i) => (
                <div key={i} className=" border-gray-200 rounded-lg overflow-hidden shadow-lg transition-shadow p-4">
                    {/* Image Placeholder */}
                    <div className="relative w-full h-48 bg-gray-100">
                    <img src={agent.img} alt={agent.name} className="w-full h-full object-cover" />
                    <span className={`absolute bottom-0 left-0 text-[#0061E0] bg-white/80 text-xs font-medium px-3 py-1 `}>
                        {agent.exp}
                    </span>
                    </div>

                    {/* Card Body */}
                    <div className="flex flex-col items-start justify-center gap-1 mt-2">
                    <h3 className="text-sm font-medium text-gray-900">{agent.name}</h3>
                    <p className="text-xs text-gray-500 mb-3">{agent.company}</p>
                    <div className="flex items-center gap-1 text-xs text-gray-500">
                        <svg className="w-3.5 h-3.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                            d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 8V5z" />
                        </svg>
                        <span>Call: +1 234 567 890</span>
                    </div>
                    </div>
                </div>
                ))}
            </div>

            {/* Become an Agent Banner */}
            <div className="max-w-4xl mx-auto bg-[#E2EFFF]  px-8 py-6 flex items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                {/* Icon */}
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm flex-shrink-0">
                    {/* <svg className="w-6 h-6 text-blue-500" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
                    </svg> */}
                    <img src={People} alt="Find Home" className="h-6 w-6" />
                </div>
                <div>
                    <h3 className="text-xl font-bold text-gray-900">Become An Agent</h3>
                    <p className="text-md text-gray-500">Agent hen an unknown printer took a galley scramble</p>
                </div>
                </div>
                <button className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-5 py-2.5 rounded transition-colors flex-shrink-0">
                Join Now
                </button>
            </div>

        </section>

        {/* 6TH SECTION */}
        <section className="py-8 mb-7 px-6 w-full bg-white">
            {/* Header */}
            <div className="text-center mb-12">
                <p className="text-blue-500 text-xs font-semibold uppercase tracking-widest mb-2">
                Featured Listing
                </p>
                <h2 className="text-3xl font-bold text-gray-900 leading-snug">
                We Bring Dream Homes <br /> To Reality
                </h2>
            </div>

            {/* Listings Grid */}
            <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                {
                    address: "1963 S Crescent Heights Blvd",
                    location: "Hills, CA 90210",
                    sqft: "2400",
                    garages: "2",
                    bedrooms: "30",
                    bathrooms: "8",
                    agent: "Mia Tel Smith",
                    daysAgo: "1 days ago",
                    price: "$5,304,000",
                    badge: "For Sale",
                    badgeColor: "bg-[#0D263B]",
                    img: Bed1,
                },
                {
                    address: "302 North Plam Drive",
                    location: "Beverly Hills, CA 90210",
                    sqft: "1300",
                    garages: "3",
                    bedrooms: "26",
                    bathrooms: "11",
                    agent: "Adam Smith",
                    daysAgo: "3 days ago",
                    price: "$5,142,000",
                    badge: "For Rent",
                    badgeColor: "bg-[#0D263B]",
                    img: Bed2,
                },
                {
                    address: "28 Quaker Road, Manhasset",
                    location: "California Hills, CA 90210",
                    sqft: "2020",
                    garages: "2",
                    bedrooms: "22",
                    bathrooms: "11",
                    agent: "Davis Lon",
                    daysAgo: "3 days ago",
                    price: "$4,784,000",
                    badge: "For Sale",
                    badgeColor: "bg-[#0D263B]",
                    img: Bed3,
                },
                {
                    address: "Sofi Berryessa 750 King Road",
                    location: "Los Angel, CA 90210",
                    sqft: "2350",
                    garages: "4",
                    bedrooms: "19",
                    bathrooms: "12",
                    agent: "Leo Hue",
                    daysAgo: "2 days ago",
                    price: "$3,534,000",
                    badge: "For Sale",
                    badgeColor: "bg-[#0D263B]",
                    img: Bed4,
                },
                {
                    address: "1203 Orren Street, Northeast",
                    location: "Louisiana, CA 90291",
                    sqft: "1600",
                    garages: "3",
                    bedrooms: "35",
                    bathrooms: "6",
                    agent: "Tom Steven",
                    daysAgo: "6 days ago",
                    price: "$3,142,000",
                    badge: "For Rent",
                    badgeColor: "bg-[#0D263B]",
                    img: Bed5,
                },
                {
                    address: "28 Ridge Road, Manhasset",
                    location: "Claremont, CA 90210",
                    sqft: "2020",
                    garages: "3",
                    bedrooms: "20",
                    bathrooms: "11",
                    agent: "David Johnson",
                    daysAgo: "7 days ago",
                    price: "$2,384,000",
                    badge: "For Sale",
                    badgeColor: "bg-[#0D263B]",
                    img: Bed6,
                },
                ].map((listing, i) => (
                <div key={i} className=" overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                    {/* Image Placeholder */}
                    <div className="relative w-full h-44 bg-gray-100">
                    <img src={listing.img} alt={listing.address} className="w-full h-full object-cover" />
                    <span className={`absolute top-3 left-3 text-white text-xs font-semibold px-2.5 py-1 rounded ${listing.badgeColor} `}>
                        {listing.badge}
                    </span>
                    </div>

                    {/* Card Body */}
                    <div className="p-4 ">
                    {/* Title & Location */}
                    <div className="flex flex-col items-center justify-center gap-1">
                        <h3 className="text-sm font-bold text-gray-900 mb-1">{listing.address}</h3>
                        <div className="flex items-center gap-1 text-xs text-gray-400 mb-3">
                            <svg className="w-3 h-3 text-[#0061E0]" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                            </svg>
                            <span>{listing.location}</span>
                        </div>
                    </div>

                    {/* Divider */}
                    <div className="border-t border-gray-200 my-1" />

                    {/* Stats Grid */}
                    <div className="grid grid-cols-2 gap-x-6 gap-y-1.5 text-xs text-gray-500 mb-3">
                        <div className="flex items-center gap-1">
                        <svg className="w-3.5 h-3.5 text-[#0061E0]" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
                        </svg>
                        <span>{listing.sqft} Square Feet</span>
                        </div>

                        <div className="flex items-center gap-1">
                        <svg className="w-3.5 h-3.5 text-[#0061E0]" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M18 9V7a2 2 0 00-2-2H8a2 2 0 00-2 2v2H4v11h16V9h-2zm-8-2h4v2h-4V7z" />
                        </svg>
                        <span>{listing.garages} Garages</span>
                        </div>

                        <div className="flex items-center gap-1">
                        <svg className="w-3.5 h-3.5 text-[#0061E0]" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M7 13c1.66 0 3-1.34 3-3S8.66 7 7 7s-3 1.34-3 3 1.34 3 3 3zm12-6h-8v7H3V5H1v15h2v-3h18v3h2v-9a4 4 0 00-4-4z" />
                        </svg>
                        <span>{listing.bedrooms} Bedrooms</span>
                        </div>

                        <div className="flex items-center gap-1">
                        <svg className="w-3.5 h-3.5 text-[#0061E0]" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M21 10H7V7a2 2 0 014 0h2a4 4 0 00-8 0v3H3a1 1 0 00-1 1v2a5 5 0 004 4.9V20h2v-2h8v2h2v-2.1A5 5 0 0022 13v-2a1 1 0 00-1-1z" />
                        </svg>
                        <span>{listing.bathrooms} Bathrooms</span>
                        </div>
                    </div>

                    {/* Divider */}
                    <div className="border-t border-gray-200 my-1" />

                    {/* Agent & Date */}
                    <div className="flex items-center justify-between text-xs text-gray-400">
                        <div className="flex items-center gap-1">
                        <svg className="w-3.5 h-3.5 text-[#0061E0]" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
                        </svg>
                        <span>{listing.agent}</span>
                        </div>
                        <div className="flex items-center gap-1">
                        <svg className="w-3.5 h-3.5 text-[#0061E0]" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm.5 5v5.25l4.5 2.67-.75 1.23L11 13V7h1.5z" />
                        </svg>
                        <span>{listing.daysAgo}</span>
                        </div>
                    </div>
                    </div>

                    {/* Price Button */}
                    <button className="w-full bg-[#0061E0] hover:bg-blue-700 text-white text-sm font-semibold py-3 transition-colors">
                    {listing.price}
                    </button>
                </div>
                ))}
            </div>

        </section>

        {/* 7TH SECTION */}
        <section className="py-20 px-6 bg-blue-50 relative overflow-hidden">
            {/* Decorative Quote Marks */}
            <img src={QuoteUp} alt="Quote Up" className="absolute top-6 left-56 text-8xl font-serif text-blue-200 leading-none select-none" />
            <img src={QuoteDown} alt="Quote Down" className="absolute bottom-6 right-56 text-8xl font-serif text-blue-200 leading-none select-none" />
            {/* <span className="absolute top-6 left-8 text-8xl font-serif text-blue-200 leading-none select-none">"</span>
            <span className="absolute bottom-6 right-8 text-8xl font-serif text-blue-200 leading-none select-none">"</span> */}

            {/* Header */}
            <div className="text-center mb-12">
                <p className="text-blue-500 text-xs font-semibold uppercase tracking-widest mb-2">
                Our Testimonials
                </p>
                <h2 className="text-3xl font-bold text-gray-900">What Our Customers Says</h2>
            </div>

            {/* Testimonial Cards */}
            <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
                {[
                {
                    text: "I could probably go into sales for you. I am completely blown away. After using SEO my business skyrocketed! The very best.",
                    name: "Grace Hall",
                    role: "Customer",
                    img: Avatar1,
                },
                {
                    text: "I received very good care at Clinicity Clinic, and the doctor took the time to explain the medications he was prescribing and why.",
                    name: "Connor Walker",
                    role: "Customer",
                    img: Avatar2,
                },
                {
                    text: "I have insurance and still go to this clinic. The cost is in line with my copy to do and I don't need to make an appointment.",
                    name: "Kira Wood",
                    role: "Customer",
                    img: Avatar3,
                },
                ].map((t, i) => (
                <div key={i} className="bg-white rounded-2xl p-6 shadow-sm flex flex-col gap-6">
                    {/* Review Text */}
                    <p className="text-sm text-gray-500 leading-relaxed">{t.text}</p>

                    {/* Reviewer */}
                    <div className="flex items-center gap-3">
                        <img src={t.img} alt={t.name} className="w-10 h-10 rounded-full object-cover" />   
                    <div>
                        <p className="text-sm font-bold text-gray-900">{t.name}</p>
                        <p className="text-xs text-gray-400">{t.role}</p>
                    </div>
                    </div>
                </div>
                ))}
            </div>

            {/* Dots Pagination */}
            <div className="flex items-center justify-center gap-2">
                {[0, 1, 2, 3, 4].map((dot, i) => (
                <button
                    key={i}
                    className={`rounded-full transition-all ${
                    i === 0
                        ? "w-4 h-4 bg-blue-500 border-2 border-blue-500"
                        : "w-3 h-3 bg-transparent border-2 border-blue-300"
                    }`}
                />
                ))}
            </div>
        </section>

        {/* 8TH SECTION */}
        <section className="py-20 px-6 bg-white">
            {/* Header */}
            <div className="text-center mb-12">
                <p className="text-blue-500 text-xs font-semibold uppercase tracking-widest mb-2">
                Properties
                </p>
                <h2 className="text-3xl font-bold text-gray-900">Our Popular Properties</h2>
            </div>

            {/* Property Cards */}
            <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
                {[
                {
                    price: "$300,000",
                    address: "5930 North Carolina Ave. 21BC",
                    city: "California, USA",
                    beds: 4,
                    baths: 3,
                    agentName: "William Hue",
                    agentRole: "Estate Agents",
                    badge: "Singapore",
                    badgeColor: "bg-[#0061E0]",
                    active: true,
                    img: Bed1,
                    avatar: Avatar2
                },
                {
                    price: "$350,000",
                    address: "9230 North Carolina Ave. 21BC",
                    city: "Los Angels, USA",
                    beds: 5,
                    baths: 3,
                    agentName: "Adam Smith",
                    agentRole: "Estate Agents",
                    badge: "Los Angels",
                    badgeColor: "bg-[#0061E0]",
                    active: false,
                    img: Bed2,
                    avatar: Avatar3
                },
                {
                    price: "$500,000",
                    address: "5930 North Carolina Ave. 21BC",
                    city: "Houston, USA",
                    beds: 6,
                    baths: 4,
                    agentName: "Butcher Bos",
                    agentRole: "Estate Agents",
                    badge: "California",
                    badgeColor: "bg-[#0061E0]",
                    active: false,
                    img: Bed3,
                    avatar: Avatar1
                },
                ].map((p, i) => (
                <div key={i} className="border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                    <div className="relative w-full h-44 bg-gray-100">
                    <img src={p.img} alt={p.address} className=" w-full h-44 object-cover z-0" />
                    <span className={`absolute top-3 right-0 text-white text-xs font-medium px-2.5 py-1 z-10 ${p.badgeColor}`}>
                        {p.badge}
                    </span>
                    </div>

                    {/* Card Body */}
                    <div className="p-4">
                    {/* Price */}
                    <p className={`text-base font-medium mb-0.5 ${p.active ? "text-blue-600" : "text-gray-900"}`}>
                        {p.price}
                    </p>

                    {/* Address */}
                    <p className="text-xs text-gray-400 mb-1">{p.address}</p>

                    {/* City */}
                    <p className={`text-sm font-semibold mb-3 ${p.active ? "text-blue-600" : "text-gray-800"}`}>
                        {p.city}
                    </p>

                    {/* Beds & Baths */}
                    <div className="flex items-center gap-4 text-xs text-gray-500 mb-4">
                        <div className="flex items-center gap-1">
                        <svg className="w-3.5 h-3.5 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M7 13c1.66 0 3-1.34 3-3S8.66 7 7 7s-3 1.34-3 3 1.34 3 3 3zm12-6h-8v7H3V5H1v15h2v-3h18v3h2v-9a4 4 0 00-4-4z" />
                        </svg>
                        <span>{p.beds} beds</span>
                        </div>
                        <div className="flex items-center gap-1">
                        <svg className="w-3.5 h-3.5 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M21 10H7V7a2 2 0 014 0h2a4 4 0 00-8 0v3H3a1 1 0 00-1 1v2a5 5 0 004 4.9V20h2v-2h8v2h2v-2.1A5 5 0 0022 13v-2a1 1 0 00-1-1z" />
                        </svg>
                        <span>{p.baths} baths</span>
                        </div>
                    </div>

                    {/* Divider */}
                    <div className="border-t border-gray-100 mb-3" />

                    {/* Agent */}
                    <div className="flex items-center gap-2">

                        <img src={p.avatar} alt={p.agentName} className="w-8 h-8 rounded-full object-cover" />
                        <div>
                        <p className={`text-xs font-semibold ${p.active ? "text-blue-600" : "text-gray-800"}`}>
                            {p.agentName}
                        </p>
                        <p className="text-xs text-gray-400">{p.agentRole}</p>
                        </div>
                    </div>
                    </div>
                </div>
                ))}
            </div>

            {/* Dots Pagination */}
            <div className="flex items-center justify-center gap-2">
                {[0, 1, 2].map((_, i) => (
                <button
                    key={i}
                    className={`rounded-full transition-all ${
                    i === 0
                        ? "w-4 h-4 bg-blue-500"
                        : "w-3 h-3 bg-gray-300"
                    }`}
                />
                ))}
            </div>
        </section>

        {/* 9TH SECTION */}
        <section className='bg-[#F5F5F5] h-[200px] w-full flex items-center justify-center p-8 gap-19' >
            <img src={TechLogo} alt="Newsletter" className='h-[75px] w-[110px] ' />
            <img src={HexaLogo} alt="Newsletter" className='h-[75px] w-[110px] ' />
            <img src={RealEstateLogo} alt="Newsletter" className='h-[75px] w-[110px] ' />
            <img src={RealEstateLogo2} alt="Newsletter" className='h-[75px] w-[110px] ' />
            <img src={RealEstateLogo3} alt="Newsletter" className='h-[75px] w-[110px] ' />

        </section>

        {/* 10TH SECTION */}
        <section className="py-20 px-6 bg-white">
            <div className="max-w-4xl  mx-auto flex flex-col lg:flex-row items-center gap-14">

                {/* Left — Image with Play Button */}
                <div className="relative  flex-shrink-0">
                {/* Image Placeholder — drop your <img> here */}
                <img src={Video} alt="Video Thumbnail" className="w-[420px] h-89 object-cover ml-8" />
                {/* <div className="w-full h-72 rounded-xl bg-gray-100" /> */}

                {/* Play Button Overlay */}
                {/* <button className="absolute inset-0 flex items-center justify-center">
                    <div className="w-14 h-14 bg-blue-600 hover:bg-blue-700 transition-colors rounded-full flex items-center justify-center shadow-lg">
                    <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                    </svg>
                    </div>
                </button> */}
                </div>

                {/* Right — Content */}
                <div className="w-full lg:w-1/2">
                {/* Label */}
                <p className="text-blue-500 text-xs font-semibold uppercase tracking-widest mb-3">
                    Our Facilities
                </p>

                {/* Heading */}
                <h2 className="text-3xl font-bold text-gray-900 leading-snug mb-4">
                    The Experts In Local And <br /> International Property
                </h2>

                {/* Description */}
                <p className="text-[10px] text-gray-500 leading-relaxed mb-6 w-[300px] ">
                    Agent hen an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five
                    centuries, but also the leap into electronic.
                </p>

                {/* Features Grid */}
                <div className="grid grid-cols-2 gap-x-8 gap-y-2 mb-8">
                    {[
                    "Parking Space",
                    "Medical Center",
                    "Swimming Pool",
                    "Kids Playland",
                    "Private Security",
                    "Library Area",
                    ].map((feature, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm text-gray-600">
                        <svg className="w-4 h-4 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                        <span>{feature}</span>
                    </div>
                    ))}
                </div>

                {/* Read More Link */}
                <a href="#" className="inline-flex items-center gap-2 text-sm text-blue-500 hover:text-blue-700 font-medium transition-colors">
                    <span>→</span>
                    <span>Read More</span>
                </a>
                </div>

            </div>
        </section>

        {/* 11TH SECTION */}
        <section className="py-20 px-6 bg-white">
            {/* Header */}
            <div className="text-center mb-12">
                <p className="text-blue-500 text-xs font-semibold uppercase tracking-widest mb-2">
                News And Blogs
                </p>
                <h2 className="text-3xl font-bold text-gray-900">Leatest News Feeds</h2>
            </div>

            {/* Blog Cards Grid */}
            <div className="max-w-[880px]  mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
                {[
                {
                    author: "William Seitz",
                    category: "Apartment",
                    title: "New Apartment Nice in the Best Canadian Cities",
                    date: "July 16, 2022",
                    img: NewsFeed1
                },
                {
                    author: "Michel Seitz",
                    category: "Apartment",
                    title: "Diamond Manor Apartment in the New York",
                    date: "July 13, 2022",
                    img: NewsFeed2
                },
                {
                    author: "Adam Seott",
                    category: "Apartment",
                    title: "Unveils the Best Canadian Cities for Biking",
                    date: "July 15, 2022",
                    img: NewsFeed3
                },
                {
                    author: "William Seitz",
                    category: "Apartment",
                    title: "New Apartment Nice in the Best Canadian Cities",
                    date: "July 16, 2022",
                    img: NewsFeed4
                },
                {
                    author: "Michel Seitz",
                    category: "Apartment",
                    title: "Diamond Manor Apartment in the New York",
                    date: "July 13, 2022",
                    img: NewsFeed5
                },
                {
                    author: "Adam Seott",
                    category: "Apartment",
                    title: "Unveils the Best Canadian Cities for Biking",
                    date: "July 15, 2022",
                    img: NewsFeed6
                },
                ].map((post, i) => (
                <div key={i} className="overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
                    <img src={post.img} alt={post.title} className="w-full h-44 object-cover" />

                    {/* Card Body */}
                    <div className="p-4">
                    {/* Author & Category */}
                    <div className="flex items-center gap-16 text-xs text-gray-400 mb-2">
                        <div className="flex items-center gap-1">
                        <svg className="w-3 h-3 text-[#0061E0]" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
                        </svg>
                        <span>{post.author}</span>
                        </div>
                        <div className="flex items-center gap-1">
                        <svg className="w-3 h-3 text-[#0061E0]" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M17 12h-5v5h5v-5zM16 1v2H8V1H6v2H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V5a2 2 0 00-2-2h-1V1h-2zm3 18H5V8h14v11z" />
                        </svg>
                        <span>{post.category}</span>
                        </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-sm font-medium text-gray-900 leading-snug mb-3">
                        {post.title}
                    </h3>

                    {/* Divider */}
                    <div className="border-t   border-[#D9D9D9] mb-3" />

                    {/* Date & Read More */}
                    <div className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-1 text-gray-400">
                        <svg className="w-3 h-3 text-[#0061E0]" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M17 12h-5v5h5v-5zM16 1v2H8V1H6v2H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V5a2 2 0 00-2-2h-1V1h-2zm3 18H5V8h14v11z" />
                        </svg>
                        <span>{post.date}</span>
                        </div>
                        <a href="#" className="text-[#0061E0] hover:text-[#004ea6] font-semibold uppercase tracking-wide transition-colors">
                        Read More
                        </a>
                    </div>
                    </div>
                </div>
                ))}
            </div>

            {/* View All Button */}
            <div className="flex justify-center">
                <button className="flex items-center gap-2 border border-gray-300 hover:border-[#0061E0] text-gray-600 hover:text-[#0061E0] text-sm px-6 py-2.5 rounded-full transition-colors">
                <span>View All</span>
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
                </button>
            </div>
        </section>

        {/* 12TH SECTION */}
        <section className="bg-[#0061E0] py-10 px-6">
            <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-22">

                {/* Left — Text */}
                <div>
                <h2 className="text-[28px] font-bold text-white mb-1">Join Our Newsletter Now</h2>
                <p className="text-[13px] text-blue-200">Register now to get updates on promotions...</p>
                </div>

                {/* Right — Input + Button */}
                <div className="flex w-full rounded-lg h-[55px] overflow-hidden sm:w-auto">
                <input
                    type="email"
                    placeholder="Enter Your Email To Subscribe..."
                    className="w-full sm:w-80 px-4 py-3 text-sm text-gray-700 bg-white placeholder-gray-400 outline-none rounded-none"
                />
                <button className="bg-[#0D263B] hover:bg-gray-800 text-white text-xs font-bold uppercase tracking-widest px-5 py-3 transition-colors whitespace-nowrap">
                    Subscribe
                </button>
                </div>

            </div>
        </section>

        {/* Footer */}

        
    </div>
  )
}

export default home