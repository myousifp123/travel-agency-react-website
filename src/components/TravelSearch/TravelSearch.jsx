import { useState } from "react";
import "./TravelSearch.css";

import {
    MapPin,
    CalendarDays,
    Users,
    Search
} from "lucide-react";

function TravelSearch() {

    const [destination, setDestination] = useState("");
    const [checkIn, setCheckIn] = useState("");
    const [checkOut, setCheckOut] = useState("");
    const [travelers, setTravelers] = useState(1);

    function handleSearch(e) {
        e.preventDefault();
        console.log({
            destination,
            checkIn,
            checkOut,
            travelers
        });
    }

    return (
        <section className="travel-search">
            <form onSubmit={handleSearch}>

                <div className="input-group">
                    <label>Destination</label>
                    <div className="input-box">
                    <MapPin className="input-icon" />
                    <select
                    value={destination}
                        onChange={(e) => setDestination(e.target.value)} >
                        <option value="">Select Destination</option>
                        <option>Paris</option>
                        <option>Dubai</option>
                        <option>Turkey</option>
                        <option>Maldives</option>
                        <option>Switzerland</option>
                    </select>
                    </div>
                </div>

                <div className="input-group">
                    <label>Check In</label>
                    <div className="input-box">
                    <input
                        type="date"
                        value={checkIn}
                        onChange={(e) => setCheckIn(e.target.value)} />
                    </div>
                </div>

                <div className="input-group">
                    <label>Check Out</label>
                    <div className="input-box">
                    <input
                        type="date"
                        value={checkOut}
                        onChange={(e) => setCheckOut(e.target.value)} />
                    </div>
                </div>

                <div className="input-group">
                    <label>Travelers</label>
                    <div className="input-box">
                    <Users className="input-icon" />
                    <input
                        type="number"
                        min="1"
                        value={travelers}
                        onChange={(e) => setTravelers(e.target.value)} />  
                    </div>
                </div>

                <div className="search-button">
                    <button className="search-btn">
                    <Search size={20} />
                    Search Packages
                </button>
                </div>

            </form>
        </section>
    );
}

export default TravelSearch;