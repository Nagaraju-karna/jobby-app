import {Link, withRouter} from 'react-router-dom'
import Cookies from 'js-cookie'

import './index.css'

const Header = props => {
  const {history} = props
  const userLogout = () => {
    Cookies.remove('jwt_token')
    history.replace('/login')
  }

  return (
    <div>
      <nav className="nav-container">
        <ul className="unordernav">
          <li>
            <Link to="/">
              <img
                className="nav-jobby-logo"
                src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
                alt="website logo"
              />
            </Link>
          </li>
        </ul>
        <ul className="home-job-container">
          <li>
            <Link to="/">
              <p className="title-nav">Home</p>
            </Link>
          </li>
          <li>
            <Link to="/jobs">
              <p className="title-nav">Jobs</p>
            </Link>
          </li>
        </ul>
        <div>
          <Link to="/login">
            <button onClick={userLogout} type="button" className="btn-nav">
              Logout
            </button>
          </Link>
        </div>
      </nav>
    </div>
  )
}

export default withRouter(Header)
