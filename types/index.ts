// DONE REVIEWING: GITHUB COMMIT 🛠️
// eslint-disable-next-line import/no-cycle
import {ISchedule} from "../components/schedule"
import {FavoritesTypes, UserTypes} from "../enums"

export interface IResponseAPI<T> {
  result: {
    current_page: number
    data: T[]
    first_page_url: string
    from: number
    last_page: number
    last_page_url: string
    links: Array<{
      url: string
      label: string
      active: boolean
    }>
    next_page_url: string
    path: string
    per_page: number
    prev_page_url: string
    to: number
    total: number
  }
}

export interface IResponseSingleAPI<T> {
  result: T
}

export interface ILanguageAPI {
  id: number
  name: string
  shortname: string
  direction: string
}

export interface ILocalesAPI<T> {
  [key: string]: T
}

export interface IImageInfoAPI {
  id: number
  path: string
}

export interface ILangAPI {
  langid: number
  language_id: number
  title: string
  summary: string
  description: string
  about: string
  headline: string
  information: string
}

export interface ISectionAPI {
  id: number
  image_info: IImageInfoAPI
  langs: ILangAPI[]
  classes: number
  courses: number
}

export interface IContentAPI {
  id: number
  image_info: IImageInfoAPI
  name: string
  langs: ILangAPI[]
  publish_date: string
  package?: {
    price: number
    group_class_count: number
    our_course_count: number
    private_lesson_count: number
  }
}

export interface IHomeStatistics {
  experience_tutors: number
  five_stars_tutor_reviews: number
  subjects_taught: number
  tutors_nationalities: number
}

export interface IConstantAPI {
  id: string | number
  name: string
}

export interface IReviewAPI {
  id: number
  user: {name: string; avatar: string}
  stars: number
  comment: string
}

export interface ITutorSearchAPI {
  id: number
  avatar: string
  name: string
  students: number
  rating: string
  number_of_reviews: number
  abouts: {
    first_name: string
    last_name: string
    language: IConstantAPI
    country: IConstantAPI
    subject: IConstantAPI
    experience: IConstantAPI
    situation: IConstantAPI
  }[]
  descriptions: {
    headline: string
    motivation: string
  }[]
  videos: {
    video_path: string
    youtube_url: string
  }[]
  price: number
  calendar: {
    monday: {
      morning: boolean
      afternoon: boolean
      evening: boolean
      night: boolean
    }
    tuesday: {
      morning: boolean
      afternoon: boolean
      evening: boolean
      night: boolean
    }
    wednesday: {
      morning: boolean
      afternoon: boolean
      evening: boolean
      night: boolean
    }
    thursday: {
      morning: boolean
      afternoon: boolean
      evening: boolean
      night: boolean
    }
    friday: {
      morning: boolean
      afternoon: boolean
      evening: boolean
      night: boolean
    }
    saturday: {
      morning: boolean
      afternoon: boolean
      evening: boolean
      night: boolean
    }
    sunday: {
      morning: boolean
      afternoon: boolean
      evening: boolean
      night: boolean
    }
  }
}

export interface ITutorAPI {
  id: number
  avatar: string
  video: {video_path: string}
  name: string
  students: number
  rating: string
  number_of_reviews: number
  about: {
    first_name: string
    last_name: string
    language: IConstantAPI
    subject: IConstantAPI
    experience: IConstantAPI
    situation: IConstantAPI
  }
  descriptions: {
    headline: string
    interests: string
    motivation: string
    specialization: string
    experience: string
    methodology: string
  }
  availabilities: {
    id: number
    hour_from: string
    hour_to: string
  }[]
  dates: ISchedule<string[]>
  hourlyPrices: {price: number}[]
  reviews: IReviewAPI[]
  suggestions: ITutorSearchAPI[]
  is_favourite: number
}

export interface IDateAPI {
  id: number
  class_date: string
}

export interface IGroupClassAPI {
  id: number
  image_info: IImageInfoAPI
  langs: ILangAPI[]
  level: IConstantAPI
  min_size: number
  classes: number
  class_length: number
  price: number
  rating: number
  reviews: IReviewAPI[]
  tutor: ITutorAPI
  dates: IDateAPI[]
  suggestions: IGroupClassAPI[]
  is_favourite: number
  start_month: string
  slug: string
  is_ordered: number
  is_out_dated: number
  hasExam:number
}

export interface IAnswerAPI {
  id: number
  is_true: number
  student_answer: true
  langs: ILangAPI[]
}

export interface IGroupClassExamAPI {
  id: number
  category: IConstantAPI
  langs: ILangAPI[]
  answers: IAnswerAPI[]
}

export interface IGroupClassExamResultAPI {
  is_passed: number
  result: number
  question_no: number
  question_true: number
  exam: IGroupClassExamAPI[]
}

export interface IOurCourseLevelAPI {
  level: {name: string}
}

export interface IOurCourseAPI {
  id: number
  image_info: IImageInfoAPI
  langs: ILangAPI[]
  levels: IOurCourseLevelAPI[]
  lessons: number
  class_length: number
  rating: number
  reviews: IReviewAPI[]
  tutors: {tutor: ITutorAPI}[]
  suggestions: IOurCourseAPI[]
  group_classes: IGroupClassAPI[]
  is_favourite: number
  slug: string
}

export interface IOrderAPI {
  id: number
  ref_id: number
}

export interface INotificationAPI {
  id: number
  data: {
    title: string
    details: string
  }
}

export interface Lang {
  id: number
  courseid: string
  language_id: string
  status: number
  sortable: number
  likes: number
  views: number
  slug: string
  title: string
  about: string
  headline: string
  information: string
  user_id: number
  ipaddress: string
  created_at: string
  updated_at: string
  deleted_at: null
}

export interface Link {
  url: null | string
  label: string
  active: boolean
}

export interface Course {
  id: number
  name: string
  category_id: number
  lessons: number
  class_length: number
  status: number
  image: number
  sortable: number
  likes: number
  views: number
  token: null
  embed: null
  metadata: null
  user_id: number
  ipaddress: string
  created_at: string
  updated_at: string
  deleted_at: null
  publish: number
  publish_date: string
  langs: Lang[]
  image_info: {
    name: string
    path: string
  }
}
export interface favorite {
  id: number
  ref_id: number
  user_id: number
  ipaddress: null
  created_at: string
  updated_at: string
  deleted_at: null
  type: FavoritesTypes
  course?: Course
}

export interface User {
  id: number
  name: string
  avatar: string
  type: UserTypes
  email: string
  email_verified_at: number
  provider_name: string
  provider_id: number
  last_session: string
  online: number
  last_online_date: string
  fcm: string
}
export interface IFavoriteResult {
  data: favorite[]
}
