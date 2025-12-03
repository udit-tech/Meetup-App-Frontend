import { useParams } from "react-router-dom"
import useFetch from "../useFetch"
import Header from "../components/Header"
const EventDetails = () => {

    const { uID } = useParams()
    const { data, error, loading, fetchData } = useFetch(`https://meetup-app-backend-dusky.vercel.app/events/${uID}`)


    // console.log(data[0]&&data[0].dressCode)

    const event = data[0] ? data[0] : ""
    return (


        <>
            <Header />

            <main className="container my-4">
                <h1 className="mb-2">{event.eventName}</h1>
                <p className="text-muted mb-4">
                    Hosted By: <strong>{event.hostName}</strong>
                </p>

                <div className="row">
                    <div className="col-md-8">
                        <img
                            src={event.eventImg}
                            alt={event.eventName}
                            className="img-fluid rounded mb-4"
                            width={300}
                        />

                        <h4 className="mb-2">Details:</h4>
                        <p>{event.eventDetails}</p>

                        <h5 className="mt-4 mb-2">Additional Information:</h5>
                        <p>
                            <strong>Dress Code:</strong> {event.dressCode}
                        </p>
                        <p>
                            <strong>Age Restrictions:</strong> {event.ageRestriction}
                        </p>

                        <h5 className="mt-4 mb-2">Event Tags:</h5>
                        <div className="d-flex flex-wrap gap-2">
                            {event.eventTags &&
                                event.eventTags.map(tag => (
                                    <span key={tag} className="badge bg-danger">
                                        {tag}
                                    </span>
                                ))}
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="card mb-3">
                            <div className="card-body">
                                <p className="mb-2">{event.eventDayAndTime}</p>
                                <p className="mb-2">{event.eventLocation}</p>
                                <p className="fw-bold mb-0">{event.price}</p>
                            </div>
                        </div>

                        <h5 className="mb-2">
                            Speakers: ({event.speaker ? event.speaker.length : 0})
                        </h5>
                        <div className="d-flex flex-wrap gap-2 mb-3">
                            {event.speaker &&
                                event.speaker.map(sp => (
                                    <div key={sp.name} className="card p-2 flex-grow-1">
                                        <div className="d-flex align-items-center">
                                            <img
                                                src={sp.image}
                                                alt={sp.name}
                                                className="rounded-circle me-2"
                                                width="48"
                                                height="48"
                                            />
                                            <div>
                                                <div className="fw-bold">{sp.name}</div>
                                                <div className="text-muted small">
                                                    {sp.designation}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                        </div>


                    </div>
                </div>
            </main>
        </>
    )
}

export default EventDetails;