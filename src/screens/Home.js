import React, { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Card from '../components/Card'
// import { useEffect, useState } from 'react'


export default function Home() {
    const [search, setSearch] = useState('');
    const [foodCat, setFoodCat] = useState([]);
    const [foodItem, setFoodItem] = useState([]);

    const loadData = async () => {
        console.log("loadData called");
        let response = await fetch("http://localhost:5000/api/auth/foodData", {
            method: 'get',
            headers: {
                'Content-Type': 'application/json'
            }
        });

        response = await response.json();

        console.log(response[0],response[1],"Got response from foodData api");
        setFoodItem(response[0]);
        setFoodCat(response[1]);

    }

    useEffect(() => {
        loadData();
    }, []);

    return (
        <div>
            <div> <Navbar /> </div>
            <div><div id="carouselExampleControls" className="carousel slide carousal-fade" data-bs-ride="carousel" style={{ objectFit: "contain !important" }}>
                <div className="carousel-inner" id='carousal'>
                    <div className='carousal-caption' style={{ zIndex: '10' }}>
                        <div className="d-flex justify-content-center">
                            <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search" value={search} onChange={(e) => setSearch(e.target.value)}></input>
                            {/* <button className="btn btn-outline-success text-white bg-success" type="submit">Search</button> */}
                        </div>
                    </div>
                    <div className="carousel-item active">
                        <img src="https://as1.ftcdn.net/v2/jpg/01/37/55/34/1000_F_137553424_Gl4gWhG20vMWL2QX6M72V0tTlWMPwTI2.jpg" className="d-block w-100" style={{ filter: "brightness(30%)" }} alt=".../"></img>
                    </div>
                    <div className="carousel-item">
                        <img src="https://t3.ftcdn.net/jpg/15/18/45/98/360_F_1518459812_h1xuyRWog7Ed943b5xwYCGbsns7mU0bY.jpg" className="d-block w-100" style={{ filter: "brightness(30%)" }} alt=".../"></img>
                    </div>
                    <div className="carousel-item">
                        <img src="https://t4.ftcdn.net/jpg/08/24/35/87/360_F_824358712_32xGA30Y1XNegYq50MzFMGBJhyk04Pyv.jpg" className="d-block w-100" style={{ filter: "brightness(30%)" }} alt=".../"></img>
                    </div>
                </div>
                <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleControls" data-bs-slide="prev">
                    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Previous</span>
                </button>
                <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleControls" data-bs-slide="next">
                    <span className="carousel-control-next-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Next</span>
                </button>
            </div></div>
            <div className='container'>
                {
                    foodCat.length > 0
                        ? foodCat.map((data) => {
                            return (<div className="row mb-3">
                                <div key={data._id} className="fs-3 m-3">
                                    {data.CategoryName}
                                </div>
                                <hr />
                                {foodItem.length > 0
                                    ?
                                    foodItem.filter((item) => item.CategoryName === data.CategoryName && item.name.toLowerCase().includes(search.toLocaleLowerCase()))
                                        .map(filterItems => {
                                            return (
                                                <div key={filterItems._id} className="col-12 col-md-6 col-lg-4 mb-3">
                                                    <Card foodItem={filterItems}
                                                        options={filterItems.options[0]}
                                                        
                                                    ></Card>
                                                </div>

                                            )
                                        })
                                    : <div> no such data found </div>}
                            </div>)
                        })
                        : ""
                }
            </div>


            <div> <Footer /> </div>
        </div>
    )
}

