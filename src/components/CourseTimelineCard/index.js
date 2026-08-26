import {AiFillClockCircle} from 'react-icons/ai'

import './index.css'

const CourseTimelineCard = props => {
  const {courseDetails} = props

  const {courseTitle, description, duration, tagsList} = courseDetails

  return (
    <div className="course-card">
      <div className="course-header">
        <h2 className="course-title">{courseTitle}</h2>

        <div className="duration-container">
          <AiFillClockCircle className="icon" />
          <p>{duration}</p>
        </div>
      </div>

      <p className="course-description">{description}</p>

      <div className="tags-list">
        {tagsList.map(eachTag => (
          <p key={eachTag.id} className="tag-item">
            {eachTag.name}
          </p>
        ))}
      </div>
    </div>
  )
}

export default CourseTimelineCard
