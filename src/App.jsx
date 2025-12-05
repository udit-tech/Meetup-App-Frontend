import { useState } from "react";
import Header from "./components/Header"
import useFetch from "./useFetch"
import {Link} from "react-router-dom";

export default function App() {
  let eventDisplay
  const { data, error, loading, fetchData } = useFetch("https://meetup-app-backend-dusky.vercel.app/events")

  const [EventType,udpateEventType]= useState("all")
  const [query, setQuery] = useState("");

    
  function setSelectedType(eventVal){

    udpateEventType(eventVal)
  }


  if(EventType=="all"){

    eventDisplay = data?data.map(d=>d):""
    // console.log(eventDisplay)

  }else{

    eventDisplay = data?data.filter(d=>d.eventType==EventType):"" 

  }

  if(query!=""){

    eventDisplay = data?data.filter(d=>d.eventName.toLowerCase().includes(query.toLowerCase())||d.eventTags.includes(query.toLocaleLowerCase())):"" 
    // console.log(eventDisplay)
  }


  
  return (

    <>

      <Header query={query} setQuery={setQuery} />

      <div className="d-flex justify-content-between mt-4 mx-4">

        <div>

          <h1>Meetup Events</h1>


        </div>
        <div>
          <select name="" id="" onChange={e => setSelectedType(e.target.value)} className="form-select" placeholder="Select Event Type">
            <option value="" disabled selected hidden> Select Event Type </option>
            <option value="all">All</option>
            <option value="Online Event">Online</option>
            <option value="Offline Event">Offline</option>
          </select>


        </div>
      </div>

      <div className="mx-4">

      {loading && <p className="fs-5 text">Loading...</p>}
      {error && <p>Error while loading data</p>}


      </div>


<div className="justify-content-center d-block mx-auto">

      <div className="row row-cols-1 row-cols-md-3 g-4 p-4">

        {eventDisplay.map(event => (

            <div className="col" key={event._id}>
              <div className="card position-relative">
                <Link to={`/events/${event._id}`}>
                <img src={event.eventImg} className="card-img-top" alt={event.eventName}   />
                </Link>
                <div className="position-absolute top-0 start-0 bg-white mx-2 my-2 rounded p-2">{event.eventType}</div>
                <div className="card-body">
                  <p className="card-text">{event.eventDayAndTime}</p>
                  <h5 className="card-title">{event.eventName}</h5>

                </div>
              </div>
            </div>)

          )
        }

      </div>

</div>

    </>

  )
}