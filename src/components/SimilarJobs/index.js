import {BsStarFill, BsBriefcase} from 'react-icons/bs'

import {MdLocationOn} from 'react-icons/md'

import './index.css'

const SimilarJobs = props => {
  const {listOfSimilarJobs} = props
  const {
    companyLogourl,
    employmentType,
    jobDescription,
    location,
    title,
    rating,
  } = listOfSimilarJobs
  return (
    <div className="bg-similar-container">
      <div className="container-similar-logo-rating">
        <div>
          <img
            className="img-similar-logo"
            src={companyLogourl}
            alt="similar job company logo"
          />
        </div>
        <div>
          <h1 className="title-head-similar">{title}</h1>
          <div className="similar-star-rating">
            <BsStarFill className="similar-logo-of-star" />
            <p className="rating-para-similar">{rating}</p>
          </div>
        </div>
      </div>
      <div>
        <h1 className="similar-description">Description</h1>
        <p className="similar-description-para">{jobDescription}</p>
      </div>
      <div className="similar-container-lo-case">
        <div className="similar-container-of-react-icons-loc-case">
          <MdLocationOn className="similar-location-of-job-para" />
          <p className="similar-details-of-para">{location}</p>
        </div>
        <div className="similar-container-of-react-icons-loc-case">
          <BsBriefcase className="similar-location-of-job-para" />
          <p className="similar-details-of-para">{employmentType}</p>
        </div>
      </div>
    </div>
  )
}

export default SimilarJobs
