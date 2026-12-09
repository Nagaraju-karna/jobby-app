import {Component} from 'react'

import Loader from 'react-loader-spinner'

import Cookies from 'js-cookie'

import ApplyPage from '../JobsApplyPage'

import Skills from '../JobsSkills'

import BenifitsJob from '../Benifits'

import SimilarJobs from '../SimilarJobs'

import Header from '../Header'

import './index.css'

class JodDetails extends Component {
  state = {
    jobDetailsRelated: {},
    benefits: {},
    requiredSkills: [],
    similarJobs: [],
    isLoader: true,
    isFailure: false,
  }

  componentDidMount() {
    this.jobDetails()
  }

  jobDetails = async () => {
    const {match} = this.props
    const {params} = match
    const {id} = params
    const token = Cookies.get('jwt_token')
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }

    const response = await fetch(`https://apis.ccbp.in/jobs/${id}`, options)

    if (response.ok === true) {
      const data = await response.json()

      const updatingJobDetails = {
        companyLogoUrl: data.job_details.company_logo_url,
        companyWebsiteUrl: data.job_details.company_website_url,
        employmentType: data.job_details.employment_type,
        id: data.job_details.id,
        jobDescription: data.job_details.job_description,
        location: data.job_details.location,
        packagePerAnnum: data.job_details.package_per_annum,
        rating: data.job_details.rating,
        title: data.job_details.title,
      }
      const companyBenefits = {
        description: data.job_details.life_at_company.description,
        imageUrl: data.job_details.life_at_company.image_url,
      }

      const skillsNeeded = data.job_details.skills.map(each => ({
        imageUrl: each.image_url,
        name: each.name,
      }))

      const matchingJobs = data.similar_jobs.map(each => ({
        companyLogourl: each.company_logo_url,
        employmentType: each.employment_type,
        jobDescription: each.job_description,
        location: each.location,
        rating: each.rating,
        title: each.title,
      }))

      this.setState({
        jobDetailsRelated: updatingJobDetails,
        benefits: companyBenefits,
        requiredSkills: skillsNeeded,
        similarJobs: matchingJobs,
        isLoader: false,
      })
    } else {
      this.setState({isFailure: true, isLoader: false})
    }
  }

  render() {
    const {
      jobDetailsRelated,
      benefits,
      requiredSkills,
      similarJobs,
      isLoader,
      isFailure,
    } = this.state

    return (
      <div>
        <Header />
        <div className="bg-container-1">
          {isFailure ? (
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
                onClick={this.jobDetails}
              >
                Retry
              </button>
            </div>
          ) : (
            <>
              {isLoader ? (
                <div className="loader-container" data-testid="loader">
                  <Loader
                    type="ThreeDots"
                    color="#ffffff"
                    height="50"
                    width="50"
                  />
                </div>
              ) : (
                <>
                  <div className="bg-color-container">
                    <ApplyPage detailsOfJobs={jobDetailsRelated} />
                    <h1 className="head-of-skills">Skills</h1>
                    <ul className="unorderList">
                      {requiredSkills.map(each => (
                        <Skills detailsOfSkills={each} key={each.name} />
                      ))}
                    </ul>

                    <BenifitsJob listOfBenifits={benefits} />
                  </div>
                  <h1 className="similar-head">Similar Jobs</h1>
                  <ul className="similar-unorderlist">
                    {similarJobs.map(each => (
                      <SimilarJobs listOfSimilarJobs={each} key={each.title} />
                    ))}
                  </ul>
                </>
              )}
            </>
          )}
        </div>
      </div>
    )
  }
}

export default JodDetails
