import {Component} from 'react'

import {BsSearch} from 'react-icons/bs'

import Cookies from 'js-cookie'

import Loader from 'react-loader-spinner'

import UsersJobsSearch from '../JobsUserSearch'

import './index.css'

class JobSearchList extends Component {
  state = {
    newJobsList: [],
    userSearch: '',
    isLoader: true,
    isFailure: false,
  }

  componentDidMount() {
    this.jobsDetailsForApply()
  }

  componentDidUpdate(prevProps) {
    const {selectedEmploymentTypes, selectedSalaryRange, selectedLocations} =
      this.props

    if (
      prevProps.selectedEmploymentTypes.join(',') !==
        selectedEmploymentTypes.join(',') ||
      prevProps.selectedSalaryRange !== selectedSalaryRange ||
      prevProps.selectedLocations.join(',') !== selectedLocations.join(',')
    ) {
      this.jobsDetailsForApply()
    }
  }

  jobsDetailsForApply = async () => {
    this.setState({
      isLoader: true,
      isFailure: false,
    })

    const token = Cookies.get('jwt_token')

    const {selectedEmploymentTypes, selectedSalaryRange} = this.props

    const {userSearch} = this.state

    const employmentType = selectedEmploymentTypes.join(',')

    const minimumPackage = selectedSalaryRange

    const search = userSearch.trim()

    const apiUrl = `https://apis.ccbp.in/jobs?employment_type=${employmentType}&minimum_package=${minimumPackage}&search=${encodeURIComponent(
      search,
    )}`

    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }

    try {
      const response = await fetch(apiUrl, options)

      if (response.ok) {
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

        this.setState({
          newJobsList: updatingList,
          isLoader: false,
          isFailure: false,
        })
      } else {
        this.setState({
          newJobsList: [],
          isLoader: false,
          isFailure: true,
        })
      }
    } catch (error) {
      this.setState({
        newJobsList: [],
        isLoader: false,
        isFailure: true,
      })
    }
  }

  userJobsList = event => {
    this.setState({
      userSearch: event.target.value,
    })
  }

  SearchUsingBtn = () => {
    this.jobsDetailsForApply()
  }

  render() {
    const {newJobsList, userSearch, isLoader, isFailure} = this.state

    const {selectedLocations} = this.props

    const filteredJobsList = newJobsList.filter(
      each =>
        selectedLocations.length === 0 ||
        selectedLocations.includes(each.location),
    )

    let jobsContent

    if (isLoader) {
      jobsContent = (
        <div className="loader-container" data-testid="loader">
          <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
        </div>
      )
    } else if (isFailure) {
      jobsContent = (
        <div className="failure-img-logo">
          <img
            className="failure-logo"
            src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
            alt="failure view"
          />

          <h1 className="failure-head">Oops! Something Went Wrong</h1>

          <p className="failure-para">
            We cannot seem to find the page you are looking for
          </p>

          <button
            type="button"
            className="failure-retry-btn"
            onClick={this.jobsDetailsForApply}
          >
            Retry
          </button>
        </div>
      )
    } else if (filteredJobsList.length === 0) {
      jobsContent = (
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
      )
    } else {
      jobsContent = (
        <ul className="jobs-list-container">
          {filteredJobsList.map(each => (
            <UsersJobsSearch jobsSearchList={each} key={each.id} />
          ))}
        </ul>
      )
    }

    return (
      <div>
        <div className="search-container">
          <input
            id="search"
            type="search"
            role="searchbox"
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

        {jobsContent}
      </div>
    )
  }
}

export default JobSearchList
