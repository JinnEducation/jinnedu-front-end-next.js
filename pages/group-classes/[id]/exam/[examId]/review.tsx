// DONE REVIEWING: GITHUB COMMIT 🥳
import {useRouter} from "next/router"
import {useContext, useEffect, useState} from "react"
import {ExamQuestion} from ".."
import useFetch from "../../../../../hooks/use-fetch"
import {Language} from "../../../../../stores/language"
import {IGroupClassExamAPI, IGroupClassExamResultAPI} from "../../../../../types"

const ExamReviewPage = function ExamReviewPage() {
  const router = useRouter()
  const id = Number(router.query.id)
  const examId = Number(router.query.examId)
  const {langid, t} = useContext(Language)
  const url = examId ? `/front/group-classes-exam/result/${examId}` : ""
  const {data: examResultData, error: examResultError} = useFetch<{
    data: IGroupClassExamResultAPI
  }>(url)

  const [examResultQuestions, setExamResultQuestions] = useState<IGroupClassExamAPI[]>([])
  const [pageCurrent, setPageCurrent] = useState<number>(0)

  useEffect(() => {
    if (examResultData && !examResultError) setExamResultQuestions(examResultData.data.exam)
  }, [examResultData, examResultError])

  return (
    <div className="-mt-5 bg-white">
      <div className="my-container my-10">
        <div className="my-flex-col">
          <div className="card-gray-50 mb-10 w-full border-0 border-b-4 border-blue-700 p-5">
            <h1 className="heading-2">{t("global.exam-answers")}</h1>
          </div>
          <div className="my-flex flex-col">
            <h3 className="label-uppercase label-lg mb-4 text-center font-semi-bold text-gray-900">
              {t("global.page")} {pageCurrent + 1} {t("global.out-of")}{" "}
              {Math.ceil(examResultQuestions.length / 3)}
            </h3>
          </div>
        </div>
        <form action="#">
          <div className="my-flex-col my-10 gap-5">
            {examResultQuestions
              .slice(pageCurrent * 3, pageCurrent * 3 + 3)
              .map(({id: questionId, langs, answers: questionAnswers}, index) => (
                <ExamQuestion
                  isAnswered
                  key={questionId}
                  id={questionId}
                  number={pageCurrent * 3 + 1 + index}
                  title={langs.find((lang) => Number(lang.language_id) === langid)?.title || ""}
                  answers={questionAnswers}
                />
              ))}
          </div>
          <div className="my-flex !justify-between">
            {pageCurrent > 0 ? (
              <button
                type="button"
                className="button button-primary mb-2"
                onClick={() => {
                  window.scrollTo({top: 0, behavior: "smooth"})
                  setPageCurrent((previous) => previous - 1)
                }}>
                {t("global.previous")}
              </button>
            ) : (
              <span />
            )}
            {pageCurrent + 1 !== Math.ceil(examResultQuestions.length / 3) ? (
              <button
                type="button"
                className="button button-primary mb-2"
                onClick={() => {
                  window.scrollTo({top: 0, behavior: "smooth"})
                  setPageCurrent((previous) => previous + 1)
                }}>
                {t("global.next")}
              </button>
            ) : (
              <span />
            )}
          </div>
          <button
            type="button"
            className="button button-white"
            onClick={() => {
              router.push(`/group-classes/${id}/`)
            }}>
            {t("global.back-to-group-class")}
          </button>
        </form>
      </div>
    </div>
  )
}

export default ExamReviewPage
