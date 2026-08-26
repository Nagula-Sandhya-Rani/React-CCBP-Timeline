import {Chrono} from 'react-chrono'

import CourseTimelineCard from '../CourseTimelineCard'
import ProjectTimelineCard from '../ProjectTimelineCard'

import './index.css'

const TimelineView = props => {
  const {timelineItemsList} = props

  return (
    <div className="timeline-container">
      <h1 className="main-heading">
        MY JOURNEY OF
        <br />
        <span className="ccbp-heading">CCBP 4.0</span>
      </h1>

      <Chrono
        items={timelineItemsList}
        mode="VERTICAL_ALTERNATING"
        cardHeight={300}
        theme={{
          primary: '#0967d2',
          secondary: '#ffffff',
          cardBgColor: '#ffffff',
          cardForeColor: '#171f46',
          titleColor: '#171f46',
        }}
      >
        {timelineItemsList.map(eachItem => {
          if (eachItem.categoryId === 'COURSE') {
            return (
              <CourseTimelineCard key={eachItem.id} courseDetails={eachItem} />
            )
          }

          return (
            <ProjectTimelineCard key={eachItem.id} projectDetails={eachItem} />
          )
        })}
      </Chrono>
    </div>
  )
}

export default TimelineView
