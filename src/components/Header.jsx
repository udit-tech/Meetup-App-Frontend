import { useState } from "react"
import useFetch from "../useFetch"
import { Link } from "react-router-dom"

const Header = ({ query, setQuery }) => {


  return (
    <>

      <div className="d-flex justify-content-between mt-4 mx-4">

        <div>
          <Link to={`/`}>
            <img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/Meetup_Logo.png" width={60} alt="" />
          </Link>
        </div>
        <div>
          {/* <form onSubmit={(e) => e.preventDefault()}> */}
          <input
            type="text"
            value={query}
            placeholder="Search by tag or Title"
            onChange={(e) => setQuery(e.target.value)}
          />
          {/* <button type="submit">Search</button> */}
          {/* </form> */}
        </div>
      </div>
      <hr />

    </>
  )
}




export default Header;