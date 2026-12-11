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
    this.setState({
      isLoader: true,
      isFailure: false,
    })

    const {match} = this.props

    const {id} = match.params

    const token = Cookies.get('jwt_token')

    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }

    try {
      const response = await fetch(`https://apis.ccbp.in/jobs/${id}`, options)

      if (response.ok) {
        const data = await response.json()

        const job = data.job_details

        const updatingJobDetails = {
          companyLogoUrl: job.company_logo_url,
          companyWebsiteUrl: job.company_website_url,
          employmentType: job.employment_type,
          id: job.id,
          jobDescription: job.job_description,
          location: job.location,
          packagePerAnnum: job.package_per_annum,
          rating: job.rating,
          title: job.title,
        }

        const companyBenefits = {
          description: job.life_at_company.description,
          imageUrl: job.life_at_company.image_url,
        }

        const skillsNeeded = job.skills.map(each => ({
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
          isFailure: false,
        })
      } else {
        this.setState({
          isFailure: true,
          isLoader: false,
        })
      }
    } catch (error) {
      this.setState({
        isFailure: true,
        isLoader: false,
      })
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
          ) : isLoader ? (
            <div className="loader-container" data-testid="loader">
              <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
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
        </div>
      </div>
    )
  }
}

export default JodDetails
