import {Component} from 'react'

import Cookies from 'js-cookie'

import Loader from 'react-loader-spinner'

import Header from '../Header'

import SalaryType from '../SalaryType'

import EmployeeType from '../EmployeeType'

import JobSearchList from '../JobsSearchList'

import UserProfile from '../UserProfile'

import './index.css'

class Jobs extends Component {
  state = {newList: {}, isLoader: true, isFailureJwt: false}

  componentDidMount() {
    this.profileDetails()
  }

  profileDetails = async () => {
    const token = Cookies.get('jwt_token')
    const option = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }

    const response = await fetch('https://apis.ccbp.in/profile', option)
    if (response.ok === true) {
      const data = await response.json()

      const updatingObject = {
        name: data.profile_details.name,
        profileImageUrl: data.profile_details.profile_image_url,
        shortBio: data.profile_details.short_bio,
      }

      this.setState({newList: updatingObject, isLoader: false})
    } else {
      this.setState({isFailureJwt: true, isLoader: false})
    }
  }

  render() {
    const {typeList, salaryList} = this.props
    const {newList, isLoader, isFailureJwt} = this.state

    return (
      <div>
        {isLoader ? (
          <div className="loader-container" data-testid="loader">
            <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
          </div>
        ) : (
          <div>
            <Header />
            <div className="bg-jobs-container">
              <div>
                {isFailureJwt ? (
                  <div className="retry-container">
                    <button
                      type="button"
                      className="failure-retry-btn"
                      onClick={this.profileDetails}
                    >
                      Retry
                    </button>
                  </div>
                ) : (
                  <div>
                    <UserProfile userpro={newList} />
                  </div>
                )}

                <div>
                  <h1 className="employee-type-head">Type of Employment</h1>
                  <ul>
                    {typeList.map(each => (
                      <EmployeeType list={each} key={each.employmentTypeId} />
                    ))}
                  </ul>
                </div>

                <div className="salary-container">
                  <h1 className="salary-para-title">Salary Range</h1>
                  <ul>
                    {salaryList.map(each => (
                      <SalaryType salaryList={each} key={each.salaryRangeId} />
                    ))}
                  </ul>
                </div>
              </div>

              {isLoader ? (
                <div className="loader-container-1" data-testid="loader">
                  <Loader
                    type="ThreeDots"
                    color="#ffffff"
                    height="50"
                    width="50"
                  />
                </div>
              ) : (
                <div>
                  {isFailureJwt ? (
                    <div className="failure-img-logo">
                      <img
                        className="failure-logo"
                        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
                        alt="failure view"
                      />
                      <h1 className="failure-head">
                        Oops! Something Went Wrong
                      </h1>
                      <p className="failure-para">
                        We cannot seem to find the page you are looking for
                      </p>
                      <button
                        type="button"
                        className="failure-retry-btn"
                        onClick={this.profileDetails}
                      >
                        Retry
                      </button>
                    </div>
                  ) : (
                    <div>
                      <JobSearchList />
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    )
  }
}

export default Jobs
