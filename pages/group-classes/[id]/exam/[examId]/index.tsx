// DONE REVIEWING: GITHUB COMMIT 🛠️
import {useRouter} from "next/router"
import {Fragment, useContext} from "react"
import {EmptyState, Spinner} from "../../../../../components"
import {GroupClassItem} from "../../../../../components/course"
import useFetch from "../../../../../hooks/use-fetch"
import {Auth} from "../../../../../stores/auth"
import {Language} from "../../../../../stores/language"
import {IGroupClassAPI, IGroupClassExamResultAPI} from "../../../../../types"

const ExamResultPage = function ExamResultPage() {
  const router = useRouter()
  const id = Number(router.query.id)
  const examId = Number(router.query.examId)
  const {langid, t} = useContext(Language)
  const auth = useContext(Auth)
  const url = auth.token && examId ? `/front/group-classes-exam/result/${examId}` : ""
  const {data: examResultData, error: examResultError} = useFetch<{
    data: IGroupClassExamResultAPI
    suggestions: IGroupClassAPI[]
  }>(url)

  return (
    <div className="-mt-5 bg-white">
      <div className="my-container my-10">
        {examResultData && !examResultError ? (
          <Fragment>
            <div className="my-flex-col">
              <div className="card-gray-50 mb-5 w-full border-0 border-b-4 border-blue-700 p-5">
                <h1 className="heading-2">{t("global.exam-result")}</h1>
              </div>
              <h2 className="heading-3 mb-3">{t("global.exam-result-title")}</h2>
              <p className="body mb-5 max-w-xl-3">{t("global.result-p")}</p>
              <span className="card-white label label-uppercase mb-5 font-semi-bold text-gray-700">
                {t("global.your-score-is")} {examResultData.data.question_true} {t("global.out-of")}{" "}
                {examResultData.data.question_no}
              </span>
              <div className="my-flex !justify-start gap-2">
                <button
                  type="button"
                  className="button button-primary"
                  onClick={() => {
                    router.push(`/group-classes/${id}/exam/${examId}/review`)
                  }}>
                  {t("global.review-your-answers")}
                </button>
                <button
                  type="button"
                  className="button button-white"
                  onClick={() => {
                    router.push(`/group-classes/${id}/`)
                  }}>
                  {t("global.back-to-group-class")}
                </button>
              </div>
            </div>
            {!examResultData.data.is_passed ? (
              <div className="my-flex-col mt-10 gap-5">
                <p className="body mb-5 max-w-xl-3">{t("global.is-not-passed-p")}</p>
                <div className="my-flex-col">
                  <h3 className="heading-3 mb-5">{t("global.suggestions")}</h3>
                  {examResultData.suggestions.length !== 0 ? (
                    <div className="grid-4 w-full">
                      {examResultData.suggestions.map(
                        ({
                          id: suggestionsId,
                          image_info,
                          langs,
                          classes,
                          price,
                          tutor: suggestionsTutor,
                          dates,
                          rating,
                          reviews
                        }) => {
                          return (
                            <GroupClassItem
                              key={suggestionsId}
                              id={suggestionsId}
                              image={`${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/server/${image_info.path}`}
                              title={
                                langs.find((lang) => Number(lang.language_id) === langid)?.title || ""
                              }
                              classes={classes}
                              price={price}
                              tutor={suggestionsTutor}
                              dates={dates}
                              rating={rating}
                              reviews={reviews}
                            />
                          )
                        }
                      )}
                    </div>
                  ) : (
                    <EmptyState />
                  )}
                </div>
              </div>
            ) : null}
          </Fragment>
        ) : (
          <Spinner />
        )}
      </div>
    </div>
  )
}

export default ExamResultPage
