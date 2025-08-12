// DONE REVIEWING: GITHUB COMMIT ♾️
import {useRouter} from "next/router"
import React, {useContext, useEffect, useState} from "react"
import {Spinner} from "../../../../components"
import useFetch from "../../../../hooks/use-fetch"
import client from "../../../../plugins/client"
import {Auth} from "../../../../stores/auth"
import {Language} from "../../../../stores/language"
import {IAnswerAPI, IGroupClassExamAPI} from "../../../../types"

export interface IExamAnswer {
  questionId: number
  answerId: number
}

export const ExamQuestion = function ExamQuestion({
  isAnswered,
  id,
  number,
  title,
  answers,
  examAnswers,
  handleChange
}: {
  isAnswered: boolean
  id: number
  number: number
  title: string
  answers: IAnswerAPI[]
  examAnswers?: IExamAnswer[]
  // eslint-disable-next-line no-unused-vars
  handleChange?: (questionId: number, answerId: number) => void
}) {
  const {langid} = useContext(Language)
  return (
    <div className="card-gray-50 w-full p-5">
      <div className="my-flex mb-5 !justify-start gap-3">
        <div className="label card-blue my-flex h-10 !w-10 text-white">{number}</div>
        <p className="label label-lg font-medium text-gray-900">{title}</p>
      </div>
      <div className="my-flex-col gap-3">
        {answers.map(({id: answerId, is_true, student_answer, langs}) => (
          <div
            key={answerId}
            className={[
              "my-flex !justify-start gap-3",
              isAnswered
                ? Number(is_true) && Number(student_answer)
                  ? "card-green-50"
                  : !Number(is_true) && Number(student_answer)
                  ? "card-red-50"
                  : Number(is_true) && !Number(student_answer)
                  ? "card-green-50"
                  : "card-gray-50"
                : ""
            ].join(" ")}>
            <input
              id={`questions-${id}-answers-${answerId}`}
              type="radio"
              name={`questions-${id}-answers`}
              checked={
                isAnswered
                  ? Number(student_answer) === 1
                  : Number(
                      examAnswers?.find(
                        (examAnswer) => Number(examAnswer.questionId) === Number(id)
                      )?.answerId
                    ) === Number(answerId)
              }
              disabled={isAnswered}
              readOnly={isAnswered}
              onChange={() => {
                if (isAnswered) return
                if (handleChange) handleChange(id, answerId)
              }}
            />
            <label
              htmlFor={`questions-${id}-answers-${answerId}`}
              className="label leading-none text-gray-700">
              {langs.find((lang) => Number(lang.language_id) === langid)?.title}
            </label>
          </div>
        ))}
      </div>
    </div>
  )
}

ExamQuestion.defaultProps = {
  examAnswers: [],
  handleChange: null
}

const ExamPage = function ExamPage() {
  const router = useRouter()
  const groupClassId = Number(router.query.id)
  const {langid, t} = useContext(Language)
  const auth = useContext(Auth)
  const url = auth.token && groupClassId ? `/front/group-classes-exam/${groupClassId}` : ""
  const {data: examData, error: examError} = useFetch<{result: IGroupClassExamAPI[]}>(url)

  const [examQuestions, setExamQuestions] = useState<IGroupClassExamAPI[]>([])
  const [examAnswers, setExamAnswers] = useState<IExamAnswer[]>([])
  const [pageCurrent, setPageCurrent] = useState<number>(0)
  const [isRendering, setIsRendering] = useState<boolean>(false)

  const handleChange = (questionId: number, answerId: number) => {
    setExamAnswers((previousExamAnswers) => [
      ...previousExamAnswers.filter((question) => question.questionId !== questionId),
      {questionId, answerId}
    ])
  }

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (examAnswers.length === examQuestions.length) {
      client("/front/group-classes-exam/create", {
        method: "POST",
        body: JSON.stringify({
          class_id: groupClassId,
          answers: examAnswers.map((examAnswer) => ({
            question_id: examAnswer.questionId,
            answer_id: examAnswer.answerId
          }))
        })
      })?.then((response) => {
        router.push(`/group-classes/${response?.result?.data?.class_id}/exam/${response?.result?.data?.id}`)
      })
    }
  }

  useEffect(() => {
    if (auth.ready) {
      if (!auth.token) {
        window.location.assign(
          [
            `${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/me/auth/sign-in`,
            ["back", window.location.pathname].join("=")
          ].join("?")
        )
      } else if (examData && !examError) {
        setExamQuestions(examData.result)
        setIsRendering(true)
      }
    }
  }, [auth.ready, auth.token, examData, examError])

  if (isRendering) {
    return (
      <div className="-mt-5 bg-white">
        <div className="my-container my-10">
          <div className="my-flex-col">
            <div className="card-gray-50 mb-5 w-full border-0 border-b-4 border-blue-700 p-5">
              <h1 className="heading-2">
                {examQuestions[0] ? examQuestions[0].category.name : "Group Class Exam"}
              </h1>
            </div>
            <h2 className="heading-3 mb-3">{t("global.group-class-level-exam")}</h2>
            <p className="body mb-10 max-w-xl-3">{t("global.exam-p")}</p>
            <div className="my-flex flex-col">
              <h3 className="label-uppercase label-lg mb-4 text-center font-semi-bold text-gray-900">
                {t("global.page")} {pageCurrent + 1} {t("global.of")}
                {Math.ceil(examQuestions.length / 3)}
              </h3>
              <div className="h-2 w-full overflow-hidden rounded-base bg-gray-100">
                <div
                  className="h-full rounded-base bg-blue-700"
                  style={{width: `calc(${((pageCurrent + 1) / 3).toFixed(2)} * 100%)`}}
                />
              </div>
            </div>
          </div>
          <form action="#" onSubmit={handleSubmit}>
            <div className="my-flex-col my-10 gap-5">
              {examQuestions
                .slice(pageCurrent * 3, pageCurrent * 3 + 3)
                .map(({id, langs, answers: questionAnswers}, index) => (
                  <ExamQuestion
                    isAnswered={false}
                    key={id}
                    id={id}
                    number={pageCurrent * 3 + 1 + index}
                    title={langs.find((lang) => Number(lang.language_id) === langid)?.title || ""}
                    answers={questionAnswers}
                    examAnswers={examAnswers}
                    handleChange={handleChange}
                  />
                ))}
            </div>
            <div className="my-flex !justify-between">
              {pageCurrent > 0 ? (
                <button
                  type="button"
                  className="button button-white mb-2"
                  onClick={() => {
                    window.scrollTo({top: 0, behavior: "smooth"})
                    setPageCurrent((previous) => previous - 1)
                  }}>
                  {t("global.previous")}
                </button>
              ) : (
                <span />
              )}
              {pageCurrent + 1 !== Math.ceil(examQuestions.length / 3) ? (
                <button
                  type="button"
                  disabled={(pageCurrent + 1) * 3 > examAnswers.length}
                  className={[
                    "button mb-2",
                    (pageCurrent + 1) * 3 > examAnswers.length
                      ? "button-disabled"
                      : "button-primary"
                  ].join(" ")}
                  onClick={() => {
                    window.scrollTo({top: 0, behavior: "smooth"})
                    setPageCurrent((previous) => previous + 1)
                  }}>
                  {t("global.next")}
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={examAnswers.length !== examQuestions.length}
                  className={[
                    "button mb-2",
                    examAnswers.length !== examQuestions.length
                      ? "button-disabled"
                      : "button-primary"
                  ].join(" ")}>
                  {t("global.submit")}
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    )
  }
  return <Spinner />
}

export default ExamPage
