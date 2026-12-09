import {Component} from 'react'

import {BsSearch} from 'react-icons/bs'

import Cookies from 'js-cookie'

import UsersJobsSearch from '../JobsUserSearch'

import Loader from 'react-loader-spinner'

import './index.css'

class JobSearchList extends Component {
  state = {
    newJobsList: [],
    userSearch: '',
    btnSearchByClick: [],
    toShow: false,
    isLoader: true,
  }

  componentDidMount() {
    this.jobsDetailsForApply()
  }

  jobsDetailsForApply = async () => {
    const token = Cookies.get('jwt_token')
    const url = 'https://apis.ccbp.in/jobs'
    const options = {
      method: 'GET',
      headers: {Authorization: `Bearer ${token}`},
    }

    const response = await fetch(url, options)
    const data = await response.json()

    const updatingList = data.jobs.map(each => ({
      companyLogoUrl: each.company_logo_url,
      employmentType: each.employment_type,
      id: each.id,
      jobDescription: each.job_description,
      location: each.location,
      packagePerAnnum: each.package_per_annum,
      rating: each.rating,
      title: each.title,
    }))

    this.setState({newJobsList: updatingList, isLoader: false})
  }

  userJobsList = event => {
    this.setState({userSearch: event.target.value})
  }

  SearchUsingBtn = () => {
    const {newJobsList, userSearch} = this.state

    const userSearchList = newJobsList.filter(each =>
      each.title.toLowerCase().includes(userSearch.toLowerCase()),
    )

    this.setState({btnSearchByClick: userSearchList, toShow: true})
  }

  render() {
    const {newJobsList, toShow, userSearch, btnSearchByClick, isLoader} =
      this.state

    const userRndom = btnSearchByClick.length === 0

    return (
      <div>
        {isLoader ? (
          <div className="loader-container" data-testid="loader">
            <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
          </div>
        ) : (
          <>
            <div className="search-container">
              <input
                id="search"
                type="search"
                value={userSearch}
                placeholder="Search"
                className="search-bar"
                onChange={this.userJobsList}
              />
              <button
                className="btn-search-button"
                type="button"
                data-testid="searchButton"
                onClick={this.SearchUsingBtn}
              >
                <BsSearch className="search-icon" />
              </button>
            </div>
            {toShow ? (
              <>
                {userRndom ? (
                  <div className="no-jobs">
                    <img
                      src="https://assets.ccbp.in/frontend/react-js/no-jobs-img.png"
                      alt="no jobs"
                    />
                    <h1 className="head-title">No Jobs Found</h1>
                    <p className="para-title">
                      We could not find any jobs. Try other filters
                    </p>
                  </div>
                ) : (
                  <>
                    {btnSearchByClick.map(each => (
                      <UsersJobsSearch jobsSearchList={each} key={each.id} />
                    ))}
                  </>
                )}
              </>
            ) : (
              <>
                {newJobsList.map(each => (
                  <UsersJobsSearch jobsSearchList={each} key={each.id} />
                ))}
              </>
            )}{' '}
          </>
        )}
      </div>
    )
  }
}

export default JobSearchList
