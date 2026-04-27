import React from 'react'

export default function Carousal() {
    return (
        <div>
            <div id="carouselExampleControls" className="carousel slide carousal-fade" data-bs-ride="carousel" style={{objectFit:"contain !important"}}>
                <div className="carousel-inner" id='carousal'>
                    <div className='carousal-caption' style={{zIndex:'10'}}>
                        <form className="d-flex">
                            <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search"></input>
                            <button className="btn btn-outline-success text-white bg-success" type="submit">Search</button>
                        </form>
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
            </div>
        </div>
    )
}
