import {Component} from 'react'

import Loader from 'react-loader-spinner'

import Cookies from 'js-cookie'

import Header from '../Header'

import SalaryType from '../SalaryType'

import EmployeeType from '../EmployeeType'

import JobSearchList from '../JobsSearchList'

import UserProfile from '../UserProfile'

import LocationType from '../LocationType'

import './index.css'

class Jobs extends Component {
  state = {
    newList: {},
    isProfileLoader: true,
    isProfileFailure: false,
    selectedEmploymentTypes: [],
    selectedSalaryRange: '',
    selectedLocations: [],
  }

  componentDidMount() {
    this.profileDetails()
  }

  profileDetails = async () => {
    this.setState({
      isProfileLoader: true,
      isProfileFailure: false,
    })

    const token = Cookies.get('jwt_token')

    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }

    try {
      const response = await fetch('https://apis.ccbp.in/profile', options)

      if (response.ok) {
        const data = await response.json()

        const updatingObject = {
          name: data.profile_details.name,
          profileImageUrl: data.profile_details.profile_image_url,
          shortBio: data.profile_details.short_bio,
        }

        this.setState({
          newList: updatingObject,
          isProfileLoader: false,
          isProfileFailure: false,
        })
      } else {
        this.setState({
          isProfileLoader: false,
          isProfileFailure: true,
        })
      }
    } catch (error) {
      this.setState({
        isProfileLoader: false,
        isProfileFailure: true,
      })
    }
  }

  onChangeEmploymentType = event => {
    const {value, checked} = event.target

    this.setState(prevState => ({
      selectedEmploymentTypes: checked
        ? [...prevState.selectedEmploymentTypes, value]
        : prevState.selectedEmploymentTypes.filter(each => each !== value),
    }))
  }

  onChangeSalaryRange = event => {
    this.setState({
      selectedSalaryRange: event.target.value,
    })
  }

  onChangeLocation = event => {
    const {value, checked} = event.target

    this.setState(prevState => ({
      selectedLocations: checked
        ? [...prevState.selectedLocations, value]
        : prevState.selectedLocations.filter(each => each !== value),
    }))
  }

  render() {
    const {typeList, salaryList} = this.props

    const {
      newList,
      isProfileLoader,
      isProfileFailure,
      selectedEmploymentTypes,
      selectedSalaryRange,
      selectedLocations,
    } = this.state

    return (
      <div>
        <Header />

        <div className="bg-jobs-container">
          <div className="jobs-sidebar">
            {isProfileLoader ? (
              <div className="loader-container" data-testid="loader">
                <Loader
                  type="ThreeDots"
                  color="#ffffff"
                  height="50"
                  width="50"
                />
              </div>
            ) : isProfileFailure ? (
              <div className="profile-failure-container">
                <button
                  type="button"
                  onClick={this.profileDetails}
                  className="failure-retry-btn"
                >
                  Retry
                </button>
              </div>
            ) : (
              <UserProfile userpro={newList} />
            )}

            <hr />

            <div>
              <h1 className="employee-type-head">Type of Employment</h1>

              <ul>
                {typeList.map(each => (
                  <EmployeeType
                    list={each}
                    key={each.employmentTypeId}
                    onChangeEmploymentType={this.onChangeEmploymentType}
                    selectedEmploymentTypes={selectedEmploymentTypes}
                  />
                ))}
              </ul>
            </div>

            <hr />

            <div className="salary-container">
              <h1 className="salary-para-title">Salary Range</h1>

              <ul>
                {salaryList.map(each => (
                  <SalaryType
                    salaryList={each}
                    key={each.salaryRangeId}
                    onChangeSalaryRange={this.onChangeSalaryRange}
                    selectedSalaryRange={selectedSalaryRange}
                  />
                ))}
              </ul>
            </div>

            <hr />

            <div>
              <h1 className="salary-para-title">Locations</h1>

              <LocationType
                onChangeLocation={this.onChangeLocation}
                selectedLocations={selectedLocations}
              />
            </div>
          </div>

          <div className="jobs-results-container">
            <JobSearchList
              selectedEmploymentTypes={selectedEmploymentTypes}
              selectedSalaryRange={selectedSalaryRange}
              selectedLocations={selectedLocations}
            />
          </div>
        </div>
      </div>
    )
  }
}

export default Jobs
