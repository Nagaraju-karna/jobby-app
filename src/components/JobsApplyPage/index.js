import {BsStarFill, BsBriefcase} from 'react-icons/bs'

import {MdLocationOn} from 'react-icons/md'

import './index.css'

const ApplyPage = props => {
  const {detailsOfJobs} = props

  const {
    companyLogoUrl,
    companyWebsiteUrl,
    employmentType,
    jobDescription,
    location,
    packagePerAnnum,
    rating,
    title,
  } = detailsOfJobs

  return (
    <div>
      <div>
        <div className="company-details-container-rela">
          <img
            className="logo-img-of-company"
            src={companyLogoUrl}
            alt="job details company logo"
          />

          <div>
            <h1 className="type-of-employe-head">{title}</h1>

            <div className="container-of-logoStar-rating">
              <BsStarFill className="rating-logo-of-star" />

              <p className="rating-para-of-star">{rating}</p>
            </div>
          </div>
        </div>

        <div className="container-of-case-location-salary">
          <div className="container-lo-case">
            <div className="container-of-react-icons-loc-case">
              <MdLocationOn className="location-of-job-para" />

              <p className="details-of-para">{location}</p>
            </div>

            <div className="container-of-react-icons-loc-case">
              <BsBriefcase className="location-of-job-para" />

              <p className="details-of-para">{employmentType}</p>
            </div>
          </div>

          <p className="salary-details">{packagePerAnnum}</p>
        </div>

        <hr />

        <div className="visit-site-container">
          <h1 className="head-of-jobDescription">Description</h1>

          <a href={companyWebsiteUrl} target="_blank" rel="noreferrer">
            Visit
          </a>
        </div>

        <p className="para-of-jobDescription">{jobDescription}</p>
      </div>
    </div>
  )
}

export default ApplyPage
