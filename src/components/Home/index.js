import {Link} from 'react-router-dom'

import Header from '../Header'

import './index.css'

const Home = () => (
  <div>
    <Header />
    <div className="home-container">
      <h1 className="home-title">Find The Job That Fits Your Life</h1>
      <p className="description-nav">
        Millions of people are searching for jobs, salary information, company
        reviews. Find the jobs that fits your abilities and potential.
      </p>
      <div>
        <Link to="/jobs">
          <button type="button" className="btn-job-find">
            Find Jobs
          </button>
        </Link>
      </div>
    </div>
  </div>
)

export default Home
